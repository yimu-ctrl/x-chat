// src/hooks/useUploadIcon.ts
import { useMutation } from "@tanstack/react-query";
import { uploadIcon } from "@/services/api";
import { UploadIconResponse } from "@/services/types/api-token";
import { useAtomValue } from "jotai";
import { jwtAtom } from "@/atoms/atoms";

export function useUploadTokenIcon() {
  const token = useAtomValue(jwtAtom);
  return useMutation<string, Error, File>({
    mutationFn: async (file: File) => {
      if (!token) {
        throw new Error("请先登录");
      }
      const resp: UploadIconResponse = await uploadIcon(file);

      if (resp.code !== 200) {
        throw new Error(resp.message || "上传失败");
      }
      return resp.data.icon_url;
    },
    onSuccess: (iconUrl) => {
      console.log("上传成功，图标地址：", iconUrl);
    },
    onError: (err: Error) => {
      console.error("上传失败：", err.message);
    },
  });
}
