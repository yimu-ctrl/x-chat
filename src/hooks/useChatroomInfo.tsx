import { useQuery, UseQueryResult } from "@tanstack/react-query";
import { getChatroomInfo } from "@/services/api";
import { GetChatroomInfoResponse } from "@/services/types/api-chat";

export function useChatroomInfo(
  roomId: number
): UseQueryResult<GetChatroomInfoResponse, Error> {
  return useQuery({
    queryKey: ["chatroomInfo", roomId],
    queryFn: async () => {
      const resp = await getChatroomInfo(roomId);
      console.log(resp);
      return resp;
    },
  });
}
