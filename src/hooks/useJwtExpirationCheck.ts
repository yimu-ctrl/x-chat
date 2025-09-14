import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAtom } from "jotai";
import { jwtAtom, userAtom } from "@/atoms/atoms";

// 工具函数：判断 JWT 是否过期
function isTokenExpired(token: string): boolean {
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.exp * 1000 < Date.now(); // 单位转换：秒 -> 毫秒
  } catch {
    return true; // 解析失败也认为过期
  }
}

export function useJwtExpirationCheck() {
  const router = useRouter();
  const [, setJwt] = useAtom(jwtAtom);
  const [, setUser] = useAtom(userAtom);

  useEffect(() => {
    const storedJwt = localStorage.getItem("jwt");
    if (storedJwt && isTokenExpired(storedJwt)) {
      localStorage.removeItem("jwt");
      setJwt("");
      setUser(null);
      localStorage.setItem("shouldDisconnectWallet", "1");
      router.replace("/");
    }
  }, []);
}
