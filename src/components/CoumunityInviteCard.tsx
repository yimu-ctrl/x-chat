"use client";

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

export default function CommunityInviteCard({ inviteCode = "12345" }) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <button className="w-[150px] h-[35px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg flex items-center justify-center">
          Share
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md bg-[url('/bg.png')] text-lime-400">
        <DialogHeader>
          <DialogTitle>Your Invitation Code Is</DialogTitle>
        </DialogHeader>
        <div className="flex items-center space-x-2 mt-4">
          <div className="grid flex-1 gap-2">
            <Label htmlFor="invite-code" className="sr-only">
              Invite Code
            </Label>
            <Input
              id="invite-code"
              defaultValue={inviteCode}
              readOnly
              className="bg-gray-400 text-black ring-0 focus:ring-0 focus:border-gray-400 hover:bg-gray-300 cursor-pointer"
            />
          </div>
          <Button
            type="button"
            size="sm"
            className="px-3"
            onClick={() => navigator.clipboard.writeText(inviteCode)}
          >
            <span className="sr-only">Copy</span>
            <Copy />
          </Button>
        </div>
        <DialogFooter className="sm:justify-center">
          <DialogClose asChild>
            <button className="mt-2 w-[150px] h-[35px] bg-[url('/profile-icons/purple-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
              Close
            </button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
