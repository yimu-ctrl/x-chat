import { useMutation } from "@tanstack/react-query";
import { inviteCode } from "@/services/api";
import {
  InviteCodeRequest,
  InviteCodeResponse,
} from "@/services/types/api-task";

export function useInviteCode() {
  return useMutation<InviteCodeResponse, Error, InviteCodeRequest>({
    mutationFn: (params) => inviteCode(params),
    onSuccess: (data) => {
      console.log("邀请码验证成功：", data);
    },
    onError: (err: Error) => {
      console.error("邀请码验证失败：", err.message);
    },
  });
}
