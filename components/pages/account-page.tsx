"use client";

import React from "react"

import { useState } from "react";
import { LogOut, Edit2, Heart, Shield, Bell, Lock, HelpCircle, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { currentUser } from "@/lib/mock-data";
import { useAuth } from "@/lib/auth-context";

export default function AccountPage() {
  const { logout } = useAuth();
  const [showProfileView, setShowProfileView] = useState(false);

  if (showProfileView) {
    return (
      <ProfileView
        user={currentUser}
        onBack={() => setShowProfileView(false)}
      />
    );
  }

  return (
    <div className="p-6 pb-28">
      {/* User Header Card */}
      <div className="bg-gradient-to-br from-primary to-pink-600 text-white rounded-2xl p-6 mb-8 text-center">
        <img
          src={currentUser.photo || "/placeholder.svg"}
          alt={currentUser.name}
          className="w-20 h-20 rounded-full object-cover mx-auto mb-4 border-4 border-white"
        />
        <h1 className="text-2xl font-bold">{currentUser.name}</h1>
        <p className="text-white/80 mb-4">{currentUser.age} years old</p>
        <Button
          onClick={() => setShowProfileView(true)}
          variant="outline"
          size="sm"
          className="bg-white text-primary hover:bg-gray-100 border-0"
        >
          <Edit2 className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="bg-card rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">12</div>
          <div className="text-xs text-muted-foreground">Likes</div>
        </div>
        <div className="bg-card rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">3</div>
          <div className="text-xs text-muted-foreground">Matches</div>
        </div>
        <div className="bg-card rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-primary mb-1">8</div>
          <div className="text-xs text-muted-foreground">Views</div>
        </div>
      </div>

      {/* Settings Section */}
      <div className="space-y-3 mb-8">
        <h2 className="text-lg font-semibold text-foreground px-2 mb-4">Settings</h2>

        <SettingItem
          icon={Heart}
          label="Preferences"
          description="Manage your dating preferences"
        />
        <SettingItem
          icon={Shield}
          label="Privacy & Safety"
          description="Control who can contact you"
        />
        <SettingItem
          icon={Bell}
          label="Notifications"
          description="Customize notification settings"
        />
        <SettingItem
          icon={Lock}
          label="Password & Security"
          description="Change your password"
        />
      </div>

      {/* Help & Support */}
      <div className="space-y-3 mb-8">
        <h2 className="text-lg font-semibold text-foreground px-2 mb-4">
          Help & Support
        </h2>

        <SettingItem
          icon={HelpCircle}
          label="Help Center"
          description="Get help and find answers"
        />
        <SettingItem
          icon={Trash2}
          label="Delete Account"
          description="Permanently delete your account"
        />
      </div>

      {/* Logout Button */}
      <Button
        onClick={() => {
          logout();
        }}
        className="w-full bg-primary text-white hover:bg-primary/90 py-6 rounded-full font-semibold"
      >
        <LogOut className="w-5 h-5 mr-2" />
        Log Out
      </Button>
    </div>
  );
}

interface SettingItemProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  description: string;
}

function SettingItem({ icon: Icon, label, description }: SettingItemProps) {
  return (
    <button className="w-full flex items-center gap-4 p-4 bg-card rounded-lg hover:bg-muted transition-colors text-left">
      <Icon className="w-6 h-6 text-primary flex-shrink-0" />
      <div className="flex-1">
        <div className="font-medium text-foreground">{label}</div>
        <div className="text-xs text-muted-foreground">{description}</div>
      </div>
    </button>
  );
}

interface ProfileViewProps {
  user: typeof currentUser;
  onBack: () => void;
}

function ProfileView({ user, onBack }: ProfileViewProps) {
  return (
    <div className="min-h-screen bg-white flex flex-col pb-28">
      {/* Header */}
      <div className="sticky top-0 bg-white border-b border-border p-4 flex items-center gap-4">
        <button
          onClick={onBack}
          className="text-foreground hover:text-muted-foreground"
        >
          <span className="text-xl">←</span>
        </button>
        <h2 className="font-semibold text-foreground text-lg">Your Profile</h2>
      </div>

      {/* Profile Content */}
      <div className="p-6 space-y-6">
        {/* Photo */}
        <div>
          <img
            src={user.photo || "/placeholder.svg"}
            alt={user.name}
            className="w-full aspect-square object-cover rounded-2xl"
          />
        </div>

        {/* Profile Info */}
        <div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {user.name}, {user.age}
          </h1>
          <p className="text-muted-foreground mb-4">{user.bio}</p>

          {user.interests && (
            <div>
              <p className="text-sm font-semibold text-foreground mb-2">Interests</p>
              <div className="flex flex-wrap gap-2">
                {user.interests.map((interest) => (
                  <span
                    key={interest}
                    className="text-xs bg-primary text-white px-3 py-1 rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Edit Button */}
        <Button
          onClick={onBack}
          className="w-full bg-primary text-white hover:bg-primary/90 py-6 rounded-full font-semibold"
        >
          <Edit2 className="w-5 h-5 mr-2" />
          Edit Profile
        </Button>
      </div>
    </div>
  );
}
