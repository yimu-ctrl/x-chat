import { useQuery } from "@tanstack/react-query";
import { getTaskStatus } from "@/services/api";
import { TaskStatusResponse } from "@/services/types/api-task";
import { useAtom } from "jotai";
import { jwtAtom } from "@/atoms/atoms";

export type TaskType = "daily_signin" | "seven_day_signin" | "follow_twitter";

export interface UseTaskStatusResult {
  status?: TaskStatusResponse["status"];
  isLoading: boolean;
  isError: boolean;
  error: Error | null;
  refetch: () => void;
}

export function useTaskStatus(taskType: TaskType): UseTaskStatusResult {
  const [jwt] = useAtom(jwtAtom);
  const query = useQuery<TaskStatusResponse, Error>({
    queryKey: ["taskStatus", taskType, jwt],
    queryFn: () => getTaskStatus(taskType),
    enabled: Boolean(taskType) && Boolean(jwt),
    staleTime: 60_000,
  });

  return {
    status: query.data?.status,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error ?? null,
    refetch: query.refetch,
  };
}
