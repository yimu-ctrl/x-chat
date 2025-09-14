import { useMutation } from "@tanstack/react-query";
import { getTwitterAuthorizeUrl } from "@/services/api";

export function useXConnect(): {
  connect: (walletAddress?: string) => void;
  isLoading: boolean;
  error: Error | null;
} {
  const mutation = useMutation<string, Error, string | undefined, unknown>({
    mutationFn: async (walletAddress?: string): Promise<string> => {
      const resp = await getTwitterAuthorizeUrl(walletAddress);
      if (resp.code !== 200) {
        throw new Error(resp.message);
      }
      return resp.url;
    },
    onSuccess: (url: string): void => {
      window.location.href = url;
    },
  });

  const connect = (walletAddress?: string): void => {
    mutation.mutate(walletAddress);
  };

  return {
    connect,
    isLoading: mutation.isPending,
    error: mutation.error,
  };
}
