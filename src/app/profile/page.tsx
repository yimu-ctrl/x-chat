"use client";

import Image from "next/image";
import { EditProfileButton } from "@/components/EditProfileButton";
import TokenHoldingsList from "@/components/TokenHoldingsList";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import CreateToken from "@/components/CreateTokenList";
import XnotConnected from "@/components/XnotConnected";
import CreateCommunity from "@/components/CreateCommunity";
import { useAtom } from "jotai";
import { userAtom, jwtAtom } from "@/atoms/atoms";
import BuyCoinUnauthorized from "@/components/BuyAndSellCoin/BuyCoinUnauthorized";
import SellCoinUnauthorized from "@/components/BuyAndSellCoin/SellCoinUnauthorized";
import { useQuery } from "@tanstack/react-query";
import { getTokenByUserId } from "@/services/api";
import { getTokenPriceSummary } from "@/hooks/wagmi/useTokenPrice";
import { useEthersSigner } from "@/hooks/useEthersSigner";
import { juchainMain, juchaintest } from "@/config";
import { useTokenHolders } from "@/hooks/useTokenHolders";

export default function ProfilePage() {
  const signer = useEthersSigner({ chainId: juchaintest.id }) as any;
  const [userInfo] = useAtom(userAtom);
  const [jwt] = useAtom(jwtAtom);
  const { data: tokenList } = useQuery({
    queryKey: ["tokenByUser", userInfo?.id, jwt],
    queryFn: () => getTokenByUserId({ user_id: String(userInfo?.id) }),
    retry: false,
    enabled: !!userInfo?.id && !!jwt,
  });
  const coinSymbol = tokenList?.tokens?.[0]?.token_symbol;
  const tokenAddr = tokenList?.tokens?.[0]?.token_address as `0x${string}`;
  const { data: tokenholder } = useTokenHolders(tokenAddr);
  const [price, setPrice] = useState<string | null>(null);

  useEffect(() => {
    const fetchPrice = async () => {
      if (!signer || !tokenAddr) return;
      try {
        const result = await getTokenPriceSummary(signer, tokenAddr);
        setPrice(result.ethPerToken);
      } catch (err) {
        console.error("Failed to fetch token price", err);
      }
    };
    fetchPrice();
  }, [signer, tokenAddr]);

  // Determine if a Twitter account is connected
  const isXConnected = Boolean(userInfo?.twitter_id);

  type ModalType = "Connected" | "notConnected" | "createcommunity" | null;
  const [modalType, setModalType] = useState<ModalType>(null);

  const handleCreateTokenClick = () => {
    if (isXConnected) {
      setModalType("Connected");
    } else {
      setModalType("notConnected");
    }
  };

  const handleClose = () => {
    setModalType(null);
  };

  const CreateTokenSuccess = () => {
    setModalType("createcommunity");
  };

  useEffect(() => {
    const fetchPrice = async () => {
      if (!signer || !tokenAddr) return;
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
    <div className="flex flex-col w-full min-h-screen bg-black">
      <div className="m-10 flex flex-col text-white">
        <div className="flex text-white h-50">
          <Image
            src={userInfo?.avatar_url || "cat.png"}
            alt={userInfo?.nickname || ""}
            width={200}
            height={100}
            className="rounded-md"
          />
          <div className="flex flex-col justify-between ml-10 items-start">
            <p className="font-bold text-4xl pt-2">
              {userInfo?.nickname || "XChat User 001"}
            </p>
            {userInfo?.twitter_username ? (
              <p className="font-bold text-2xl">@{userInfo.twitter_username}</p>
            ) : (
              <p className="font-bold text-2xl">&nbsp;</p>
            )}
            <p className="font-bold text-2xl">{userInfo?.extra || ""}</p>
            <div className="flex items-start -ml-8">
              <EditProfileButton />
            </div>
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

        {!tokenAddr ? (
          <div className="flex justify-center items-center absolute bottom-0 mb-4 inset-x-0">
            <button
              onClick={handleCreateTokenClick}
              className="w-96 h-16 bg-[url('/mainpage/xbutton.png')] bg-no-repeat bg-contain bg-center -ml-8 font-bold text-lg text-black"
            >
              Create Token
            </button>
          </div>
        ) : null}

        {!tokenAddr ? null : (
          <>
            <div className="fixed bottom-4 right-4 flex gap-10 z-50">
              <div className="flex-col text-center justify-center space-y-4">
                <div className="flex">
                  <Image
                    src="/profile-icons/ETH.png"
                    alt="JU"
                    width={12}
                    height={12}
                    className="mr-2"
                  />
                  {price ?? "-"} JU
                </div>
                <BuyCoinUnauthorized tokenAddress={tokenAddr ?? ""} />
              </div>
              <div className="flex-col text-center justify-center space-y-4">
                <div className="flex">
                  <Image
                    src="/profile-icons/ETH.png"
                    alt="JU"
                    width={12}
                    height={12}
                    className="mr-2"
                  />
                  {price ?? "-"} JU
                </div>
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
        )}

        {modalType === "notConnected" && (
          <XnotConnected onClose={handleClose} />
        )}

        {modalType === "Connected" && (
          <CreateToken onClose={handleClose} Confirm={CreateTokenSuccess} />
        )}

        {modalType === "createcommunity" && (
          <CreateCommunity onClose={handleClose} />
        )}
      </div>
    </div>
  );
}
