"use client";

import { useState } from "react";
import { Heart, X } from "lucide-react";
import { sampleUsers } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default function DiscoveryPage() {
  const [users, setUsers] = useState(sampleUsers);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleLike = () => {
    if (currentIndex < users.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setUsers([...sampleUsers]);
      setCurrentIndex(0);
    }
  };

  const handleDislike = () => {
    if (currentIndex < users.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      setUsers([...sampleUsers]);
      setCurrentIndex(0);
    }
  };

  const currentUser = users[currentIndex];

  if (!currentUser) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-6">
        <p className="text-muted-foreground text-center">No more profiles to explore</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-sm">
        {/* Profile Card */}
        <div className="relative mb-6 overflow-hidden rounded-2xl shadow-lg">
          <img
            src={currentUser.photo || "/placeholder.svg"}
            alt={currentUser.name}
            className="w-full aspect-square object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          {/* User Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-bold">
                {currentUser.name}, {currentUser.age}
              </h2>
              {currentUser.verified && (
                <span className="text-blue-400" title="Verified">✓</span>
              )}
            </div>
            <p className="text-sm text-gray-200 mb-3">{currentUser.bio}</p>

            {currentUser.distance && (
              <p className="text-sm text-gray-300">
                📍 {currentUser.distance} km away
              </p>
            )}

            {currentUser.interests && (
              <div className="flex flex-wrap gap-2 mt-3">
                {currentUser.interests.slice(0, 3).map((interest) => (
                  <span
                    key={interest}
                    className="text-xs bg-white/20 px-2 py-1 rounded-full"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Button
            onClick={handleDislike}
            size="lg"
            className="bg-secondary text-muted-foreground hover:bg-muted rounded-full w-16 h-16 p-0 flex items-center justify-center"
          >
            <X className="w-6 h-6" />
          </Button>
          <Button
            onClick={handleLike}
            size="lg"
            className="bg-primary text-white hover:bg-primary/90 rounded-full w-16 h-16 p-0 flex items-center justify-center"
          >
            <Heart className="w-6 h-6 fill-white" />
          </Button>
        </div>

        {/* Counter */}
        <p className="text-center text-muted-foreground text-sm mt-6">
          {currentIndex + 1} of {users.length}
        </p>
      </div>
    </div>
  );
}
