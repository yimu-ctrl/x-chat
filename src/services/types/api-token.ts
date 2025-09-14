export interface TokenDTO {
  id: number;
  user_id: number;
  token_address: string;
  token_name: string;
  token_symbol: string;
  decimals: number;
  total_supply: string;
  creator_address: string;
  chain_id: number;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface CreateTokenResponse {
  code: number;
  message: string;
  token: TokenDTO;
}

export interface CreateTokenRequest {
  token_address: string;
  token_name: string;
  token_symbol: string;
  decimals: number;
  total_supply: string;
  chain_id: number;
  icon_url: string;
}

export interface UploadIconRequest {
  file: File;
}

export interface UploadIconResponse {
  code: number;
  data: {
    icon_url: string;
  };
  message: string;
}

export interface Token {
  id: number;
  user_id: number;
  token_address: string;
  token_name: string;
  token_symbol: string;
  decimals: number;
  total_supply: string;
  creator_address: string;
  chain_id: number;
  icon_url: string;
  status: number;
  created_at: string;
  updated_at: string;
}

export interface GetTokenResponse {
  code: number;
  message: string;
  token: Token;
}

export interface GetTokenByUserIdRequest {
  user_id?: string;
}

export interface GetTokenByUserIdResponse {
  code: number;
  message: string;
  tokens: Token[];
}

export interface BuyandSellTokenRequest {
  token_address: string;
  amount: number;
  Price: number;
  transaction_hash: string;
}

export interface BuyTokenResponse {
  code: number;
  message: string;
  data: {
    amount: number;
    new_balance: number;
    total_value: number;
    transaction_id: number;
  };
}

export interface SellTokenResponse {
  code: number;
  message: string;
  data?: any;
}
