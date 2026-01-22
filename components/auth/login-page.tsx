"use client";

import React from "react"

import { useState } from "react";
import { Heart, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage({
  onSignupClick,
}: {
  onSignupClick: () => void;
}) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password) {
      login(email, password);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col justify-between p-6">
      {/* Header */}
      <div className="flex items-center justify-center gap-2 mb-8">
        <Heart className="w-6 h-6 text-primary fill-primary" />
        <h1 className="text-2xl font-bold text-foreground">Match</h1>
      </div>

      {/* Content */}
      <form onSubmit={handleLogin} className="flex-1 flex flex-col justify-center gap-6">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Log In</h2>
          <p className="text-muted-foreground">Welcome back to Match</p>
        </div>

        {/* Email Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Email</label>
          <Input
            type="email"
            placeholder="your@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="bg-secondary border-0 rounded-lg py-3"
          />
        </div>

        {/* Password Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Password</label>
          <div className="relative">
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-secondary border-0 rounded-lg py-3 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Forgot Password Link */}
        <button
          type="button"
          className="text-sm text-primary font-medium text-right hover:underline"
        >
          Forgot Password?
        </button>

        {/* Login Button */}
        <Button
          type="submit"
          size="lg"
          className="w-full bg-primary text-white font-semibold py-6 rounded-full hover:bg-primary/90"
        >
          Log In
        </Button>
      </form>

      {/* Sign Up Link */}
      <div className="flex items-center justify-center gap-2 pb-6">
        <span className="text-muted-foreground">Don't have an account?</span>
        <button
          onClick={onSignupClick}
          className="text-primary font-semibold hover:underline"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
