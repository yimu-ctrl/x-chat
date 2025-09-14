import { useMutation } from "@tanstack/react-query";
import { updateUser } from "@/services/api";
import type {
  UpdateUserRequest,
  UpdateUserResponse,
} from "@/services/types/api-user";

export function useUpdateUser() {
  return useMutation<UpdateUserResponse, Error, UpdateUserRequest>({
    mutationFn: (params) => updateUser(params),
    onSuccess: (data) => {
      console.log("用户更新成功：", data.message);
      console.log("用户更新数据：", data);
    },
    onError: (err: Error) => {
      console.error("用户更新失败：", err.message);
    },
  });
}
