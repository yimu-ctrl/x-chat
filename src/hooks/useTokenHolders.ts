import { getTokenHolders } from "@/services/api";
import { GetTokenHoldersResponse } from "@/services/types/api-chat";
import { useQuery } from "@tanstack/react-query";

export function useTokenHolders(tokenAddress?: string) {
  return useQuery<GetTokenHoldersResponse, Error>({
    queryKey: ["tokenHolders", tokenAddress],
    queryFn: () => {
      if (!tokenAddress) {
        return Promise.reject(new Error("tokenAddress is required"));
      }
      return getTokenHolders(tokenAddress) as Promise<GetTokenHoldersResponse>;
    },
    enabled: Boolean(tokenAddress),
  });
}
