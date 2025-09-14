import { useMutation, useQueryClient } from "@tanstack/react-query";
import { followTwitter } from "@/services/api";
import { TwitterFollowResponse } from "@/services/types/api-task";

export function useTwitterFollow() {
  const queryClient = useQueryClient();
  return useMutation<TwitterFollowResponse, Error, void>({
    mutationFn: async () => {
      const resp = await followTwitter();
      if (resp.code !== 200) {
        throw new Error(resp.message || "关注失败");
      }
      return resp;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["taskStatus"] });
      console.log("关注成功：", data.message);
    },
    onError: (err: Error) => {
      console.error("关注失败：", err.message);
    },
  });
}
