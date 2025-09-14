export interface WalletSignInRequest {
  wallet_address: string;
  signature: string;
  message: string;
}

export interface WalletSignInUserInfo {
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

export interface WalletSignInResponse {
  code: number;
  is_new: boolean;
  message: string;
  token: string;
  user_id: number;
  user_info: WalletSignInUserInfo;
}
