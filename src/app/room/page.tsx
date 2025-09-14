"use client";
import { userAtom } from "@/atoms/atoms";
import CommunityCard from "@/components/CommunityCard";
import CreateCommunity from "@/components/CreateCommunity";
import CreateCommunityNotice from "@/components/CreateCommunityNotice";
import CreateToken from "@/components/CreateTokenList";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import React from "react";
import { Input } from "@/components/ui/input";
import UserGrid from "@/components/UserCard";
import XnotConnected from "@/components/XnotConnected";
import { searchUsers, getTokenByUserId } from "@/services/api";
import { useQuery } from "@tanstack/react-query";
import { useAtom } from "jotai";
import Image from "next/image";
import { useState } from "react";

export default function RoomPage() {
  const [selectUser, setSelectUser] = useState(false);
  const [inputValue, setInputValue] = useState("");

  const userInfo = useAtom(userAtom)[0];
  const isXConnected = Boolean(userInfo?.twitter_id);

  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ["searchUsers", { inputValue }],
    queryFn: () => searchUsers({ key: inputValue }),
    enabled: false,
  });

  const { data: tokenList } = useQuery({
    queryKey: ["tokenByUser", userInfo?.id],
    queryFn: () => getTokenByUserId({ user_id: String(userInfo?.id) }),
    enabled: !!userInfo?.id,
  });

  const tokenAddr = tokenList?.tokens?.[0]?.token_address as
    | `0x${string}`
    | undefined;

  type ModalType =
    | "Connected"
    | "notConnected"
    | "createcommunity"
    | "notice"
    | null;
  const [modalType, setModalType] = useState<ModalType>(null);

  const handleCreateTokenClick = () => {
    if (tokenAddr) {
      setModalType("createcommunity");
    } else if (isXConnected) {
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

  return (
    <div className="w-full h-full bg-black">
      <MaxWidthWrapper>
        <div className="flex flex-col text-black">
          <div className="pt-12 bg-black w-full z-10 pb-4">
            <div className="relative w-full">
              <Image
                src="/room-icons/search-icon.png"
                alt=""
                width={24}
                height={24}
                onClick={() => refetch()}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-green-400 rounded-lg hover:bg-gray-200"
              />
              <Input
                className="w-full pl-12 pr-14 h-16 bg-white rounded-xl shadow-sm"
                placeholder="Input any key words to search..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && refetch()}
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center space-x-4">
                {selectUser ? (
                  <Image
                    src="/Frame 5.png"
                    alt="Selected User"
                    width={50}
                    height={50}
                  />
                ) : (
                  <Image
                    src="/Frame 7.png"
                    alt="Default User"
                    width={50}
                    height={50}
                    onClick={() => setSelectUser(true)}
                  />
                )}
                {selectUser ? (
                  <Image
                    src="/Frame 8.png"
                    alt="Selected User"
                    width={50}
                    height={50}
                    onClick={() => setSelectUser(false)}
                  />
                ) : (
                  <Image
                    src="/Frame 6.png"
                    alt="Default User"
                    width={50}
                    height={50}
                  />
                )}
              </div>
            </div>
            <div className="flex justify-between mt-8">
              <button className="w-[200px] h-[64px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
                Hottest Community
              </button>
              <button
                className="w-[200px] h-[64px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg"
                onClick={() => {
                  if (tokenAddr) {
                    setModalType("createcommunity");
                  } else {
                    setModalType("notice");
                  }
                }}
              >
                Create Community
              </button>
            </div>
          </div>

          <div className="mt-20">
            {selectUser ? (
              <UserGrid users={data?.users ?? []} />
            ) : (
              <CommunityCard />
            )}
          </div>
        </div>

        {modalType === "notice" && (
          <CreateCommunityNotice
            onClose={handleClose}
            handleCreateTokenClick={handleCreateTokenClick}
          />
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
      </MaxWidthWrapper>
    </div>
  );
}
