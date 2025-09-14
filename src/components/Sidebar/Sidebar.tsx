"use client";
import React from "react";
import ChatListItem from "./ChatListItem";
import useGetUserChatrooms from "@/hooks/useGetUserChatrooms";
import { useRouter } from "next/navigation";
import { useAtom } from "jotai";
import { selectedRoomIdAtom } from "@/atoms/atoms";

export default function Sidebar() {
  const { data: rooms } = useGetUserChatrooms();
  const router = useRouter();

  // Track currently selected chat room ID via atom
  const [selectedId, setSelectedId] = useAtom(selectedRoomIdAtom);

  return (
    <div className="h-full max-w-xs bg-gray-800 border-r border-l border-gray-200 flex flex-col">
      <div className="flex-1 overflow-y-auto">
        <ul className="divide-y divide-gray-700">
          {rooms?.map((room) => (
            <ChatListItem
              key={room.room_id}
              id={room.room_id}
              name={room.name}
              avatar={room.avatar_url}
              selected={selectedId === room.room_id}
              unread_count={room?.unread_count}
              onClick={(id) => {
                setSelectedId(id);
                router.push(`/chat/${id}`);
              }}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}
