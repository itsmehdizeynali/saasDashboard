import { useEffect, useRef } from "react";
import PanelMessageItem from "./messageItem";
import type { PanelChatsMessagesPropsType, PanelMessageType } from "../types";

export default function PanelChatMessages({
  messages,
  users,
}: PanelChatsMessagesPropsType) {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };


  useEffect(() => {
    scrollToBottom();
  }, [messages]);
  return (
    <div>
      {messages.map((message: PanelMessageType, index: number) => {
        const user = users.find((item) => item.id === message.senderId);
        if (user) {
          return <PanelMessageItem key={index} message={message} user={user} />;
        }
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}
