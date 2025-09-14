interface MessageBubbleProps {
  text: string;
  isOwnMessage?: boolean;
}

export default function MessageBubble({
  text,
  isOwnMessage,
}: MessageBubbleProps) {
  return (
    <div
      className={`flex p-2 rounded-lg mt-2 max-w-md ${
        isOwnMessage ? "bg-lime-300" : "bg-gray-300"
      }`}
    >
      <p className="text-black items-center">{text}</p>
    </div>
  );
}
