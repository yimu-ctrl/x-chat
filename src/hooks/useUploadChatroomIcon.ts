// src/hooks/useUploadChatroomIcon.ts
import { useMutation } from "@tanstack/react-query";
import { uploadChatroomIcon } from "@/services/api";
import type {
  UploadChatroomIconRequest,
  UploadChatroomIconResponse,
} from "@/services/types/api-chat";

export function useUploadChatroomIcon() {
  return useMutation<
    UploadChatroomIconResponse,
    Error,
    UploadChatroomIconRequest
  >({
    mutationFn: async (params) => {
      const resp = await uploadChatroomIcon(params);
      console.log("upload response", resp);
      if (resp.code !== 200) {
        throw new Error(resp.message || "上传失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      console.log("上传成功:", data.data.icon_url);
    },
    onError: (err) => {
      console.error("上传失败:", err.message);
    },
  });
}
