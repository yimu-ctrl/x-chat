// src/hooks/useCreateToken.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createToken } from "@/services/api";
import {
  CreateTokenRequest,
  CreateTokenResponse,
} from "@/services/types/api-token";

export function useCreateToken() {
  const queryClient = useQueryClient();
  return useMutation<CreateTokenResponse, Error, CreateTokenRequest>({
    mutationFn: async (params) => {
      const resp = await createToken(params);
      if (resp.code !== 200) {
        throw new Error(resp.message || "创建 Token 失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tokenByUser"] });
      console.log("Token 创建成功：", data);
    },
    onError: (err: Error) => {
      console.error("Token 创建失败：", err);
    },
  });
}
