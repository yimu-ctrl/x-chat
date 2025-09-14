"use client";
import Image from "next/image";
import { useDailySignIn } from "@/hooks/useDailySignIn";
import TaskCard from "@/components/TaskCard";
import { useTaskStatus } from "@/hooks/useTaskStatus";
import { useClaimTask } from "@/hooks/useClaimTask";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { useAtom } from "jotai";
import { userAtom } from "@/atoms/atoms";
import InviteCard from "@/components/InviteCard";
import Inputinvitecode from "@/components/Inputinvitecode";
import { useTwitterFollow } from "@/hooks/useTwitterFollow";
import TaskCard7Day from "@/components/TaskCard7Day";

export default function TaskPage() {
  const { status: signInStatus } = useDailySignIn();
  const { mutate: follow } = useTwitterFollow();
  const { status: dailyStatus, refetch: dailyrefetch } =
    useTaskStatus("daily_signin");
  const { status: sevenDayStatus, refetch: sevendayrefetch } =
    useTaskStatus("seven_day_signin");
  const { status: followStatus, refetch: followrefetch } =
    useTaskStatus("follow_twitter");
  const { mutate: claimTask, status: claimStatus } = useClaimTask();
  const [userInfo] = useAtom(userAtom);

  return (
    <div className="w-full h-full bg-black">
      <MaxWidthWrapper>
        <div className="flex flex-col flex-grow pt-20">
          {userInfo && (
            <div className="flex items-center justify-between space-x-10">
              <div className="flex items-center justify-start space-x-14 px-10 bg-gray-700 w-1/2 h-20 rounded-3xl text-white">
                <Image
                  src={"/task-icons/coin.png"}
                  alt=""
                  width={60}
                  height={30}
                />
                <div className="flex space-x-3">
                  <p className="text-green-400 text-4xl font-bold">
                    {userInfo?.xpoint}
                  </p>
                  <span className="text-4xl font-bold text-white">Xpoint</span>
                </div>
              </div>
              <div className="flex items-center justify-start space-x-14 px-10 bg-gray-700 w-1/2 h-20 rounded-3xl text-white">
                <Image
                  src={"/task-icons/logo.png"}
                  alt=""
                  width={60}
                  height={30}
                />
                <div className="flex space-x-3">
                  <p className="text-green-400 text-4xl font-bold">328.00</p>
                  <span className="text-4xl font-bold text-white">Xcoin</span>
                </div>
              </div>
            </div>
          )}
          <div className="flex items-center justify-start mt-10">
            <button className="w-[200px] h-[64px] bg-[url('/room-icons/button.png')] bg-no-repeat bg-contain bg-center text-black font-bold text-lg">
              Daily Task
            </button>
          </div>
          <div className="flex items-center justify-center mt-10">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 gap-x-10">
              <TaskCard
                title="Daily Login"
                subtitle="Welcome to XChat!"
                icon="/task-icons/coin.png"
                coin="+1"
                buttonLabel="Claim"
                status={dailyStatus}
                loading={
                  signInStatus === "pending" || claimStatus === "pending"
                }
                claim={() => {
                  claimTask({ task_type: "daily_signin" });
                }}
                refetch={dailyrefetch}
              />
              <TaskCard7Day
                title="Consecutive Login"
                subtitle="Log in for 7 consecutive days."
                icon="/task-icons/gift.png"
                buttonLabel="Claim"
                status={sevenDayStatus}
                claim={() => {
                  claimTask({ task_type: "seven_day_signin" });
                }}
                refetch={sevendayrefetch}
              />
              <TaskCard
                title="Follow XChat"
                subtitle="Follow us on X!"
                icon="/task-icons/coin.png"
                coin="+50"
                buttonLabel="Follow"
                status={followStatus}
                signIn={() => {
                  follow();
                }}
                claim={() => {
                  claimTask({ task_type: "follow_twitter" });
                }}
                refetch={followrefetch}
              />
              <InviteCard
                title="Invite Friends"
                subtitle="Invite your friends to XChat!"
                icon="/task-icons/coin.png"
                coin="+50"
                buttonLabel="Show Code"
                inviteCode={userInfo?.invite_code || ""}
              />
            </div>
          </div>
          <div className="flex items-center justify-end absolute bottom-0 right-0 m-4">
            <Inputinvitecode />
          </div>
        </div>
      </MaxWidthWrapper>
    </div>
  );
}
