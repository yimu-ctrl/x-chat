export interface TwitterAuthorizeUrlResponse {
  code: number;
  message: string;
  url: string;
}

export interface TwitterSignInRequest {
  temp_token: string;
}

export interface TwitterSignInResponse {
  code: number;
  err_message: string;
  is_new: boolean;
  message: string;
  token: string;
  user_id: number;
  user_info: {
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
  };
}
