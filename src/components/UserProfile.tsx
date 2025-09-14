"use client";

import Image from "next/image";
import image from "@/../public/Screenshot 2025-04-01 at 10.31.54.png";
import { useAtom } from "jotai";
import { userAtom } from "@/atoms/atoms";

export default function UserProfile() {
  const [userInfo] = useAtom(userAtom);
  console.log(userInfo);

  return (
    <div className="flex flex-col w-full min-h-screen">
      <div className="m-10 flex flex-col text-white">
        <div className="flex text-white h-50">
          <Image
            src={userInfo?.avatar_url || image}
            alt={userInfo?.nickname || ""}
            width={200}
            height={100}
            className="rounded-md"
          />
          <div className="flex flex-col justify-between ml-10">
            <p className="font-bold text-4xl pt-2">
              {userInfo?.nickname || "XChat User 001"}
            </p>
            {userInfo?.twitter_username ? (
              <p className="font-bold text-2xl">@{userInfo.twitter_username}</p>
            ) : (
              <p className="font-bold text-2xl">&nbsp;</p>
            )}
            <p className="font-bold text-2xl">{userInfo?.extra || ""}</p>
            <div></div>
          </div>
        </div>

        <p className="mt-10 font-bold text-3xl">Token Holdings</p>
      </div>
    </div>
  );
}
