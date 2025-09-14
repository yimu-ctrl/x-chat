// src/hooks/useChatroomJoinLeave.ts
import { useMutation } from "@tanstack/react-query";
import { joinChatroom, leaveChatroom } from "@/services/api";

export function useJoinChatroom() {
  return useMutation({
    mutationFn: async (roomId: number) => {
      const resp = await joinChatroom(roomId);
      if (resp.code !== 200) throw new Error(resp.message || "加入失败");
      return resp;
    },
    onSuccess: (data) => {
      console.log("加入成功：", data.message);
    },
    onError: (err: Error) => {
      console.error("加入失败：", err.message);
    },
  });
}

export function useLeaveChatroom() {
  return useMutation({
    mutationFn: async (roomId: number) => {
      const resp = await leaveChatroom(roomId);
      if (resp.code !== 200) throw new Error(resp.message || "离开失败");
      return resp;
    },
    onSuccess: (data) => {
      console.log("离开成功：", data.message);
    },
    onError: (err: Error) => {
      console.error("离开失败：", err.message);
    },
  });
}
