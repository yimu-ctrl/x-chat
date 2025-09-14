// src/hooks/useGetToken.ts
import { useQuery } from "@tanstack/react-query";
import { getToken } from "@/services/api";
import { GetTokenResponse } from "@/services/types/api-token";

export function useGetToken(tokenAddress: string) {
  return useQuery<GetTokenResponse, Error>({
    queryKey: ["token", tokenAddress],
    queryFn: () => getToken(tokenAddress),
  });
}
