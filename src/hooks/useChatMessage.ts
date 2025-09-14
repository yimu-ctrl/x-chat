import { useInfiniteQuery } from "@tanstack/react-query";
import { getChatroomHistory } from "@/services/api";
import {
  GetChatroomHistoryRequest,
  GetChatroomHistoryResponse,
} from "@/services/types/api-chat";

interface UseChatMessageOptions {
  pageSize?: number;
  staleTime?: number;
  retryCount?: number;
}

export function useChatMessage(
  roomId: string,
  options: UseChatMessageOptions = {}
) {
  const { pageSize = 10, staleTime = 1000 * 30, retryCount = 3 } = options;

  return useInfiniteQuery<GetChatroomHistoryResponse, Error>({
    queryKey: ["chatroom-history", roomId],
    queryFn: async ({ pageParam = 1 }) => {
      try {
        const response = await getChatroomHistory({
          roomId: Number(roomId),
          pageNo: pageParam,
          pageSize,
        } as GetChatroomHistoryRequest);
        console.log("获取聊天记录响应:", response);

        return response;
      } catch (error: unknown) {
        const message = error instanceof Error ? error.message : "未知错误";
        throw new Error(`获取聊天记录失败: ${message}`);
      }
    },
    getNextPageParam: (lastPage) =>
      lastPage.data.page_no < lastPage.data.pages
        ? lastPage.data.page_no + 1
        : undefined,
    initialPageParam: 1, // 添加初始页面参数
    staleTime,
    retry: retryCount,
    enabled: !!roomId, // 仅在提供 roomId 时运行查询
  });
}
