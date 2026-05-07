"use client";

import React, { useState } from "react";
import { Send, Smile, Paperclip, Phone, Video, Info } from "lucide-react";
import Image from "next/image";

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  message: string;
  time: string;
  isOwn?: boolean;
}

interface ChatWindowProps {
  chatName: string;
  chatAvatar: string;
  messages: ChatMessage[];
  onSendMessage?: (message: string) => void;
}

const ChatWindow: React.FC<ChatWindowProps> = ({
  chatName,
  chatAvatar,
  messages,
  onSendMessage,
}) => {
  const [messageInput, setMessageInput] = useState("");
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  React.useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (messageInput.trim()) {
      onSendMessage?.(messageInput);
      setMessageInput("");
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0F1115]">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-slate-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <Image
              src={chatAvatar}
              alt={chatName}
              width={40}
              height={40}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="text-[14px] font-sans font-semibold text-slate-800 dark:text-white">
              {chatName}
            </h3>
            <p className="text-[12px] font-sans font-semibold text-slate-400 dark:text-slate-500">
              Online
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button className="p-2 text-slate-400 hover:text-[#FF8A3D] hover:bg-[#FF8A3D]/8 rounded-lg transition-colors">
            <Phone size={18} />
          </button>
          <button className="p-2 text-slate-400 hover:text-[#FF8A3D] hover:bg-[#FF8A3D]/8 rounded-lg transition-colors">
            <Video size={18} />
          </button>
          <button className="p-2 text-slate-400 hover:text-[#FF8A3D] hover:bg-[#FF8A3D]/8 rounded-lg transition-colors">
            <Info size={18} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
        {messages.map((msg, index) => (
          <div
            key={msg.id}
            className={`flex gap-3 ${msg.isOwn ? "flex-row-reverse" : ""}`}
          >
            {!msg.isOwn && (
              <div className="w-8 h-8 rounded-full overflow-hidden flex-shrink-0">
                <Image
                  src={msg.senderAvatar}
                  alt={msg.senderName}
                  width={32}
                  height={32}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className={`flex flex-col gap-1 ${msg.isOwn ? "items-end" : "items-start"}`}>
              {!msg.isOwn && (
                <span className="text-[11px] font-sans font-semibold text-slate-500 dark:text-slate-400">
                  {msg.senderName}
                </span>
              )}
              <div
                className={`px-4 py-2 rounded-lg max-w-xs break-words ${
                  msg.isOwn
                    ? "bg-[#FF8A3D] text-white"
                    : "bg-slate-100 dark:bg-[#2A2F3A] text-slate-700 dark:text-slate-200"
                }`}
              >
                <p className="text-[13px] font-sans font-semibold">{msg.message}</p>
              </div>
              <span className="text-[11px] font-sans font-semibold text-slate-400 dark:text-slate-500">
                {msg.time}
              </span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-700">
        <div className="flex items-end gap-2">
          {/* Attachment */}
          <button className="p-2 text-slate-400 hover:text-[#FF8A3D] hover:bg-[#FF8A3D]/8 rounded-lg transition-colors flex-shrink-0">
            <Paperclip size={18} />
          </button>

          {/* Input Field */}
          <input
            type="text"
            value={messageInput}
            onChange={(e) => setMessageInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Nhập tin nhắn..."
            className="flex-1 px-3 py-2.5 text-[13px] font-sans font-semibold bg-slate-50 dark:bg-[#2A2F3A] border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-[#FF8A3D] dark:focus:border-[#FF8A3D] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 resize-none"
          />

          {/* Emoji */}
          <button className="p-2 text-slate-400 hover:text-[#FF8A3D] hover:bg-[#FF8A3D]/8 rounded-lg transition-colors flex-shrink-0">
            <Smile size={18} />
          </button>

          {/* Send */}
          <button
            onClick={handleSend}
            disabled={!messageInput.trim()}
            className={`p-2.5 rounded-lg flex-shrink-0 transition-all ${
              messageInput.trim()
                ? "bg-[#FF8A3D] text-white hover:bg-[#e06520]"
                : "bg-slate-100 dark:bg-[#2A2F3A] text-slate-400 cursor-not-allowed"
            }`}
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
