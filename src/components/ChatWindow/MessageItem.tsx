import Image from "next/image";
import MessageBubble from "./MessageBubble";
import ReactionButtons from "./ReactionButtons";
import { ChatMessage } from "@/services/types/api-chat";

interface MessageItemProps extends ChatMessage {
  avatar: string;
  name: string;
  isOwnMessage?: boolean;
  dislike_count: number;
  like_count: number;
  room_id: number;
  user_id: number;
  id: number;
}

export default function MessageItem({
  avatar,
  name,
  content,
  isOwnMessage,
  dislike_count,
  like_count,
  room_id,
  user_id,
  id,
}: MessageItemProps) {
  return (
    <div className="flex items-start space-x-4">
      {/* 头像 */}
      <Image
        src={avatar}
        alt="avatar"
        className="rounded-sm object-cover"
        width={46}
        height={46}
      />
      {/* 右侧内容 */}
      <div className="flex flex-col">
        {/* 名字 */}
        <div className="text-white font-bold">{name}</div>

        {/* 消息气泡 */}
        <MessageBubble text={content} isOwnMessage={isOwnMessage} />

        {/* 反应按钮 */}
        <div className="flex justify-end">
          <ReactionButtons
            dislike={dislike_count}
            like={like_count}
            messageId={id}
            userId={user_id}
            roomId={room_id}
            messageUserId={user_id}
          />
        </div>
      </div>
    </div>
  );
}
