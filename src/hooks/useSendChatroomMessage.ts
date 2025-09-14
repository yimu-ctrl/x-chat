// src/hooks/useSendChatroomMessage.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendChatroomMessage, getChatroomHistory } from "@/services/api";
import {
  SendChatroomMessageRequest,
  GetChatroomHistoryRequest,
} from "@/services/types/api-chat";

export function useSendChatroomMessage(roomId: number) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: SendChatroomMessageRequest) => {
      const resp = await sendChatroomMessage(roomId, data);
      console.log("收到响应：", resp);
      if (resp.code !== 200) {
        throw new Error(resp.message || "发送失败");
      }
      return resp;
    },
    onSuccess: async () => {
      // Refetch only the newest page (pageNo = 1)
      const firstPage = await getChatroomHistory({
        roomId,
        pageNo: 1,
        pageSize: 10,
      } as GetChatroomHistoryRequest);
      // Update only the first page in the cache
      queryClient.setQueryData(
        ["chatroom-history", String(roomId)],
        (old: any) => {
          if (!old) return old;
          return {
            ...old,
            pages: [firstPage, ...old.pages.slice(1)],
          };
        }
      );
    },
    onError: (err: Error) => {
      console.error("发送失败：", err.message);
    },
  });
}
