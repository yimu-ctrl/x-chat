import { TokenHolder } from "@/services/types/api-chat";
import Image from "next/image";

export default function TokenHoldingsList({
  tokenholder,
  tokenname,
}: {
  tokenholder: TokenHolder[];
  tokenname: string;
}) {
  return (
    <div>
      <div className="grid grid-cols-2 gap-20">
        {tokenholder.slice(0, 3).map((item, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <div className="flex space-x-5 items-center">
                <p className="font-bold">{index + 1}</p>
                <Image
                  src={item.avatar_url}
                  alt={`${item.username}-avatar`}
                  width={50}
                  height={50}
                  className="rounded-lg"
                />
                <p className="text-white font-bold text-3xl">{item.username}</p>
              </div>
              <div className="flex gap-x-3">
                <p className="text-green-400 font-bold text-3xl">
                  {item.amount}
                </p>
                <span className="text-white font-bold text-3xl">
                  {tokenname}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
