import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";

export default function CreateCommunityNotice({
  onClose,
  handleCreateTokenClick,
}: {
  onClose: () => void;
  handleCreateTokenClick: () => void;
}) {
  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-screen-sm  bg-[url('/bg.png')] text-lime-400">
        <DialogHeader>
          <DialogTitle className="flex justify-center text-3xl font-bold mb-4">
            Create Your Community
          </DialogTitle>
          <DialogDescription className="text-lg text-center leading-relaxed mx-4 text-white">
            In the <span className="text-lime-400">XChat beta</span>, only token
            issuers can create communities. You can issue a token or wait for
            our official release! Thanks for your understanding!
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
            onClick={() => handleCreateTokenClick()}
          >
            Create Token
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
