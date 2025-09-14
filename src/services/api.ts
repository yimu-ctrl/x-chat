import { HttpClient } from "./request";
import {
  TwitterAuthorizeUrlResponse,
  TwitterSignInRequest,
  TwitterSignInResponse,
} from "./types/api-twitter";
import { BASE_URL } from "./config";
import {
  ClaimTaskRequest,
  ClaimTaskResponse,
  DailySignInResponse,
  InviteCodeRequest,
  InviteCodeResponse,
  TaskStatusResponse,
  TwitterFollowResponse,
} from "./types/api-task";
import {
  getUserrequest,
  getUserResponse,
  SearchTwitterUsersRequest,
  SearchTwitterUsersResponse,
  SearchUsersRequest,
  SearchUsersResponse,
  UpdateUserRequest,
  UpdateUserResponse,
  UploadAvatarRequest,
  UploadAvatarResponse,
} from "./types/api-user";
import { WalletSignInRequest, WalletSignInResponse } from "./types/api-auth";
import {
  BuyandSellTokenRequest,
  BuyTokenResponse,
  CreateTokenRequest,
  CreateTokenResponse,
  GetTokenByUserIdRequest,
  GetTokenByUserIdResponse,
  GetTokenResponse,
  SellTokenResponse,
  UploadIconRequest,
  UploadIconResponse,
} from "./types/api-token";
import {
  BaseResponse,
  CheckPermissionResponse,
  CreateChatroomRequest,
  CreateChatroomResponse,
  GetChatroomHistoryRequest,
  GetChatroomHistoryResponse,
  GetChatroomInfoResponse,
  GetChatroomMembersResponse,
  GetChatroomsRequest,
  GetChatroomsResponse,
  GetUserChatroomsResponse,
  SendChatroomMessageRequest,
  SendChatroomMessageResponse,
  ThumbRequest,
  ThumbResponse,
  UploadChatroomIconRequest,
  UploadChatroomIconResponse,
} from "./types/api-chat";

if (!BASE_URL) throw new Error("App baseURL not defined");

export const http = new HttpClient("");

export const getTwitterAuthorizeUrl = (wallet_address?: string) =>
  http.get<TwitterAuthorizeUrlResponse>(
    `/api/v1/twitter/authorize-url${
      wallet_address
        ? `?wallet_address=${encodeURIComponent(wallet_address)}`
        : ""
    }`
  );

export const signInWithTwitter = (request: TwitterSignInRequest) =>
  http.post<TwitterSignInResponse>("/api/v1/twitter/sign-in", request);

export const dailySignIn = () =>
  http.post<DailySignInResponse>("/api/v1/daily-sign-in");

export const getTaskStatus = (
  taskType?: "daily_signin" | "seven_day_signin" | "follow_twitter"
): Promise<TaskStatusResponse> => {
  const query = taskType ? `?task_type=${taskType}` : "";
  return http.get<TaskStatusResponse>(`/api/v1/task/status${query}`);
};

export const claimTask = (
  params: ClaimTaskRequest
): Promise<ClaimTaskResponse> =>
  http.post<ClaimTaskResponse>("/api/v1/task/claim", params);

export const inviteCode = (
  params: InviteCodeRequest
): Promise<InviteCodeResponse> =>
  http.post<InviteCodeResponse>("/api/v1/invite-code", params);

export const followTwitter = (): Promise<TwitterFollowResponse> =>
  http.post<TwitterFollowResponse>("/api/v1/twitter/follow");

export const updateUser = (
  params: UpdateUserRequest
): Promise<UpdateUserResponse> =>
  http.put<UpdateUserResponse>("/api/v1/users", params);

export const searchUsers = (
  params: SearchUsersRequest
): Promise<SearchUsersResponse> => {
  const query = params.key ? `?key=${encodeURIComponent(params.key)}` : "";
  return http.get<SearchUsersResponse>(`/api/v1/users/search${query}`);
};

export const searchTwitterUsers = (
  params: SearchTwitterUsersRequest
): Promise<SearchTwitterUsersResponse> => {
  const queryParts = [];
  if (params.twitter_username) {
    queryParts.push(
      `twitter_username=${encodeURIComponent(params.twitter_username)}`
    );
  }
  if (typeof params.page_size === "number") {
    queryParts.push(`page_size=${params.page_size}`);
  }
  if (typeof params.page_num === "number") {
    queryParts.push(`page_num=${params.page_num}`);
  }
  const query = queryParts.length ? `?${queryParts.join("&")}` : "";
  return http.get<SearchTwitterUsersResponse>(
    `/api/v1/twitter/users/search${query}`
  );
};

