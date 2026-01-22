"use client";

import { useState } from "react";
import { sampleConversations } from "@/lib/mock-data";
import ChatDetailView from "@/components/chat/chat-detail-view";

export default function ChatPage() {
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [conversations, setConversations] = useState(sampleConversations);

  const currentConversation = conversations.find(
    (c) => c.userId === selectedConversation
  );

  if (currentConversation) {
    return (
      <ChatDetailView
        conversation={currentConversation}
        onBack={() => setSelectedConversation(null)}
      />
    );
  }

  return (
    <div className="p-6 pb-28">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-1">Messages</h1>
        <p className="text-muted-foreground">
          {conversations.filter((c) => c.unread).length} unread message
          {conversations.filter((c) => c.unread).length !== 1 ? "s" : ""}
        </p>
      </div>

      {conversations.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <p className="text-muted-foreground text-center">
            No messages yet. Match with someone to start chatting!
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {conversations.map((conversation) => (
            <button
              key={conversation.userId}
              onClick={() => setSelectedConversation(conversation.userId)}
              className="w-full flex items-center gap-4 p-4 bg-card rounded-lg hover:bg-muted transition-colors text-left"
            >
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <img
                  src={conversation.userPhoto || "/placeholder.svg"}
                  alt={conversation.userName}
                  className="w-12 h-12 rounded-full object-cover"
                />
                {!conversation.unread && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>

              {/* Chat Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-foreground truncate">
                    {conversation.userName}
                  </h3>
                  <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                    {formatTime(conversation.timestamp)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground truncate">
                  {conversation.lastMessage}
                </p>
              </div>

              {/* Unread Badge */}
              {conversation.unread && (
                <div className="flex-shrink-0 w-2 h-2 bg-primary rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  if (days < 7) return `${days}d ago`;
  return date.toLocaleDateString();
}
