"use client";

import React from "react"

import { useState } from "react";
import { Heart, MessageCircle, Flame, Settings, Users } from "lucide-react";
import DiscoveryPage from "@/components/pages/discovery-page";
import MatchesPage from "@/components/pages/matches-page";
import ChatPage from "@/components/pages/chat-page";
import AccountPage from "@/components/pages/account-page";
import LoungePage from "@/components/pages/lounge-page";

type Page = "discovery" | "matches" | "chat" | "lounge" | "account";

export default function MainApp() {
  const [currentPage, setCurrentPage] = useState<Page>("discovery");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header with Logo */}
      <header className="sticky top-0 z-20 bg-white border-b border-border px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img src="/rose-logo.png" alt="Match" className="w-8 h-8 object-contain" />
          <span className="text-lg font-bold text-primary">Match</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-20">
        {currentPage === "discovery" && <DiscoveryPage />}
        {currentPage === "matches" && <MatchesPage />}
        {currentPage === "chat" && <ChatPage />}
        {currentPage === "lounge" && <LoungePage />}
        {currentPage === "account" && <AccountPage />}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-border flex items-center justify-around h-20 px-2 overflow-x-auto">
        <NavItem
          icon={Flame}
          label="Discover"
          active={currentPage === "discovery"}
          onClick={() => setCurrentPage("discovery")}
        />
        <NavItem
          icon={Heart}
          label="Matches"
          active={currentPage === "matches"}
          onClick={() => setCurrentPage("matches")}
          badge={2}
        />
        <NavItem
          icon={MessageCircle}
          label="Chat"
          active={currentPage === "chat"}
          onClick={() => setCurrentPage("chat")}
          badge={1}
        />
        <NavItem
          icon={Users}
          label="Lounge"
          active={currentPage === "lounge"}
          onClick={() => setCurrentPage("lounge")}
          badge={5}
        />
        <NavItem
          icon={Settings}
          label="Account"
          active={currentPage === "account"}
          onClick={() => setCurrentPage("account")}
        />
      </nav>
    </div>
  );
}

interface NavItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  active: boolean;
  onClick: () => void;
  badge?: number;
}

function NavItem({ icon: Icon, label, active, onClick, badge }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center justify-center gap-1 py-2 px-4 relative transition-colors"
    >
      <Icon
        className={`w-6 h-6 ${
          active ? "text-primary fill-primary" : "text-muted-foreground"
        }`}
      />
      <span
        className={`text-xs font-medium ${
          active ? "text-primary" : "text-muted-foreground"
        }`}
      >
        {label}
      </span>
      {badge && badge > 0 && (
        <span className="absolute top-0 right-2 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
          {badge}
        </span>
      )}
    </button>
  );
}
