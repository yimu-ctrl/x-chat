export interface UpdateUserRequest {
  nickname?: string;
  sex?: number;
  avatar_url?: string;
  extra?: string;
  description?: string;
  email?: string;
  birthday?: string;
}

export interface UpdateUserResponse {
  code: number;
  message: string;
  data?: {
    [key: string]: any;
  };
}

export interface SearchUsersRequest {
  key?: string;
}

export interface SearchUsersResponse {
  code: number;
  users: Array<{
    id: number;
    nickname: string;
    avatar_url: string;
    twitter_username: string;
  }>;
}

export interface SearchTwitterUsersRequest {
  twitter_username?: string;
  page_size?: number;
  page_num?: number;
}

export interface TwitterUser {
  id: number;
  nickname: string;
  twitter_username?: string;
  avatar_url?: string;
}

export interface SearchTwitterUsersResponse {
  code: number;
  message: string;
  data: {
    list: TwitterUser[];
    total: number;
    page_num: number;
    page_size: number;
  };
}

export interface getUserrequest {
  key?: string;
}

/** 单个用户信息类型 */
export interface UserInfo {
  id: number;
  phone_number: string;
  nickname: string;
  sex: number;
  avatar_url: string;
  extra: string;
  twitter_id: string;
  twitter_username: string;
  create_time: string;
  update_time: string;
  xpoint: number;
  follow_reward: number;
  inviter_code: string;
  invite_code: string;
  wallet_address: string;
}

export interface getUserResponse {
  code: number;
  users: UserInfo[];
}

export interface UploadAvatarRequest {
  file: File;
}

export interface UploadAvatarResponse {
  code: number;
  message: string;
  data: {
    icon_url: string;
  };
}
