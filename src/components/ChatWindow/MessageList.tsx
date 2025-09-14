import { ChatMessage } from "@/services/types/api-chat";
import MessageItem from "./MessageItem";
import React, { useEffect, useRef } from "react";

interface MessageListProps {
  messages: (ChatMessage & {
    avatar: string;
    name: string;
    isOwnMessage: boolean;
  })[];
}

export default function MessageList({ messages }: MessageListProps) {
  const endRef = useRef<HTMLDivElement>(null);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div
      ref={containerRef}
      className="flex-1 h-full overflow-y-auto p-4 space-y-6 flex flex-col"
    >
      {messages.map((msg) => (
        <MessageItem
          key={msg.id}
          content={msg.content}
          user_id={msg.user_id}
          room_id={msg.room_id}
          send_time={msg.send_time}
          id={msg.id}
          seq={msg.seq}
          status={msg.status}
          avatar={msg.avatar}
          name={msg.name}
          isOwnMessage={msg.isOwnMessage}
          like_count={msg.dislike_count}
          dislike_count={msg.like_count}
        />
      ))}
      <div ref={endRef} />
    </div>
  );
}
