"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import { useMutation } from "@tanstack/react-query";
import { signInWithTwitter } from "@/services/api";
import { useAtom } from "jotai";
import { jwtAtom, userAtom } from "@/atoms/atoms";
import { useXConnect } from "@/hooks/useXconnect";
import { useAppKitAccount } from "@reown/appkit/react";
import { useWalletSignIn } from "@/components/SignInWithWallet";
import { useDisconnect } from "wagmi";
import Image from "next/image";
import { useDailySignIn } from "@/hooks/useDailySignIn";
import { useJwtExpirationCheck } from "@/hooks/useJwtExpirationCheck";

// Custom XIcon component
const XIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    width={props.width}
    height={props.height}
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M4.25 3H8.1l3.73 5.59L15.1 3h4.65l-6.37 8.85L20.2 21h-3.86l-4.17-6.26L7.66 21H3l6.68-9.27L4.25 3z" />
  </svg>
);

export default function Home() {
  useJwtExpirationCheck();
  const { address } = useAppKitAccount();
  const { connect, isLoading } = useXConnect();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tempToken = searchParams.get("temp_token");
  const calledRef = useRef(false);

  const { disconnect } = useDisconnect();

  const { mutate: dailySignIn } = useDailySignIn();

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      localStorage.getItem("shouldDisconnectWallet")
    ) {
      disconnect();
      localStorage.removeItem("shouldDisconnectWallet");
    }
  }, [disconnect]);

  const [, setJwt] = useAtom(jwtAtom);
  const [User, setUser] = useAtom(userAtom);
  const isXConnected = Boolean(User?.twitter_username);
  const iswalletConnected = Boolean(User?.wallet_address);

  const {
    signIn,
    isLoading: isWalletSigningIn,
    isWalletConnected,
  } = useWalletSignIn();

  const { mutate } = useMutation({
    mutationFn: (token: string) => signInWithTwitter({ temp_token: token }),
    onSuccess: (data) => {
      localStorage.setItem("jwt", data.token);
      setJwt(data.token);
      setUser(data.user_info);
      window.history.replaceState(null, "", window.location.pathname);
      console.log("登录成功", data);
      dailySignIn();
      router.replace("/");
    },
    onError: (err) => {
      console.error("登录失败", err);
      router.replace(`/login?error=${encodeURIComponent(err.message)}`);
    },
  });

  useEffect(() => {
    if (tempToken && !calledRef.current) {
      calledRef.current = true;
      mutate(tempToken);
    }
  }, [tempToken, mutate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[url('/mainpage/bg.png')] bg-cover bg-center text-center px-4">
      <div className="w-80 h-80 relative mb-6">
        <Image
          src="/mainpage/logo.png"
          alt="xchat logo"
          fill
          className="object-contain"
        />
      </div>
      <div className="space-y-4 w-full max-w-xs">
        <button
          className="w-[320px] h-[80px] bg-[url('/mainpage/xbutton.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg"
          onClick={() => connect(address)}
          disabled={isXConnected}
        >
          {isXConnected ? (
            <span className="flex items-center justify-center gap-2">
              ✓ CONNECTED TO <XIcon width={20} height={20} />
            </span>
          ) : (
            <span className="flex items-center justify-center gap-2">
              Login by <XIcon width={20} height={20} />
            </span>
          )}
        </button>

        <button
          className="w-[320px] h-[80px] bg-[url('/mainpage/walletbutton.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg"
          onClick={signIn}
          disabled={isWalletConnected || isWalletSigningIn}
        >
          {isWalletSigningIn
            ? "Loading..."
            : isWalletConnected
            ? "✓ Wallet Connected"
            : "Login by Metamask"}
        </button>
      </div>
    </div>
  );
}
