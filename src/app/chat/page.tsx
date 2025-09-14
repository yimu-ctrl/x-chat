"use client";

import Sidebar from "@/components/Sidebar/Sidebar";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";

export default function ChatPage() {
  return (
    <div className="bg-black w-full h-full">
      <MaxWidthWrapper className="h-full">
        <div className="flex h-full w-full border-r border-t">
          <div className="w-64">
            <Sidebar />
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
