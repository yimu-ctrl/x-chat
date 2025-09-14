"use client";

import Image from "next/image";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export interface TaskCardProps {
  title: string;
  subtitle: string;
  coin: string;
  icon: string;
  buttonLabel: string;
  inviteCode: string;
}

export default function TaskCard({
  title,
  subtitle,
  coin,
  icon,
  buttonLabel,
  inviteCode,
}: TaskCardProps) {
  return (
    <div className="flex flex-col justify-between rounded-lg bg-gray-700 p-6 text-center h-[300px]">
      <div className="flex justify-center">
        <div className="flex flex-col items-center justify-center bg-[url('/task-icons/bg.png')] bg-center bg-contain w-20 h-20">
          <Image src={icon} alt={title} width={48} height={48} />
          {coin && (
            <div className="text-xl font-bold text-gray-200">{coin}</div>
          )}
        </div>
      </div>
      <div className="flex-1">
        <h2 className="mt-2 text-xl font-semibold text-white">{title}</h2>
        <p className="mt-1 text-gray-400">{subtitle}</p>
      </div>

      <Dialog>
        <DialogTrigger asChild>
          <button
            className="mt-4 rounded-md px-4 py-2 font-medium text-gray-900 bg-lime-300 hover:bg-lime-400"
            disabled={inviteCode == ""}
          >
            {buttonLabel}
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md bg-[url('/bg.png')] text-lime-400">
          <DialogHeader>
            <DialogTitle>Your Invitation Code</DialogTitle>
          </DialogHeader>
          <div className="flex items-center space-x-2 mt-4">
            <div className="grid flex-1 gap-2">
              <Label htmlFor="invite-code" className="sr-only">
                Invite Code
              </Label>
              <Input id="invite-code" defaultValue={inviteCode} readOnly />
            </div>
            <button
              type="button"
              className="px-3"
              onClick={() => navigator.clipboard.writeText(inviteCode)}
            >
              <span className="sr-only">Copy</span>
              <Copy />
            </button>
          </div>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <button className="mt-2 w-[150px] h-[35px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
                Close
              </button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
