"use client";
import { getUsersInfo } from "@/services/api";
import { getUserResponse } from "@/services/types/api-user";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";

export interface User {
  id: number;
  nickname: string;
  avatar_url: string;
  twitter_username: string;
  [key: string]: any;
}

interface UserCardProps {
  user: User;
}

export function UserCard({ user }: UserCardProps) {
  const router = useRouter();
  const { data, isLoading, error, refetch } = useQuery({
    queryFn: () => getUsersInfo({ key: user.nickname }),
    queryKey: ["user", user.nickname],
    enabled: false,
  });

  return (
    <div
      className="relative bg-slate-800 rounded-xl pt-12 pb-6 px-4"
      onClick={() => {
        refetch();
        router.push(`/users/${user.nickname}`);
      }}
    >
      <div className="absolute -top-8 left-4">
        <Image
          src={user.avatar_url}
          width={64}
          height={64}
          className="rounded-lg border-2 border-lime-400"
          alt={user.nickname}
        />
      </div>
      <h3 className="text-white text-lg font-medium mt-4">{user.nickname}</h3>
      <p className="text-gray-400 mt-2">@{user.twitter_username}</p>
    </div>
  );
}

interface UserGridProps {
  users: User[];
}

export default function UserGrid({ users }: UserGridProps) {
  return (
    <div className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {users.map((u) => (
          <UserCard key={u.id} user={u} />
        ))}
      </div>
    </div>
  );
}
