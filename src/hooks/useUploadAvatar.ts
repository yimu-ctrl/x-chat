// src/hooks/useUploadAvatar.ts
import { useMutation } from "@tanstack/react-query";
import { uploadAvatar } from "@/services/api";
import {
  UploadAvatarRequest,
  UploadAvatarResponse,
} from "@/services/types/api-user";

export function useUploadAvatar() {
  return useMutation<UploadAvatarResponse, Error, UploadAvatarRequest>({
    mutationFn: async (params) => {
      const resp = await uploadAvatar(params);
      if (resp.code !== 200) {
        throw new Error(resp.message || "上传头像失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      console.log("上传成功，新的头像地址：", data.data.icon_url);
    },
    onError: (err) => {
      console.error("上传失败：", err.message);
    },
  });
}
