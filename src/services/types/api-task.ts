/** 每日签到接口响应 */
export interface DailySignInResponse {
  code: number;
  message: string;
}

export interface TaskStatusResponse {
  code: number;
  message: string;
  status: 1 | 2 | 3 | 4;
}

export type TaskType = "daily_signin" | "seven_day_signin" | "follow_twitter";

export interface ClaimTaskRequest {
  task_type: TaskType;
}

export type ClaimTaskResponse = void;

export interface InviteCodeRequest {
  invite_code: string;
}

export interface InviteCodeResponse {}

export interface TwitterFollowResponse {
  code: number;
  message: string;
}
