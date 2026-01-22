"use client";

import React from "react"

import { useState, useRef, useEffect } from "react";
import { Send, Users, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface LoungeMessage {
  id: string;
  userName: string;
  userPhoto: string;
  content: string;
  timestamp: Date;
}

const onlineUsers = [
  {
    id: "user-1",
    name: "Sarah Johnson",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: "user-2",
    name: "Emma Wilson",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: "user-3",
    name: "Maria Garcia",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
  {
    id: "user-4",
    name: "Lisa Chen",
    photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop",
  },
  {
    id: "user-5",
    name: "Jessica Lee",
    photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  },
];

const initialLoungeMsgs: LoungeMessage[] = [
  {
    id: "msg-1",
    userName: "Sarah Johnson",
    userPhoto: onlineUsers[0].photo,
    content: "Hey everyone! How's the vibe today? 😊",
    timestamp: new Date(Date.now() - 10 * 60000),
  },
  {
    id: "msg-2",
    userName: "Emma Wilson",
    userPhoto: onlineUsers[1].photo,
    content: "Just got back from the gym, feeling great!",
    timestamp: new Date(Date.now() - 8 * 60000),
  },
  {
    id: "msg-3",
    userName: "Maria Garcia",
    userPhoto: onlineUsers[2].photo,
    content: "Anyone up for coffee later? ☕",
    timestamp: new Date(Date.now() - 5 * 60000),
  },
  {
    id: "msg-4",
    userName: "Lisa Chen",
    userPhoto: onlineUsers[3].photo,
    content: "I'm in! Where should we meet?",
    timestamp: new Date(Date.now() - 2 * 60000),
  },
];

export default function LoungePage() {
  const [loungeMessages, setLoungeMessages] = useState<LoungeMessage[]>(initialLoungeMsgs);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [loungeMessages]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message: LoungeMessage = {
      id: `msg-${Date.now()}`,
      userName: "Alex Chen",
      userPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      content: newMessage,
      timestamp: new Date(),
    };

    setLoungeMessages([...loungeMessages, message]);
    setNewMessage("");
  };

  return (
    <div className="pb-28">
      {/* Header */}
      <div className="p-6 border-b border-border">
        <h1 className="text-3xl font-bold text-foreground mb-1">Singles Lounge</h1>
        <p className="text-muted-foreground">
          {onlineUsers.length} people online right now
        </p>
      </div>

      {/* Online Users */}
      <div className="p-4 border-b border-border bg-muted/30">
        <div className="flex items-center gap-2 mb-3">
          <Users className="w-4 h-4 text-primary" />
          <h3 className="font-semibold text-foreground text-sm">Online Now</h3>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2">
          {onlineUsers.map((user) => (
            <div key={user.id} className="flex flex-col items-center gap-1 flex-shrink-0">
              <div className="relative">
                <img
                  src={user.photo || "/placeholder.svg"}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-primary"
                />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
              </div>
              <p className="text-xs text-foreground text-center truncate max-w-12">
                {user.name.split(" ")[0]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Group Chat Messages */}
      <div className="p-4 space-y-4 min-h-96 max-h-96 overflow-y-auto">
        {loungeMessages.map((message) => (
          <div key={message.id} className="flex gap-3">
            <img
              src={message.userPhoto || "/placeholder.svg"}
              alt={message.userName}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-semibold text-sm text-foreground">
                  {message.userName}
                </h4>
                <span className="text-xs text-muted-foreground">
                  {formatTime(message.timestamp)}
                </span>
              </div>
              <div className="bg-muted rounded-lg p-3">
                <p className="text-sm text-foreground">{message.content}</p>
              </div>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border p-4">
        <form onSubmit={handleSendMessage} className="flex gap-3">
          <button
            type="button"
            className="text-primary hover:bg-muted p-2 rounded-full transition-colors flex-shrink-0"
          >
            <Smile className="w-5 h-5" />
          </button>
          <Input
            type="text"
            placeholder="Say hello to the group..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="flex-1 bg-muted border-0 rounded-full py-2 px-4"
          />
          <Button
            type="submit"
            disabled={!newMessage.trim()}
            size="icon"
            className="bg-primary text-white hover:bg-primary/90 rounded-full w-10 h-10 p-0 flex-shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </form>
      </div>
    </div>
  );
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);

  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return date.toLocaleDateString();
}
