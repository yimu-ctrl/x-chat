import { useMutation, useQueryClient } from "@tanstack/react-query";
import { claimTask } from "@/services/api";
import type { ClaimTaskRequest } from "@/services/types/api-task";

export function useClaimTask() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, ClaimTaskRequest>({
    mutationFn: (params) => claimTask(params),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["taskStatus"] });
      console.log("领取成功");
    },
    onError: (err) => {
      console.error("领取失败：", err.message);
    },
  });
}
