import { useMutation } from "@tanstack/react-query";
import { sellToken } from "@/services/api";
import { BuyandSellTokenRequest } from "@/services/types/api-token";

export function useSellToken() {
  return useMutation({
    mutationFn: async (params: BuyandSellTokenRequest) => {
      const resp = await sellToken(params);
      if (resp.code !== 200) {
        throw new Error(resp.message || "卖出失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      console.log("卖出成功：", data.message);
    },
    onError: (err: Error) => {
      console.error("卖出失败：", err.message);
    },
  });
}
