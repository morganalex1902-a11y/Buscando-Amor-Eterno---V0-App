"use client";

import React from "react"

import { useState, useRef, useEffect } from "react";
import { ArrowLeft, Send, Phone, Video } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Message {
  id: string;
  senderId: string;
  recipientId: string;
  content: string;
  timestamp: Date;
  read: boolean;
}

interface ConversationProps {
  userId: string;
  userName: string;
  userPhoto: string;
  messages: Message[];
}

type CallType = "audio" | "video" | null;

export default function ChatDetailView({
  conversation,
  onBack,
}: {
  conversation: ConversationProps;
  onBack: () => void;
}) {
  const [messages, setMessages] = useState(conversation.messages);
  const [newMessage, setNewMessage] = useState("");
  const [activeCall, setActiveCall] = useState<CallType>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      senderId: "user-current",
      recipientId: conversation.userId,
      content: newMessage,
      timestamp: new Date(),
      read: false,
    };

    setMessages([...messages, message]);
    setNewMessage("");
  };

  if (activeCall) {
    return (
      <div className="h-screen flex flex-col bg-black items-center justify-center">
        <div className="text-center">
          <img
            src={conversation.userPhoto || "/placeholder.svg"}
            alt={conversation.userName}
            className="w-32 h-32 rounded-full object-cover mx-auto mb-4 border-4 border-primary"
          />
          <h2 className="text-white text-2xl font-bold mb-2">
            {conversation.userName}
          </h2>
          <p className="text-gray-400 mb-8">
            {activeCall === "audio" ? "Audio Call" : "Video Call"} - 02:45
          </p>
          <div className="flex gap-4 justify-center">
            <Button
              onClick={() => setActiveCall(null)}
              className="bg-red-500 hover:bg-red-600 text-white rounded-full w-16 h-16 p-0"
            >
              <Phone className="w-6 h-6" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-white">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-border p-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-foreground hover:text-muted-foreground"
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-3 flex-1">
          <img
            src={conversation.userPhoto || "/placeholder.svg"}
            alt={conversation.userName}
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h2 className="font-semibold text-foreground">{conversation.userName}</h2>
            <p className="text-xs text-muted-foreground">Active now</p>
          </div>
        </div>
        <button
          onClick={() => setActiveCall("audio")}
          className="text-primary hover:bg-muted p-2 rounded-full transition-colors"
        >
          <Phone className="w-5 h-5" />
        </button>
        <button
          onClick={() => setActiveCall("video")}
          className="text-primary hover:bg-muted p-2 rounded-full transition-colors"
        >
          <Video className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 pb-20">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${
              message.senderId === "user-current" ? "justify-end" : "justify-start"
            }`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-2xl ${
                message.senderId === "user-current"
                  ? "bg-primary text-white rounded-br-none"
                  : "bg-muted text-foreground rounded-bl-none"
              }`}
            >
              <p className="text-sm break-words">{message.content}</p>
              <p
                className={`text-xs mt-1 ${
                  message.senderId === "user-current"
                    ? "text-white/70"
                    : "text-muted-foreground"
                }`}
              >
                {message.timestamp.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <Input
            type="text"
            placeholder="Type a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 bg-muted border-0 rounded-full py-2 px-4"
          />
          <Button
            type="submit"
            disabled={!newMessage.trim()}
            size="icon"
            className="bg-primary text-white hover:bg-primary/90 rounded-full w-10 h-10 p-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}
