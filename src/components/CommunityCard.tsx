import { useChatrooms } from "@/hooks/useChatrooms";
import { Chatroom } from "@/services/types/api-chat";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { checkChatroomPermission } from "@/services/api"; // Assuming this import is needed

export default function CommunityCard() {
  const { data: communityData = [], isLoading, error } = useChatrooms();
  const router = useRouter();
  console.log(communityData);

  if (isLoading) return <div className="p-4 text-white">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">error</div>;

  return (
    <div className="p-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-14">
        {communityData.map((community) => (
          <div
            key={community.room_id}
            className="relative bg-slate-800 rounded-xl pt-12 pb-6 px-4"
            onClick={async () => {
              try {
                const res = await checkChatroomPermission(community.room_id);
                if (res.data.permissions === true) {
                  router.push(`/users/${community.creator_name}`);

                  // router.push(`/chat/${community.room_id}`);
                } else {
                  router.push(`/users/${community.creator_name}`);
                }
              } catch (err) {
                alert("权限检查失败，请稍后重试");
                console.error(err);
              }
            }}
          >
            <div className="absolute -top-8 left-4">
              <Image
                src={community.avatar_url}
                width={64}
                height={64}
                className="rounded-lg border-2 border-lime-400"
                alt=""
              />
            </div>
            <div className="absolute top-2 right-3 text-lime-400 text-xl font-semibold">
              Level: {community.level}
            </div>
            <div className="absolute -bottom-3 right-3 text-lime-400 text-l font-bold">
              {community.random_count} X
            </div>
            <div className="flex flex-col items-center justify-center">
              <h3 className="text-white text-lg font-medium mt-4">
                {community.name}
              </h3>
              <p className="text-gray-400 mt-2">
                {community.member_count} Participants
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
