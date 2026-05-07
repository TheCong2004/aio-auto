"use client";

import React from "react";
import { Search, X } from "lucide-react";
import Image from "next/image";

interface ChatItem {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
}

interface ChatListProps {
  chats: ChatItem[];
  selectedChatId: string | null;
  onSelectChat: (chatId: string) => void;
}

const ChatList: React.FC<ChatListProps> = ({ chats, selectedChatId, onSelectChat }) => {
  const [searchQuery, setSearchQuery] = React.useState("");

  const filteredChats = chats.filter(chat =>
    chat.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-white dark:bg-[#0F1115] border-r border-slate-200 dark:border-slate-700 w-full md:w-80">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-700">
        <h2 className="text-[18px] font-sans font-semibold text-slate-800 dark:text-white mb-4">
          Chats
        </h2>

        {/* Search */}
        <div className="relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Tìm kiếm chat..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-[13px] font-sans font-semibold bg-slate-50 dark:bg-[#2A2F3A] border border-slate-200 dark:border-slate-700 rounded-lg outline-none focus:border-[#FF8A3D] dark:focus:border-[#FF8A3D] text-slate-700 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {filteredChats.map((chat) => (
          <button
            key={chat.id}
            onClick={() => onSelectChat(chat.id)}
            className={`w-full px-4 py-3 border-b border-slate-100 dark:border-slate-700 transition-colors ${
              selectedChatId === chat.id
                ? "bg-[#FF8A3D]/8 dark:bg-[#FF8A3D]/5"
                : "hover:bg-slate-50 dark:hover:bg-white/3"
            }`}
          >
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <Image
                    src={chat.avatar}
                    alt={chat.name}
                    width={48}
                    height={48}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-[#0F1115]"></div>
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h5 className="text-[13px] font-sans font-semibold text-slate-800 dark:text-white truncate">
                    {chat.name}
                  </h5>
                  <span className="text-[11px] font-sans font-semibold text-slate-400 dark:text-slate-500 flex-shrink-0">
                    {chat.time}
                  </span>
                </div>
                <p className="text-[12px] font-sans font-semibold text-slate-500 dark:text-slate-400 truncate">
                  {chat.lastMessage}
                </p>
              </div>

              {/* Unread Badge */}
              {chat.unread > 0 && (
                <div className="flex-shrink-0 w-6 h-6 bg-[#FF8A3D] rounded-full flex items-center justify-center">
                  <span className="text-[10px] font-sans font-bold text-white">
                    {chat.unread > 9 ? "9+" : chat.unread}
                  </span>
                </div>
              )}
            </div>
          </button>
        ))}

        {filteredChats.length === 0 && (
          <div className="flex flex-col items-center justify-center h-64 text-center p-4">
            <p className="text-[13px] font-sans font-semibold text-slate-400 dark:text-slate-500">
              Không tìm thấy chat nào
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatList;
