import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { useXConnect } from "@/hooks/useXconnect";
import { useAppKitAccount } from "@reown/appkit/react";

export default function XnotConnected({ onClose }: { onClose: () => void }) {
  const { connect, isLoading, error } = useXConnect();
  const { address, isConnected, caipAddress, status, embeddedWalletInfo } =
    useAppKitAccount();
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-screen-sm  bg-[url('/bg.png')] text-lime-400">
        <DialogHeader>
          <DialogTitle className="flex justify-center text-3xl font-bold mb-4 text-green-400">
            Create your token
          </DialogTitle>
          <DialogDescription className="text-lg leading-relaxed mx-4 text-white">
            In the <span className="text-lime-400">XChat beta</span>, only
            X-linked accounts can create token. You can link your X account or
            wait for our official release! Thanks for your understanding!
          </DialogDescription>
        </DialogHeader>
        <div className="flex justify-center space-x-6 mt-7">
          <DialogClose asChild>
            <button className="w-[220px] h-[50px] bg-[url('/profile-icons/purple-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
              Cancel
            </button>
          </DialogClose>
          <button
            className="w-[220px] h-[50px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg"
            onClick={() => connect(address)}
            disabled={isLoading}
          >
            {isLoading ? "Connecting…" : "Connect X"}
          </button>
        </div>
        {error && (
          <p className="mt-4 text-center text-red-500">{error.message}</p>
        )}
      </DialogContent>
    </Dialog>
  );
}
