"use client";

import React from "react"

import { useState } from "react";
import { Heart, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/lib/auth-context";

export default function SignupPage({
  onLoginClick,
}: {
  onLoginClick: () => void;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const { signup } = useAuth();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && password && password === confirmPassword && name && agreeToTerms) {
      signup(email, name, password);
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
      <form onSubmit={handleSignup} className="flex-1 flex flex-col justify-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-foreground mb-2">Sign Up</h2>
          <p className="text-muted-foreground">Create your Match account</p>
        </div>

        {/* Name Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Full Name</label>
          <Input
            type="text"
            placeholder="John Doe"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-secondary border-0 rounded-lg py-3"
          />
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

        {/* Confirm Password Input */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-foreground">Confirm Password</label>
          <div className="relative">
            <Input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="bg-secondary border-0 rounded-lg py-3 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            >
              {showConfirmPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-start gap-3 mt-2">
          <input
            type="checkbox"
            id="terms"
            checked={agreeToTerms}
            onChange={(e) => setAgreeToTerms(e.target.checked)}
            className="mt-1 w-4 h-4 cursor-pointer accent-primary"
          />
          <label htmlFor="terms" className="text-sm text-muted-foreground cursor-pointer">
            I agree to the Terms & Conditions and Privacy Policy
          </label>
        </div>

        {/* Sign Up Button */}
        <Button
          type="submit"
          size="lg"
          disabled={!agreeToTerms || !email || !password || !name}
          className="w-full bg-primary text-white font-semibold py-6 rounded-full hover:bg-primary/90 disabled:opacity-50"
        >
          Sign Up
        </Button>
      </form>

      {/* Login Link */}
      <div className="flex items-center justify-center gap-2 pb-6">
        <span className="text-muted-foreground">Already have an account?</span>
        <button
          onClick={onLoginClick}
          className="text-primary font-semibold hover:underline"
        >
          Log In
        </button>
      </div>
    </div>
  );
}
