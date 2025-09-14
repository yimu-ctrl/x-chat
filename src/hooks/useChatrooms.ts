// src/hooks/useChatrooms.ts
import { useQuery, UseQueryOptions } from "@tanstack/react-query";
import { getChatrooms } from "@/services/api";
import {
  GetChatroomsRequest,
  GetChatroomsResponse,
  Chatroom,
} from "@/services/types/api-chat";
import { useAtom } from "jotai";
import { jwtAtom } from "@/atoms/atoms";

export function useChatrooms() {
  const [jwt] = useAtom(jwtAtom);
  return useQuery<GetChatroomsResponse, Error, Chatroom[]>({
    queryKey: ["chatrooms"],
    queryFn: async () => {
      const resp = await getChatrooms();
      return resp;
    },
    select: (data) => data.rooms,
    enabled: Boolean(jwt),
  });
}
