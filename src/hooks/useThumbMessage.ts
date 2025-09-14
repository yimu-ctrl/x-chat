// src/hooks/useThumbMessage.ts
import { thumbMessage } from "@/services/api";
import { ThumbRequest } from "@/services/types/api-chat";
import { useMutation } from "@tanstack/react-query";

export function useThumbMessage() {
  return useMutation({
    mutationFn: async (params: ThumbRequest) => {
      const res = await thumbMessage(params);
      if (res.code !== 200) {
        throw new Error(res.message || "点赞/不喜欢失败");
      }
      return res;
    },
    onSuccess: (data) => {
      console.log("操作成功：", data.message);
    },
    onError: (error: Error) => {
      console.error("操作失败：", error.message);
    },
  });
}
