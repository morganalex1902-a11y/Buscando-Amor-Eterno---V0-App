'use client';

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SplashScreen({
  onGetStarted,
}: {
  onGetStarted: () => void;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-500 via-pink-400 to-pink-600 flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-32 right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>

      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        {/* Logo */}
        <div className="mb-8">
          <img
            src="/rose-logo.png"
            alt="Match Logo"
            className="w-24 h-24 object-contain mx-auto drop-shadow-lg"
          />
        </div>

        {/* Heading */}
        <h1 className="text-5xl font-bold text-white mb-6 text-balance">
          It's match!
        </h1>

        {/* Subtitle */}
        <p className="text-white/90 text-lg mb-12 text-balance max-w-xs">
          Find your perfect connection
        </p>

        {/* CTA Button */}
        <Button
          onClick={onGetStarted}
          size="lg"
          className="w-full max-w-xs bg-white text-primary hover:bg-gray-100 font-semibold py-6 rounded-full shadow-xl"
        >
          Get Started
        </Button>

        {/* Bottom text */}
        <p className="text-white/70 text-sm mt-8">
          Let's meeting new people around you
        </p>
      </div>
    </div>
  );
}
