"use client";

import Image from "next/image";
import { useState, useRef } from "react";

export default function EnvelopeIntro() {
  const [isOpening, setIsOpening] = useState(true); // Controls the full screen overlay fade
  const [hasTapped, setHasTapped] = useState(false); // Controls the "Tap to Open" state
  const [showEndImage, setShowEndImage] = useState(false); // Controls the final image state
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleTap = () => {
    // If the user hasn't tapped yet, play the video and hide the prompt
    if (!hasTapped && videoRef.current) {
      setHasTapped(true);
      videoRef.current.play();
    }
  };

  const handleVideoEnd = () => {
    // Instead of closing, set state to show the final image and prompt
    setShowEndImage(true);
  };

  // Function for the final click to proceed
  const proceedFromImage = () => {
    setIsOpening(false);
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-1000 ease-in-out cursor-pointer ${
        isOpening ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
      // Conditional click handler: plays video OR closes the overlay
      onClick={showEndImage ? proceedFromImage : handleTap}
    >
      
      {/* 1. Conditional Content Render: Video vs Image */}
      {!showEndImage ? (
        //object-cover: Ensures vertical video fills the entire screen on mobile.
        <video
          ref={videoRef}
          src="/opening.mp4"
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          onEnded={handleVideoEnd}
        />
      ) : (
        // The detailed stone arch asset from the public folder.
        // I'm using finished-arch.png as the generic name, which you should use in the /public folder.
        <Image
            src="/images/first-image.png" // Asset name in /public folder
            className="absolute inset-0 w-full h-full object-cover"
            alt="Intro completed arch"
        />
      )}

      {/* 2. Primary Prompt: Elegant "Tap to Open" Hint Overlay */}
      {!hasTapped && !showEndImage && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
          <div className="flex flex-col items-center animate-pulse">
            <span className="text-white font-sans text-xs tracking-[0.3em] uppercase border border-white/40 px-8 py-4 rounded-full bg-black/30 shadow-lg backdrop-blur-md">
              Tap to Open
            </span>
          </div>
        </div>
      )}

      {/* 3. Secondary Prompt: "Tap to proceed" hint - show only after video ends */}
      {showEndImage && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
          <div className="flex flex-col items-center animate-pulse">
            <span className="text-white font-sans text-xs tracking-[0.3em] uppercase border border-white/40 px-8 py-4 rounded-full bg-black/30 shadow-lg backdrop-blur-md">
              Tap to proceed
            </span>
          </div>
        </div>
      )}
    </div>
  );
}