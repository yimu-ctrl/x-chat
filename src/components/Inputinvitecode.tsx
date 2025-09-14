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
import { useInviteCode } from "@/hooks/useInviteCode";
import { useState } from "react";
export default function Inputinvitecode() {
  const { mutate: invitation } = useInviteCode();
  const [inviteCode, setInviteCode] = useState<string>("");

  return (
    <div>
      <Dialog>
        <DialogTrigger asChild>
          <button className="w-[600px] h-[80px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
            Get An Invitation Code?
          </button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-md  bg-[url('/bg.png')] text-lime-400">
          <DialogHeader>
            <DialogTitle>Input Your Invitation Code</DialogTitle>
          </DialogHeader>
          <div className="flex items-center space-x-2 mt-4">
            <div className="grid flex-1 gap-2">
              <Label htmlFor="invite-code" className="sr-only">
                Invitation Code
              </Label>
              <Input
                id="invite-code"
                className="border bg-white text-black focus:outline-none focus:ring-0"
                value={inviteCode}
                onChange={(e) => setInviteCode(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter className="sm:justify-center">
            <DialogClose asChild>
              <button
                className="w-[200px] h-[40px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg mt-4"
                onClick={() => invitation({ invite_code: inviteCode })}
              >
                Confirm
              </button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
