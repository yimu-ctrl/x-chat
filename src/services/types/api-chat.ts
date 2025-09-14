// src/types/chatroom.ts
export interface CreateChatroomRequest {
  name: string;
  avatar_url?: string;
  introduction?: string;
  extra?: string;
  max_member_count: number;
}

export interface CreateChatroomResponse {
  code: number;
  message: string;
  data?: {
    id: number;
    name: string;
    avatar_url?: string;
    introduction?: string;
    extra?: string;
    max_member_count: number;
    created_at: string;
  };
}

export interface GetChatroomInfoResponse {
  code: number;
  data: {
    id: number;
    name: string;
    avatar_url: string;
    introduction: string;
    online_member_count: number;
    total_member_count: number;
    max_member_count: number;
    create_time: number;
    extra: string;
    [key: string]: any;
  };
}

export interface BaseResponse {
  code: number;
  message: string;
  [key: string]: any;
}

// src/types/chatroom.ts
export interface GetChatroomMembersResponse {
  code: number;
  message: string;
  data: {
    members: ChatroomMember[];
    total: number;
    page: number;
    page_size: number;
  };
}

export interface ChatroomMember {
  user_id: number;
  nickname: string;
  avatar_url: string;
  join_time: number;
  status: number;
}

export interface GetChatroomsRequest {
  page?: number;
  page_size?: number;
}

export interface Chatroom {
  room_id: number;
  username: string;
  name: string;
  creator_name: string;
  avatar_url: string;
  introduction: string;
  member_count: number;
  max_member_count: number;
  create_time: number;
  extra?: string;
  creator_id: number;
  level: number;
  random_count: number;
  update_time: number;
  unread_count?: number;
}
export interface GetUserChatroomsResponse {
  chat_rooms: Chatroom[];
  total: number;
}

export interface GetChatroomsResponse {
  rooms: Chatroom[];
  total: number;
}

export interface SendChatroomMessageRequest {
  content: string; // bytes 类型在前端一般作为 string 处理
  send_time: number;
}

export interface SendChatroomMessageResponse {
  code: number;
  message: string;
}
export interface ChatMessage {
  id: number;
  content: string;
  room_id: number;
  send_time: number;
  seq: number;
  status: number;
  user_id: number;
  dislike_count: number;
  like_count: number;
}

export interface GetChatroomHistoryRequest {
  roomId: number;
  pageNo: number;
  pageSize: number;
}

export interface GetChatroomHistoryResponse {
  code: number;
  data: {
    messages: GetChatroomHistoryMessage[];
    page_no: number;
    pages: number;
  };
}

export interface GetChatroomHistoryMessage {
  id: number;
  content: string;
  room_id: number;
  send_time: number;
  seq: number;
  status: number;
  user_id: number;
  dislike_count: number;
  like_count: number;
}

export interface TokenHolder {
  user_id: number;
  username: string;
  amount: number;
  avatar_url: string;
}

export interface GetTokenHoldersResponse {
  code: number;
  data: TokenHolder[];
  message: string;
  sumFollows: number;
}

export interface UploadChatroomIconRequest {
  file: File;
}

export interface UploadChatroomIconResponse {
  code: number;
  message: string;
  data: {
    icon_url: string;
  };
}

export interface ThumbRequest {
  message_id: number;
  user_id: number;
  room_id: number;
  is_like: 0 | 1;
  message_user_id: number;
}

export interface ThumbResponse {
  code: number;
  message: string;
  data?: any;
}

export interface CheckPermissionResponse {
  code: number;
  data: {
    permissions: boolean;
  };
}
