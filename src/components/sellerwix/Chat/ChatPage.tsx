"use client";

import React, { useState } from "react";
import ChatList from "./ChatList";
import ChatWindow from "./ChatWindow";

interface ChatItem {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
}

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar: string;
  message: string;
  time: string;
  isOwn?: boolean;
}

const chatListData: ChatItem[] = [
  {
    id: "1",
    name: "Kaiya George",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&q=80",
    lastMessage: "I want to make an appointment tomorrow from 2:00 to 5:00pm?",
    time: "15 mins",
    unread: 2,
  },
  {
    id: "2",
    name: "Lindsey Curtis",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
    lastMessage: "If don't like something, I'll stay away from it.",
    time: "2 hours",
    unread: 0,
  },
  {
    id: "3",
    name: "Terry Franci",
    avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&q=80",
    lastMessage: "Please preview the image",
    time: "3 hours",
    unread: 1,
  },
  {
    id: "4",
    name: "Alena Franci",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80",
    lastMessage: "They got there early, and got really good seats.",
    time: "4 hours",
    unread: 0,
  },
  {
    id: "5",
    name: "Jocelyn Kenter",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
    lastMessage: "I want more detailed information.",
    time: "5 hours",
    unread: 0,
  },
];

// Re-usable avatar for the owner (You)
const OWNER_AVATAR = "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80";

const messagesData: Record<string, ChatMessage[]> = {
  "1": [
    {
      id: "m1",
      senderId: "1",
      senderName: "Kaiya George",
      senderAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&q=80",
      message: "Hey, how are you?",
      time: "10:30 AM",
      isOwn: false,
    },
    {
      id: "m2",
      senderId: "me",
      senderName: "You",
      senderAvatar: OWNER_AVATAR,
      message: "I'm good! How about you?",
      time: "10:32 AM",
      isOwn: true,
    },
    {
      id: "m3",
      senderId: "1",
      senderName: "Kaiya George",
      senderAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&h=150&fit=crop&q=80",
      message: "I want to make an appointment tomorrow from 2:00 to 5:00pm?",
      time: "10:35 AM",
      isOwn: false,
    },
  ],
  "2": [
    {
      id: "m1",
      senderId: "2",
      senderName: "Lindsey Curtis",
      senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
      message: "Hello! How's everything?",
      time: "9:15 AM",
      isOwn: false,
    },
    {
      id: "m2",
      senderId: "me",
      senderName: "You",
      senderAvatar: OWNER_AVATAR,
      message: "All good! What about you?",
      time: "9:18 AM",
      isOwn: true,
    },
    {
      id: "m3",
      senderId: "2",
      senderName: "Lindsey Curtis",
      senderAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&q=80",
      message: "If don't like something, I'll stay away from it.",
      time: "2:30 PM",
      isOwn: false,
    },
  ],
  "3": [
    {
      id: "m1",
      senderId: "3",
      senderName: "Terry Franci",
      senderAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=150&h=150&fit=crop&q=80",
      message: "Please preview the image",
      time: "11:00 AM",
      isOwn: false,
    },
  ],
  "4": [
    {
      id: "m1",
      senderId: "4",
      senderName: "Alena Franci",
      senderAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&q=80",
      message: "They got there early, and got really good seats.",
      time: "1:20 PM",
      isOwn: false,
    },
  ],
  "5": [
    {
      id: "m1",
      senderId: "5",
      senderName: "Jocelyn Kenter",
      senderAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&q=80",
      message: "I want more detailed information.",
      time: "3:45 PM",
      isOwn: false,
    },
  ],
};

const ChatPage: React.FC = () => {
  const [selectedChatId, setSelectedChatId] = useState<string | null>("1");
  const [allMessages, setAllMessages] = useState(messagesData);

  const selectedChat = chatListData.find((chat) => chat.id === selectedChatId);
  const currentMessages = selectedChatId ? allMessages[selectedChatId] || [] : [];

  const handleSendMessage = (message: string) => {
    if (selectedChatId) {
      const newMessage: ChatMessage = {
        id: `m${Date.now()}`,
        senderId: "me",
        senderName: "You",
        senderAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&q=80",
        message,
        time: new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        }),
        isOwn: true,
      };

      setAllMessages((prev) => ({
        ...prev,
        [selectedChatId]: [...(prev[selectedChatId] || []), newMessage],
      }));
    }
  };

  return (
    <div className="flex h-[calc(100vh-120px)] overflow-hidden bg-slate-50 dark:bg-[#0F1115]">
      {/* Chat List - Hidden on mobile, visible on md and above */}
      <div className="hidden md:flex md:w-80">
        <ChatList
          chats={chatListData}
          selectedChatId={selectedChatId}
          onSelectChat={setSelectedChatId}
        />
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col min-h-0">
        {selectedChat ? (
          <ChatWindow
            chatName={selectedChat.name}
            chatAvatar={selectedChat.avatar}
            messages={currentMessages}
            onSendMessage={handleSendMessage}
          />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-[14px] font-sans font-semibold text-slate-400 dark:text-slate-500">
              Chọn một chat để bắt đầu trò chuyện
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
