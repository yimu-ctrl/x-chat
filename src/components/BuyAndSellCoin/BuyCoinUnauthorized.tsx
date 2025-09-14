"use client";
import { useState, useEffect, useRef } from "react";
import {
  getTokenPriceSummary,
  getEthInForTokensOut,
} from "@/hooks/wagmi/useTokenPrice";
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

import { buyToken } from "@/hooks/wagmi/wagmi";
import { useBuyToken } from "@/hooks/useBuyToken";
import { juchainMain, juchaintest } from "@/config";

export default function BuyCoinUnauthorized({
  tokenAddress,
}: {
  tokenAddress: `0x${string}`;
}) {
  const signer = useEthersSigner({ chainId: juchaintest.id });
  const [tokenAmount, setTokenAmount] = useState("");
  const [requiredEth, setRequiredEth] = useState<string>("0");
  const [isPending, setIsPending] = useState(false);

  const [estimatedTokens, setEstimatedTokens] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(false);

  const { mutate: buyTokenMutation, isPending: isBuying } = useBuyToken();

  const slippageBps = 300; // 300 bps = 3%

  const totalEth = (
    parseFloat(requiredEth) *
    (1 + slippageBps / 10000)
  ).toFixed(6);

  const dialogCloseRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!signer || !tokenAddress) return;

    const fetchPrice = async () => {
      setIsLoading(true);
      setError(false);
      try {
        const result = await getTokenPriceSummary(signer, tokenAddress);
        setEstimatedTokens(result.ethPerToken);
      } catch {
        setError(true);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPrice();
  }, [signer, tokenAddress]);

  const handleBuy = async () => {
    if (!signer) return;
    setIsPending(true);
    try {
      // 前端合约交易（原先的 buyToken）完成后，再调用后端记录接口
      const receipt = await buyToken(
        signer,
        tokenAddress,
        totalEth,
        slippageBps
      );
      console.log("链上交易成功:", receipt);

      buyTokenMutation({
        token_address: tokenAddress,
        amount: parseFloat(tokenAmount),
        Price: parseFloat(estimatedTokens || "0"),
        transaction_hash:
          "hash" in receipt
            ? receipt.hash
            : (receipt as any).transactionHash || "",
      });

      dialogCloseRef.current?.click();
    } catch (e) {
      console.error("购买失败", e);
    } finally {
      setIsPending(false);
    }
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="w-[220px] h-[40px] bg-[url('/profile-icons/black-button.png')] bg-no-repeat bg-contain bg-center -ml-8 font-bold text-lg text-lime-400">
          Buy Token
        </button>
      </DialogTrigger>

      <DialogContent className=" bg-[url('/bg.png')] text-lime-400 p-6 rounded-xl">
        <DialogClose ref={dialogCloseRef} className="hidden" />
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold text-lime-400 text-center">
            Buy Token
          </DialogTitle>
        </DialogHeader>

        {/* 1) 用户输入要买的 token 数量 */}
        <Input
          type="number"
          step="0.01"
          value={tokenAmount}
          onChange={async (e) => {
            const value = e.target.value;
            setTokenAmount(value);
            if (!signer || !tokenAddress || !value) return;
            try {
              const eth = await getEthInForTokensOut(
                signer,
                tokenAddress,
                value
              );
              setRequiredEth(eth);
            } catch {
              setRequiredEth("0");
            }
          }}
          placeholder="How many tokens to buy?"
          className=" text-black px-4 py-3 my-4 rounded-full text-center"
        />

        {/* 2) 展示三组数据 */}
        <DialogDescription asChild>
          <div className="text-sm !text-lime-400 mb-6 space-y-1">
            <div>
              Current Price:&nbsp;
              {isLoading
                ? "Loading…"
                : error
                ? "Error"
                : estimatedTokens ?? "-"}{" "}
              JU per token
            </div>
            <div>Token Amount: {tokenAmount}</div>
            <div>Total ETH (with slippage & fee): {totalEth}</div>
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
            onClick={handleBuy}
            disabled={!signer || isPending || isLoading || isBuying}
            className="w-[150px] h-[35px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-md flex items-center justify-center"
          >
            {isPending || isBuying ? "Processing…" : "Confirm Buy"}
          </button>
        </div>

        <DialogFooter className="mt-4 justify-center" />
      </DialogContent>
    </Dialog>
  );
}
