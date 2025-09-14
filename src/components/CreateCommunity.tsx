"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { FileInput, FileUploader } from "./extension/Fileupload";
import Image from "next/image";
import { useCreateChatroom } from "@/hooks/useCreateChatroom";
import { useUploadChatroomIcon } from "@/hooks/useUploadChatroomIcon";

export default function CreateCommunity({ onClose }: { onClose: () => void }) {
  const [files, setFiles] = useState<File[] | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [communityName, setCommunityName] = useState("");
  const createChatroomMutation = useCreateChatroom();
  const uploadIconMutation = useUploadChatroomIcon();

  const dropzoneOptions = {
    accept: {
      "image/*": [".jpg", ".jpeg", ".png", ".gif"],
    },
    multiple: false,
    maxFiles: 1,
    maxSize: 4 * 1024 * 1024, // 4MB
  };

  useEffect(() => {
    if (files && files.length > 0) {
      const file = files[0];
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);

      return () => {
        URL.revokeObjectURL(url);
        setPreviewUrl(null);
      };
    } else {
      setPreviewUrl(null);
    }
  }, [files]);

  const handleClose = () => {
    setFiles(null);
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-screen-sm  bg-[url('/bg.png')] text-lime-400">
        <DialogHeader>
          <DialogTitle className="flex justify-center text-3xl font-bold mb-4 ">
            Create Your Community
          </DialogTitle>
          <h1 className="font-bold text-2xl text-white text-center">
            Congratulations!
          </h1>
          <DialogDescription className="text-lg leading-relaxed mx-4 text-center text-white">
            You have successfully created your own token.
            <br />
            The next step is to create your own community.
          </DialogDescription>
        </DialogHeader>
        <div className="flex flex-col ">
          <Label htmlFor="name" className="justify-start mb-4 text-base">
            Community Name
          </Label>
          <Input
            id="communityname"
            className="bg-gray-200 h-10"
            placeholder="Please input your community name..."
            value={communityName}
            onChange={(e) => setCommunityName(e.target.value)}
          />
        </div>
        <FileUploader
          value={files}
          onValueChange={setFiles}
          dropzoneOptions={dropzoneOptions}
        >
          <div className="flex flex-col items-center justify-center">
            <h2 className=" text-base">Community Icon:</h2>
            <FileInput className="pt-2 flex items-center justify-center">
              {previewUrl ? (
                <div className="relative w-20 h-20 rounded-md overflow-hidden">
                  <Image
                    src={previewUrl}
                    alt={files?.[0]?.name || "Uploaded file"}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="h-20 w-24 text-sm text-gray-500"
                >
                  Upload Icon
                </Button>
              )}
            </FileInput>
          </div>
        </FileUploader>
        <div className="flex justify-center mt-7">
          <DialogClose asChild>
            <button
              className="w-[200px] h-[40px] bg-[url('/profile-icons/green-button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg"
              onClick={async () => {
                let iconUrl = "";
                if (files?.[0]) {
                  try {
                    const res = await uploadIconMutation.mutateAsync({
                      file: files[0],
                    });
                    iconUrl = res.data.icon_url;
                  } catch (err) {
                    console.error("上传失败", err);
                    return;
                  }
                }

                createChatroomMutation.mutate({
                  name: communityName,
                  avatar_url: iconUrl,
                  introduction: "",
                  extra: "",
                  max_member_count: 100,
                });
              }}
            >
              Confirm
            </button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
