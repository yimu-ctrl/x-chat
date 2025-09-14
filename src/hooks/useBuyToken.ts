// src/hooks/useBuyToken.ts
import { useMutation } from "@tanstack/react-query";
import { buyToken } from "@/services/api";
import { BuyandSellTokenRequest } from "@/services/types/api-token";

export function useBuyToken() {
  return useMutation({
    mutationFn: async (params: BuyandSellTokenRequest) => {
      const resp = await buyToken(params);
      if (resp.code !== 200) {
        throw new Error(resp.message || "买入失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      console.log("买入成功：", data.message);
    },
    onError: (err: Error) => {
      console.error("买入失败：", err.message);
    },
  });
}
