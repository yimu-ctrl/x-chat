// src/hooks/useCreateChatroom.ts
import { useMutation } from "@tanstack/react-query";
import { createChatroom } from "@/services/api";
import { CreateChatroomRequest } from "@/services/types/api-chat";

export function useCreateChatroom() {
  return useMutation({
    mutationFn: async (params: CreateChatroomRequest) => {
      const resp = await createChatroom(params);
      if (resp.code !== 200) {
        throw new Error(resp.message || "创建聊天室失败");
      }
      return resp.data;
    },
    onSuccess: (data) => {
      console.log("聊天室创建成功：", data);
    },
    onError: (err: Error) => {
      console.error("聊天室创建失败：", err.message);
    },
  });
}
