"use client";
import { useState, useRef, useEffect } from "react";
import { useEthersSigner } from "@/hooks/useEthersSigner";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

import { sellToken } from "@/hooks/wagmi/wagmi";
import { juchainMain, juchaintest } from "@/config";
import {
  getEthOutForTokensIn,
  getTokenPriceSummary,
} from "@/hooks/wagmi/useTokenPrice";
import { useSellToken } from "@/hooks/useSellToken";

export default function SellCoinUnauthorized({
  tokenAddress,
}: {
  tokenAddress: `0x${string}`;
}) {
  const signer = useEthersSigner({ chainId: juchaintest.id });
  const [tokenAmount, setTokenAmount] = useState("1.0");
  const [isPending, setIsPending] = useState(false);
  const slippageBps = 300; // 3% = 300 bps

  const [estimatedEth, setEstimatedEth] = useState<string>("0");
  const [ethPerToken, setEthPerToken] = useState<string>("-");
  const dialogCloseRef = useRef<HTMLButtonElement>(null);

  const { mutate: sellTokenMutation, isPending: isSelling } = useSellToken();

  useEffect(() => {
    if (!signer || !tokenAddress) return;
    getTokenPriceSummary(signer, tokenAddress).then((res) => {
      setEthPerToken(res.ethPerToken);
    });
  }, [signer, tokenAddress]);

  // 最低输出 = estimatedEth × (1 - slippageBps / 10000)
  const minEthOut = (
    parseFloat(estimatedEth) *
    (1 - slippageBps / 10000)
  ).toFixed(6);

  const handleSell = async () => {
    if (!signer) return;
    setIsPending(true);
    try {
      const receipt = await sellToken(
        signer,
        tokenAddress,
        tokenAmount, // 要卖出的 token 数量
        slippageBps // bps 单位
      );
      console.log("链上卖出成功:", receipt);

      sellTokenMutation({
        token_address: tokenAddress,
        amount: parseFloat(tokenAmount),
        Price: parseFloat(ethPerToken),
        transaction_hash:
          "hash" in receipt
            ? receipt.hash
            : (receipt as any).transactionHash || "",
      });

      dialogCloseRef.current?.click();
    } catch (e) {
      console.error("卖出失败", e);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="w-[220px] h-[40px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center -ml-8 font-bold text-lg text-black">
          Sell Token
        </button>
      </DialogTrigger>

      <DialogContent className=" bg-[url('/bg.png')] text-white p-6 rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-lime-400 text-center">
            Sell Token
          </DialogTitle>
        </DialogHeader>

        {/* 1) 用户输入要卖的 Token 数量 */}
        <Input
          type="number"
          step="0.01"
          value={tokenAmount}
          onChange={async (e) => {
            const value = e.target.value;
            setTokenAmount(value);
            if (!signer || !tokenAddress || isNaN(+value) || +value <= 0) {
              setEstimatedEth("0");
              return;
            }
            try {
              const eth = await getEthOutForTokensIn(
                signer,
                tokenAddress,
                value
              );
              setEstimatedEth(eth);
            } catch {
              setEstimatedEth("0");
            }
          }}
          placeholder="How many tokens to sell?"
          className=" text-black px-4 py-3 my-4 rounded-full text-center"
        />

        {/* 2) 展示三组数据 */}
        <DialogDescription asChild>
          <div className="text-sm !text-lime-400 mb-6 space-y-1">
            <div>Current Price:&nbsp;{ethPerToken} ETH/token</div>
            <div>Expected ETH: {estimatedEth ?? "-"}</div>
            <div>Minimum ETH Out: {minEthOut ?? "-"}</div>
            <div>Slippage: {(slippageBps / 100).toFixed(2)}%</div>
          </div>
        </DialogDescription>

        {/* 3) 取消／确认按钮 */}
        <div className="flex justify-center space-x-6">
          <DialogClose asChild>
            <button className="w-[150px] h-[35px] bg-[url('/profile-icons/purple-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-md">
              Cancel
            </button>
          </DialogClose>

          <button
            onClick={handleSell}
            disabled={!signer || isPending || estimatedEth === "0"}
            className="w-[150px] h-[35px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-md flex items-center justify-center"
          >
            {isPending ? "Processing…" : "Confirm Sell"}
          </button>
        </div>

        <DialogClose ref={dialogCloseRef} className="hidden" />

        <DialogFooter className="mt-4 justify-center" />
      </DialogContent>
    </Dialog>
  );
}
