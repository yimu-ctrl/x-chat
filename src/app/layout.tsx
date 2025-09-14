import type { Metadata } from "next";

import { headers } from "next/headers"; // added
import "./globals.css";
import ContextProvider from "@/context";
import Navbar from "@/components/Navbar";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: "AppKit in Next.js + wagmi",
  description: "AppKit example dApp",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const headersData = await headers();
  const cookies = headersData.get("cookie");

  return (
    <html lang="en">
      <body className="h-screen flex flex-col text-white">
        <ContextProvider cookies={cookies}>
          <div className="flex flex-col h-full">
            <Navbar />
            <div className="flex-1 overflow-hidden"> {children}</div>
          </div>
          <Toaster />
        </ContextProvider>
      </body>
    </html>
  );
}
