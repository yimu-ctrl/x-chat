import { jwtAtom } from "@/atoms/atoms";
import { getUserChatrooms } from "@/services/api";
import { Chatroom, GetUserChatroomsResponse } from "@/services/types/api-chat";
import { useQuery } from "@tanstack/react-query";
import { useAtom } from "jotai";

export default function useGetUserChatrooms() {
  const [jwt] = useAtom(jwtAtom);
  return useQuery<GetUserChatroomsResponse, Error, Chatroom[]>({
    queryKey: ["getUserChatrooms"],
    queryFn: async () => {
      const res = await getUserChatrooms();
      console.log("getUserChatrooms response:", res);
      return res;
    },
    select: (data) => data.chat_rooms,
    enabled: Boolean(jwt),
  });
}
