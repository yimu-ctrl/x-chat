import Image from "next/image";
import React from "react";

interface ChatListItemProps {
  id: number;
  name: string;
  avatar: string;
  selected: boolean;
  onClick: (id: number) => void;
  unread_count?: number;
}

export default function ChatListItem({
  id,
  name,
  avatar,
  selected,
  onClick,
  unread_count,
}: ChatListItemProps) {
  return (
    <li
      onClick={() => onClick(id)}
      className={`relative h-24 flex items-center p-2 cursor-pointer transition-colors duration-300 ease-in-out border-b border-gray-700 ${
        selected ? "bg-green-600" : "bg-gray-700"
      }`}
    >
      {/* Avatar + Unread Badge */}
      <div className="relative mr-4">
        <Image
          src={avatar}
          alt="avatar"
          width={60}
          height={60}
          className="rounded-sm"
        />
      </div>

      {/* Name + Last Message */}
      <div className="flex-1">
        <div
          className={`font-bold truncate ${
            selected ? "text-black" : "text-white"
          }`}
        >
          {name}
        </div>
        <div
          className={`text-xs max-w-xs overflow-hidden text-ellipsis whitespace-nowrap ${
            selected ? "text-black" : "text-gray-300"
          }`}
        >
          {"Last message goes here..." /* Placeholder for last message */}
        </div>
      </div>
      {typeof unread_count === "number" && unread_count > 0 && (
        <div className="absolute bottom-2 right-2 bg-white text-gray-800 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {unread_count}
        </div>
      )}
    </li>
  );
}
