// src/hooks/useDailySignIn.ts
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { dailySignIn } from "@/services/api";

export function useDailySignIn() {
  // Get the React Query client instance
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const resp = await dailySignIn();
      if (resp.code !== 200) {
        throw new Error(resp.message || "签到失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["taskStatus"] });
      console.log("签到成功：", data.message);
      console.log("签到奖励：", data);
    },
    onError: (err: Error) => {
      console.error("签到失败：", err.message);
    },
  });
}
