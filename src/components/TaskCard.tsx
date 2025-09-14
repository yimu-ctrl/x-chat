"use client";

import React from "react";
import Image from "next/image";
import { useXConnect } from "@/hooks/useXconnect";
import { useAppKitAccount } from "@reown/appkit/react";

export interface TaskCardProps {
  title: string;
  subtitle: string;
  coin?: string;
  icon: string;
  buttonLabel: string;
  signIn?: () => void;
  claim?: () => void;
  refetch?: () => void;
  loading?: boolean;
  status?: 1 | 2 | 3 | 4;
}

export default function TaskCard({
  title,
  subtitle,
  coin,
  icon,
  buttonLabel,
  signIn,
  claim,
  loading = false,
  status,
  refetch,
}: TaskCardProps) {
  // Determine label and disabled based on status
  let displayLabel = buttonLabel;
  let displayDisabled = false;

  const { address } = useAppKitAccount();
  const { connect, isLoading } = useXConnect();

  if (status === 1) {
    // 未完成：可点击，样式同可领取，只是文字不同
    displayLabel = buttonLabel;
    displayDisabled = loading;
  } else if (status === 2 || status === 3) {
    // 可领取
    displayLabel = "Claim";
    displayDisabled = loading;
  } else if (status === 4) {
    // 已领取
    displayLabel = "Claimed";
    displayDisabled = true;
  }

  // Button style class mapping
  let btnClasses = "w-full rounded-md px-4 py-2 font-medium ";
  if (displayDisabled) {
    btnClasses += "bg-gray-500 text-black cursor-not-allowed";
  } else if (status === 1 || status === 2 || status === 3) {
    btnClasses += "bg-lime-300 hover:bg-lime-400 text-black";
  }

  return (
    <div className="flex flex-col justify-between rounded-lg bg-gray-700 p-6 text-center h-[300px]">
      <div className="flex justify-center">
        <div className="flex flex-col items-center justify-center bg-[url('/task-icons/bg.png')] bg-center bg-contain w-20 h-20">
          <Image src={icon} alt={title} width={48} height={48} />
          <div className="text-xl font-bold text-gray-200">{coin}</div>
        </div>
      </div>
      <div className="flex-1">
        <h2 className="mt-2 text-xl font-semibold text-white">{title}</h2>
        <p className="mt-1 text-gray-400">{subtitle}</p>
      </div>
      <div className="mt-4 flex-none">
        <button
          className={btnClasses}
          onClick={() => {
            if (!status) {
              connect(address);
            }
            if (status === 1 && signIn) {
              // First click: complete task
              signIn();
              // Refresh status after completion
              refetch && refetch();
            } else if ((status === 2 || status === 3) && claim) {
              // Subsequent click: claim reward
              claim();
              // Refresh status after claiming
              refetch && refetch();
            }
          }}
          disabled={displayDisabled}
        >
          {loading ? "loading" : displayLabel}
        </button>
      </div>
    </div>
  );
}
