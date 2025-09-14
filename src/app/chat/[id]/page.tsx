"use client";

import Sidebar from "@/components/Sidebar/Sidebar";
import MessageList from "@/components/ChatWindow/MessageList";
import ChatInput from "@/components/ChatWindow/ChatInput";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { useChatroomInfo } from "@/hooks/useChatroomInfo";
import { useChatroomMembers } from "@/hooks/useChatroomMembers";
import { useSendChatroomMessage } from "@/hooks/useSendChatroomMessage";
import { useChatMessage } from "@/hooks/useChatMessage";
import type { ChatroomMember } from "@/services/types/api-chat";
import { useAtom } from "jotai";
import { userAtom } from "@/atoms/atoms";
import { useEffect, useRef } from "react";

export default function ChatPage({ params }: { params: { id: string } }) {
  const [userInfo] = useAtom(userAtom);
  // const { data: chatroomInfo } = useChatroomInfo(Number(params.id));
  const { data: chatroomMembers } = useChatroomMembers(Number(params.id));
  const {
    data: chatMessage,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useChatMessage(params.id);

  const memberMap = new Map<number, ChatroomMember>(
    (chatroomMembers?.members || []).map(
      (member) => [member.user_id, member] as [number, ChatroomMember]
    )
  );

  // Flatten all pages of messages when using useInfiniteQuery
  const rawMessages =
    chatMessage?.pages
      .slice()
      .reverse()
      .flatMap((page) => page.data.messages) || [];

  const enrichedMessages = rawMessages.map((msg) => {
    const member = memberMap.get(msg.user_id);
    return {
      ...msg,
      avatar: member?.avatar_url || "",
      name: member?.nickname || `User ${msg.user_id}`,
      isOwnMessage: msg.user_id === userInfo?.id,
    };
  });

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const containerEl = containerRef.current;
    if (!containerEl) return;
    // Always scroll to bottom when messages change
    containerEl.scrollTop = containerEl.scrollHeight;
  }, [chatMessage]);

  useEffect(() => {
    const wrapperEl = containerRef.current;
    if (!wrapperEl) return;
    // The actual scrollable element is the MessageList container inside
    const scrollEl = wrapperEl.querySelector(".overflow-y-auto") as HTMLElement;
    if (!scrollEl) return;
    const handleScroll = () => {
      if (scrollEl.scrollTop === 0) {
        if (hasNextPage && !isFetchingNextPage) {
          console.log("到达顶部，加载更多消息");
          fetchNextPage();
        } else if (!hasNextPage) {
          console.log("已加载到最前一页，没有更多消息");
        }
      }
    };
    scrollEl.addEventListener("scroll", handleScroll);
    return () => {
      scrollEl.removeEventListener("scroll", handleScroll);
    };
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  return (
    <div className="bg-black w-full h-full">
      <MaxWidthWrapper className="h-full">
        <div className="flex h-full w-full border-r">
          <div className="w-64">
            <Sidebar />
          </div>
          <div className="flex flex-col flex-1">
            <div ref={containerRef} className="flex-1 min-h-0 overflow-y-auto">
              <MessageList messages={enrichedMessages} />
            </div>
            <div className="w-full">
              <ChatInput roomId={Number(params.id)} />
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
