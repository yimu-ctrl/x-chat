import { useState, useEffect } from "react";
import { FileInput, FileUploader } from "./extension/Fileupload";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { DialogClose } from "@radix-ui/react-dialog";
import { useAtom } from "jotai";
import { userAtom } from "@/atoms/atoms";
import { useUpdateUser } from "@/hooks/useUpdateUser";
import { useUploadAvatar } from "@/hooks/useUploadAvatar";

export function EditProfileButton() {
  const [open, setOpen] = useState(false);
  const [files, setFiles] = useState<File[] | null>(null);
  const [userInfo, setUserInfo] = useAtom(userAtom);
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    userInfo?.avatar_url || null
  );
  const { mutate: updateAvatar, data: avatar } = useUploadAvatar();
  const { mutate: updateUser } = useUpdateUser();
  const [nickname, setNickname] = useState("");
  const [extra, setExtra] = useState("");

  const handleSubmit = () => {
    if (files && files.length > 0) {
      const file = files[0];
      updateAvatar(
        { file },
        {
          onSuccess: (res) => {
            console.log("Avatar uploaded successfully:", res);
            updateUser(
              {
                nickname: nickname || userInfo?.nickname,
                avatar_url: res.data!.icon_url,
                extra: extra || userInfo?.extra,
              },
              {
                onSuccess: (res) => {
                  // update local userAtom
                  setUserInfo((prev) => ({
                    ...prev!,
                    nickname: nickname || prev!.nickname,
                    avatar_url: res.data!.icon_url,
                    extra: extra || prev!.extra,
                  }));
                  setOpen(false);
                  setPreviewUrl(null);
                },
              }
            );
          },
        }
      );
    } else {
      updateUser(
        {
          nickname: nickname || userInfo?.nickname,
          avatar_url: userInfo?.avatar_url,
          extra: extra || userInfo?.extra,
        },
        {
          onSuccess: (res) => {
            // update local userAtom
            setUserInfo((prev) => ({
              ...prev!,
              nickname: nickname || prev!.nickname,
              avatar_url: prev!.avatar_url,
              extra: extra || prev!.extra,
            }));
            setOpen(false);
            setPreviewUrl(null);
          },
        }
      );
    }
  };

  useEffect(() => {
    if (files && files.length > 0) {
      const file = files[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
      console.log("File selected:", file);
      return () => {
        URL.revokeObjectURL(url);
        setPreviewUrl(null);
      };
    } else {
      setPreviewUrl(null);
    }
  }, [files]);

  const dropzoneOptions = {
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".gif"] },
    multiple: false,
    maxFiles: 1,
    maxSize: 4 * 1024 * 1024, // 4MB
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(isOpen) => {
        setOpen(isOpen);
        if (!isOpen) {
          setPreviewUrl(null);
        }
      }}
    >
      <DialogTrigger asChild>
        <button className="w-[200px] h-[40px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
          Edit Profile
        </button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] bg-[url('/bg.png')] flex flex-col text-lime-400">
        <DialogHeader className="flex flex-col items-center text-center">
          <DialogTitle className="w-full text-center">Edit profile</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-y-6">
          <div className="flex items-center gap-5">
            <Label htmlFor="name" className="text-right">
              Name:
            </Label>
            <Input
              id="name"
              defaultValue={userInfo?.nickname || ""}
              className="focus:outline-none focus:ring-0  bg-gray-300 text-black"
              onChange={(e) => setNickname(e.target.value)}
            />
          </div>

          <div className="flex flex-col">
            <Label>Profile Photo:</Label>
            <div className="">
              <FileUploader
                value={files}
                onValueChange={setFiles}
                dropzoneOptions={dropzoneOptions}
              >
                <div className="flex flex-col items-center justify-center">
                  <FileInput className="pt-2 flex items-center justify-center">
                    {previewUrl ? (
                      <div className="relative w-24 h-24 rounded-md overflow-hidden">
                        <Image
                          src={previewUrl!}
                          alt={files?.[0]?.name || "Uploaded file"}
                          fill
                          unoptimized
                          loader={({ src }) => src}
                          className="object-cover"
                        />
                      </div>
                    ) : (
                      <Button
                        variant="outline"
                        className="h-24 w-24 text-sm text-gray-500"
                      >
                        Upload Icon
                      </Button>
                    )}
                  </FileInput>
                </div>
              </FileUploader>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="Profile" className="items-start">
              About: (250 max)
            </Label>
            <Input
              id="Profile"
              defaultValue={userInfo?.extra || ""}
              maxLength={250}
              className="focus:outline-none focus:ring-0 ring-0"
              onChange={(e) => setExtra(e.target.value)}
            />
          </div>
        </div>
        <DialogFooter>
          <div className="flex gap-12 w-full justify-between px-3">
            <DialogClose asChild>
              <button className="w-[180px] h-[45px] bg-[url('/profile-icons/purple-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
                Cancel
              </button>
            </DialogClose>
            <button
              className="w-[180px] h-[45px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg"
              type="submit"
              onClick={handleSubmit}
            >
              Save changes
            </button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