export const getUsersInfo = (
  params: getUserrequest
): Promise<getUserResponse> => {
  const query = params.key ? `?key=${encodeURIComponent(params.key)}` : "";
  return http.get<getUserResponse>(`/api/v1/users/search${query}`);
};

export const walletSignIn = (
  params: WalletSignInRequest
): Promise<WalletSignInResponse> =>
  http.post<WalletSignInResponse>("/api/v1/wallet/sign-in", params);

export const createToken = (
  params: CreateTokenRequest
): Promise<CreateTokenResponse> =>
  http.post<CreateTokenResponse>("/api/v1/tokens/create-token", params);

export const uploadIcon = (file: File): Promise<UploadIconResponse> => {
  const form = new FormData();
  form.append("file", file);
  return http.post<UploadIconResponse>("/api/v1/tokens/upload-icon", form);
};

export const uploadAvatar = (
  params: UploadAvatarRequest
): Promise<UploadAvatarResponse> => {
  const form = new FormData();
  form.append("file", params.file);
  return http.post<UploadAvatarResponse>("/api/v1/users/upload-avatar", form);
};

export const getToken = (tokenAddress: string): Promise<GetTokenResponse> =>
  http.get<GetTokenResponse>(`/api/v1/tokens/${tokenAddress}`);

export const getTokenByUserId = (
  params: GetTokenByUserIdRequest
): Promise<GetTokenByUserIdResponse> => {
  const query = params.user_id
    ? `?user_id=${encodeURIComponent(params.user_id)}`
    : "";
  return http.get<GetTokenByUserIdResponse>(
    `/api/v1/tokens/getTokenByUserId${query}`
  );
};

export const createChatroom = (
  params: CreateChatroomRequest
): Promise<CreateChatroomResponse> =>
  http.post<CreateChatroomResponse>("/api/v1/chatrooms", params);

export const getChatrooms = (): Promise<GetChatroomsResponse> =>
  http.get("/api/v1/chatrooms");

export const getChatroomInfo = (
  roomId: number
): Promise<GetChatroomInfoResponse> =>
  http.get<GetChatroomInfoResponse>(`/api/v1/chatrooms/${roomId}`);

export const joinChatroom = (roomId: number): Promise<BaseResponse> =>
  http.post(`/api/v1/chatrooms/${roomId}/join`);

export const leaveChatroom = (roomId: number): Promise<BaseResponse> =>
  http.post(`/api/v1/chatrooms/${roomId}/leave`);

export const getChatroomMembers = (
  roomId: number
): Promise<GetChatroomMembersResponse> => {
  return http.get<GetChatroomMembersResponse>(
    `/api/v1/chatrooms/${roomId}/members`
  );
};

export const getUserChatrooms = (): Promise<GetUserChatroomsResponse> =>
  http.get("/api/v1/chatrooms/user");

export const sendChatroomMessage = (
  roomId: number,
  params: SendChatroomMessageRequest
): Promise<SendChatroomMessageResponse> =>
  http.post<SendChatroomMessageResponse>(
    `/api/v1/chatrooms/${roomId}/message`,
    params
  );

export const getChatroomHistory = (
  params: GetChatroomHistoryRequest
): Promise<GetChatroomHistoryResponse> => {
  return http.post<GetChatroomHistoryResponse>(
    "/api/v1/chatrooms/history",
    params
  );
};

export const getTokenHolders = (tokenAddress?: string) =>
  http.get("/api/v1/tokens/getTokenHolders", {
    params: { token_address: tokenAddress },
    headers: {},
  });

export const uploadChatroomIcon = (
  params: UploadChatroomIconRequest
): Promise<UploadChatroomIconResponse> => {
  const form = new FormData();
  form.append("file", params.file);
  return http.post<UploadChatroomIconResponse>(
    "/api/v1/chatrooms/upload-icon",
    form
  );
};

export const buyToken = (
  params: BuyandSellTokenRequest
): Promise<BuyTokenResponse> =>
  http.post<BuyTokenResponse>("/api/v1/tokens/buy", params);

// 卖出Token
export const sellToken = (
  params: BuyandSellTokenRequest
): Promise<SellTokenResponse> =>
  http.post<SellTokenResponse>("/api/v1/tokens/sell", params);

export const thumbMessage = (params: ThumbRequest): Promise<ThumbResponse> => {
  return http.post<ThumbResponse>("/api/v1/chatrooms/thumb", params);
};

export const checkChatroomPermission = (roomId: number) => {
  return http.get<CheckPermissionResponse>(
    `/api/v1/chatrooms/${roomId}/checkPermissions`
  );
};
