"use client";

import { useMutation } from "@tanstack/react-query";
import type {
  WalletSignInRequest,
  WalletSignInResponse,
} from "@/services/types/api-auth";
import { walletSignIn } from "@/services/api";
import { useAppKitAccount } from "@reown/appkit/react";
import { useSignMessage } from "wagmi";
import type { Address } from "viem";
import { useAtom } from "jotai";
import { userAtom } from "@/atoms/atoms";

export function useWalletSignIn() {
  const [User, setUser] = useAtom(userAtom);
  const { address, isConnected } = useAppKitAccount();
  const { signMessageAsync } = useSignMessage();

  const signInMutation = useMutation<
    WalletSignInResponse,
    Error,
    WalletSignInRequest
  >({
    mutationFn: walletSignIn,
    onSuccess: (data) => {
      console.log("✅ Wallet sign-in successful:", data.message);
      alert(`✅ Wallet sign-in successful!`);
      setUser(data.user_info);
      localStorage.setItem("jwt", data.token);
    },
    onError: (err) => {
      console.error("❌ Wallet sign-in failed:", err.message);
    },
  });

  const signIn = async () => {
    if (!isConnected || !address) {
      alert("Please connect your wallet first.");
      return;
    }
    const message = `Sign in to MyApp at ${new Date().toISOString()}`;
    try {
      const signature = await signMessageAsync({
        message,
        account: address as Address,
      });
      signInMutation.mutate({
        wallet_address: address,
        signature,
        message,
      });
      console.log("Signature:", signature);
    } catch (err: any) {
      console.error("Signature failed or was cancelled:", err.message);
    }
  };

  return {
    signIn,
    isLoading: signInMutation.isPending,
    isConnected,
    isWalletConnected: !!User,
  };
}
