"use client";
import React from "react";
import MaxWidthWrapper from "./MaxWidthWrapper";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  return (
    <div className=" bg-[url('/mainpage/bg.png')] bg-cover bg-center sticky top-0 z-[100] min-h-[72px]">
      <div className="flex items-center justify-between py-4">
        {/* 左边 logo */}
        <div className="flex-shrink-0 ml-5">
          <Link href="/">
            <Image src="/mainpage/logo.png" alt="x" width={50} height={50} />
          </Link>
        </div>
        <MaxWidthWrapper className="max-w-screen-lg">
          {/* 中间导航按钮 */}
          <div className="flex items-center justify-between gap-2">
            <Link href="/room">
              <Image
                src={
                  pathname === "/room"
                    ? "/navbaricons/room-active.png"
                    : "/navbaricons/room.png"
                }
                alt="room"
                width={40}
                height={40}
              />
            </Link>
            <Link href="/chat">
              <Image
                src={
                  pathname.startsWith("/chat")
                    ? "/navbaricons/chat-active.png"
                    : "/navbaricons/chat.png"
                }
                alt="chat"
                width={40}
                height={40}
              />
            </Link>
            <Link href="/task">
              <Image
                src={
                  pathname === "/task"
                    ? "/navbaricons/task-active.png"
                    : "/navbaricons/task.png"
                }
                alt="task"
                width={40}
                height={40}
              />
            </Link>
            <Link href="/profile">
              <Image
                src={
                  pathname === "/profile"
                    ? "/navbaricons/profile-active.png"
                    : "/navbaricons/profile.png"
                }
                alt="profile"
                width={40}
                height={40}
              />
            </Link>
          </div>
        </MaxWidthWrapper>

        {/* 右边钱包按钮 */}
        <div className="flex-shrink-0 mr-5">
          <appkit-button balance="hide" size="sm" />
        </div>
      </div>
    </div>
  );
}
