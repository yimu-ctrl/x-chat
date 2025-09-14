// src/hooks/useChatroomMembers.ts
import { useQuery } from "@tanstack/react-query";
import { getChatroomMembers } from "@/services/api";
import { ChatroomMember } from "@/services/types/api-chat";

export function useChatroomMembers(roomId: number) {
  return useQuery<{ members: ChatroomMember[]; total: number }>({
    queryKey: ["chatroomMembers", roomId],
    queryFn: async () => {
      const resp = await getChatroomMembers(roomId);
      return resp.data;
    },
  });
}
