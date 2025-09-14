"use client";

import React, { useEffect } from "react";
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

export default function TaskCard7Day({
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
  let displayDisabled = loading || false;

  const { address } = useAppKitAccount();
  const { connect, isLoading } = useXConnect();

  // Refresh status on component mount
  useEffect(() => {
    refetch?.();
  }, [refetch]);

  if (status === 1) {
    // 未达成任务条件: 显示灰色 Finish
    displayLabel = buttonLabel;
    displayDisabled = true;
  } else if (status === 2 || status === 3) {
    // 任务达成后: 显示绿色 Finish（可点击）
    displayLabel = buttonLabel;
    displayDisabled = false;
  } else if (status === 4) {
    // 已领取: 显示灰色 Claimed
    displayLabel = "Claimed";
    displayDisabled = true;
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
          className={`w-full rounded-md px-4 py-2 font-medium text-gray-900  ${
            displayDisabled ? "bg-gray-500" : "bg-lime-300 hover:bg-lime-400"
          }`}
          onClick={async () => {
            // If no status, connect wallet first
            if (!status) {
              await connect(address);
              refetch?.();
              return;
            }
            // Complete task
            if (status === 1 && signIn) {
              await signIn();
              refetch?.();
            }
            // Claim reward
            else if ((status === 2 || status === 3) && claim) {
              await claim();
              refetch?.();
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
