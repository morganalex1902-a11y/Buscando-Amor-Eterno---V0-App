"use client";

import { useState } from "react";
import { Heart, MessageCircle, X } from "lucide-react";
import { sampleMatches } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";

export default function MatchesPage() {
  const [matches, setMatches] = useState(sampleMatches);

  const handleMessage = (userId: string) => {
    console.log("Message user:", userId);
  };

  const handleRemove = (userId: string) => {
    setMatches(matches.filter((m) => m.id !== userId));
  };

  return (
    <div className="p-6 pb-28">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-1">Your Matches</h1>
        <p className="text-muted-foreground">
          You have {matches.length} new match{matches.length !== 1 ? "es" : ""}
        </p>
      </div>

      {matches.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-12">
          <Heart className="w-12 h-12 text-muted-foreground mb-4 opacity-50" />
          <p className="text-muted-foreground text-center">
            No matches yet. Keep exploring to find your connection!
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4">
          {matches.map((match) => (
            <div
              key={match.id}
              className="rounded-xl overflow-hidden bg-card shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image Container */}
              <div className="relative aspect-square bg-muted overflow-hidden">
                <img
                  src={match.photo || "/placeholder.svg"}
                  alt={match.name}
                  className="w-full h-full object-cover"
                />
                {match.verified && (
                  <div className="absolute top-2 right-2 bg-blue-500 text-white text-xs px-2 py-1 rounded-full">
                    ✓
                  </div>
                )}
                {match.status === "online" && (
                  <div className="absolute bottom-2 right-2 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>

              {/* User Info */}
              <div className="p-3">
                <h3 className="font-semibold text-foreground mb-1">
                  {match.name}, {match.age}
                </h3>
                {match.distance && (
                  <p className="text-xs text-muted-foreground mb-3">
                    📍 {match.distance} km away
                  </p>
                )}

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleRemove(match.id)}
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-secondary text-muted-foreground border-0 hover:bg-muted"
                  >
                    <X className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleMessage(match.id)}
                    size="sm"
                    className="flex-1 bg-primary text-white hover:bg-primary/90"
                  >
                    <MessageCircle className="w-4 h-4 mr-1" />
                    Message
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
