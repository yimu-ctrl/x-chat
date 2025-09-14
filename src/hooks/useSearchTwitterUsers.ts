import { useQuery } from "@tanstack/react-query";
import { searchTwitterUsers } from "@/services/api";
import type {
  SearchTwitterUsersRequest,
  SearchTwitterUsersResponse,
} from "@/services/types/api-user";

export function useSearchTwitterUsers(
  params: SearchTwitterUsersRequest,
  enabled = true
) {
  return useQuery<SearchTwitterUsersResponse, Error>({
    queryKey: ["searchTwitterUsers", params],
    queryFn: () => searchTwitterUsers(params),
    enabled: enabled && !!params.twitter_username, // 只有有关键词时才触发
    retry: 1,
    staleTime: 1000 * 60,
  });
}
