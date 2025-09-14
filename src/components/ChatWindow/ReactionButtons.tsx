import { useState } from "react";
import Image from "next/image";
import { useThumbMessage } from "@/hooks/useThumbMessage";

export default function ReactionButtons({
  dislike,
  like,
  messageId,
  userId,
  roomId,
  messageUserId,
}: {
  dislike?: number;
  like?: number;
  messageId?: number;
  userId?: number;
  roomId?: number;
  messageUserId?: number;
  id?: number;
}) {
  const { mutate: sendThumb } = useThumbMessage();

  // 本地计数
  const [localLike, setLocalLike] = useState(like ?? 0);
  const [localDislike, setLocalDislike] = useState(dislike ?? 0);
  // 记录当前已选择哪一个，用户只能点击一次
  const [selected, setSelected] = useState<"like" | "dislike" | null>(null);

  const handleLike = () => {
    if (selected) return;
    setSelected("like");
    setLocalLike((prev) => prev + 1);

    if (
      messageId !== undefined &&
      userId !== undefined &&
      roomId !== undefined &&
      messageUserId !== undefined
    ) {
      sendThumb({
        message_id: messageId,
        user_id: userId,
        room_id: roomId,
        is_like: 1,
        message_user_id: messageUserId,
      });
    }
  };

  const handleDislike = () => {
    if (selected) return;
    setSelected("dislike");
    setLocalDislike((prev) => prev + 1);

    if (
      messageId !== undefined &&
      userId !== undefined &&
      roomId !== undefined &&
      messageUserId !== undefined
    ) {
      sendThumb({
        message_id: messageId,
        user_id: userId,
        room_id: roomId,
        is_like: 0,
        message_user_id: messageUserId,
      });
    }
  };

  return (
    <div className="flex space-x-2 mt-2">
      {/* 点赞 */}
      <div className="flex flex-col items-center">
        <button
          onClick={handleLike}
          disabled={!!selected}
          className="bg-white rounded-full flex items-center justify-center"
        >
          <Image
            src="/react-button/good.png"
            alt="Good"
            width={28}
            height={28}
            className="w-7 h-7 object-contain"
          />
        </button>
        {localLike > 0 && <div className="text-xs">{localLike}</div>}
      </div>

      {/* 点踩 */}
      <div className="flex flex-col items-center">
        <button
          onClick={handleDislike}
          disabled={!!selected}
          className="bg-white rounded-full flex items-center justify-center"
        >
          <Image
            src="/react-button/bad.png"
            alt="Bad"
            width={28}
            height={28}
            className="w-7 h-7 object-contain"
          />
        </button>
        {localDislike > 0 && <div className="text-xs">{localDislike}</div>}
      </div>
    </div>
  );
}
