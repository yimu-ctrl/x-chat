import { Paperclip } from "lucide-react";
import { useState } from "react";
import CommunityInviteCard from "../CoumunityInviteCard";
import { useSendChatroomMessage } from "@/hooks/useSendChatroomMessage";

interface ChatInputProps {
  roomId: number;
}

export default function ChatInput({ roomId }: ChatInputProps) {
  const [input, setInput] = useState("");
  const { mutate: sendMessage } = useSendChatroomMessage(roomId);

  const handleSend = () => {
    if (input.trim() !== "") {
      console.log("发送消息：", input);
      sendMessage({
        content: input,
        send_time: Math.floor(Date.now() / 1000),
      });
      setInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSend();
    }
  };

  return (
    <div className="p-4 border-t border-gray-700 flex flex-col space-y-4 bg-gray-800">
      <div className="flex w-full items-center justify-end">
        <CommunityInviteCard />
      </div>
      <div className="relative w-full">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Write a message..."
          className="w-full pr-10 p-3 rounded-lg bg-white text-black focus:outline-none"
        />
        <button className="absolute right-3 top-1/2 -translate-y-1/2 text-black">
          <Paperclip size={20} />
        </button>
      </div>
    </div>
  );
}
