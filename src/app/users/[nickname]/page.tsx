"use client";

import Image from "next/image";
import { useQuery } from "@tanstack/react-query";
import { getUsersInfo, getTokenByUserId } from "@/services/api";
import { useParams } from "next/navigation";
import BuyCoinUnauthorized from "@/components/BuyAndSellCoin/BuyCoinUnauthorized";
import SellCoinUnauthorized from "@/components/BuyAndSellCoin/SellCoinUnauthorized";
import { useEffect, useState } from "react";
import { getTokenPriceSummary } from "@/hooks/wagmi/useTokenPrice";
import { useEthersSigner } from "@/hooks/useEthersSigner";
import { Button } from "@/components/ui/button";
import { useTokenHolders } from "@/hooks/useTokenHolders";
import TokenHoldingsList from "@/components/TokenHoldingsList";

export default function Userpage() {
  const { nickname: encNickname } = useParams() as { nickname: string };

  const nickname = decodeURIComponent(encNickname);

  const { data: userdata } = useQuery({
    queryFn: () => getUsersInfo({ key: nickname }),
    queryKey: ["user", nickname],
    enabled: true,
  });

  const userInfo = userdata?.users[0];

  const { data: tokenList } = useQuery({
    queryKey: ["tokenByUser", userInfo?.id],
    queryFn: () => getTokenByUserId({ user_id: String(userInfo?.id) }),
    enabled: !!userInfo?.id,
  });

  // 如果接口返回单个 Token 对象，直接取 token_address
  const tokenAddr = tokenList?.tokens?.[0]?.token_address as `0x${string}`;
  const coinSymbol = tokenList?.tokens?.[0]?.token_symbol;

  const { data: tokenholder } = useTokenHolders(tokenAddr);

  const signer = useEthersSigner();
  const [price, setPrice] = useState<string | null>(null);

  useEffect(() => {
    if (!signer || !tokenAddr) return;

    const fetchPrice = async () => {
      try {
        const result = await getTokenPriceSummary(signer, tokenAddr);
        setPrice(result.ethPerToken);
      } catch (err) {
        console.error("Failed to fetch token price", err);
      }
    };

    fetchPrice();
  }, [signer, tokenAddr]);

  return (
    <div className="min-h-screen w-full bg-black">
      <div className="flex flex-col w-full min-h-screen">
        <div className="m-10 flex flex-col text-white">
          <div className="flex text-white h-50">
            <Image
              src={userInfo?.avatar_url || "/cat.png"}
              alt={userInfo?.nickname || ""}
              width={200}
              height={100}
              className="rounded-md"
            />
            <div className="flex flex-col justify-between ml-10">
              <p className="font-bold text-4xl pt-2">{userInfo?.nickname}</p>
              <p className="font-bold text-2xl">
                @{userInfo?.twitter_username}
              </p>
              <p className="font-bold text-2xl">{userInfo?.extra || ""}</p>
            </div>
          </div>
          {!tokenAddr ? (
            <p className="mt-10 h-12 rounded-lg bg-gray-800 flex items-center justify-center font-bold text-3xl">
              No token
            </p>
          ) : (
            <>
              <p className="mt-10 h-12 rounded-lg bg-gray-800 flex items-center justify-center font-bold text-3xl">
                {tokenholder?.sumFollows}
                <span className="text-purple-600 mx-2">{coinSymbol}</span>
                Holders
              </p>
              <p className="mt-10 font-bold text-3xl">Token Holdings Issued</p>
              <div className="mt-6">
                <TokenHoldingsList
                  tokenholder={tokenholder?.data ?? []}
                  tokenname={coinSymbol ?? ""}
                />
              </div>
            </>
          )}

          {tokenAddr ? (
            <>
              <div className="fixed bottom-4 right-4 flex gap-10 z-50">
                <div className="flex-col text-center justify-center space-y-4">
                  <div className=""> Coin Price: {price ?? "-"} JU</div>
                  <BuyCoinUnauthorized tokenAddress={tokenAddr ?? ""} />
                </div>
                <div className="flex-col text-center justify-center space-y-4">
                  <div className="div">Coin Price: {price ?? "-"} JU</div>
                  <SellCoinUnauthorized tokenAddress={tokenAddr ?? ""} />
                </div>
              </div>
              <div className="fixed top-50 right-4 flex z-25">
                <Button
                  onClick={async () => {
                    try {
                      await (window.ethereum as any)?.request({
                        method: "wallet_watchAsset",
                        params: {
                          type: "ERC20",
                          options: {
                            address: tokenAddr,
                            symbol: tokenList?.tokens[0].token_symbol, // TODO: 替换为你的代币 symbol（可动态获取）
                            decimals: 18,
                          },
                        },
                      });
                    } catch (err) {
                      console.error("Failed to add token to MetaMask", err);
                    }
                  }}
                >
                  Add Your Coin to MetaMask
                </Button>
              </div>
            </>
          ) : null}
        </div>
      </div>
    </div>
  );
}
