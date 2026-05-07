"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

// Register the GSAP plugin
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ArchwayScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    // Create a timeline linked to the scrollbar
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top", // Starts when the container hits the top of the screen
        end: "+=1500",    // Keeps it pinned for 1500px of scrolling
        scrub: 1,         // Smooth 1-second delay on the scrub
        pin: true,        // Pins the element to the screen
      }
    });

    // 1. Zoom the Archway massively so we "pass through" the center
    tl.to(archRef.current, {
      scale: 10,
      opacity: 0, // Fades out as it passes the camera
      ease: "power2.inOut"
    }, 0); // The '0' means start at the exact beginning of the timeline

    // 2. Zoom the background slightly for a parallax depth effect
    tl.to(bgRef.current, {
      scale: 1.3,
      ease: "power2.inOut"
    }, 0);

  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      className="relative h-[100dvh] w-full overflow-hidden bg-sky-100"
    >
      {/* Layer 1: Background (Sky/Sea) */}
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-full bg-blue-200 bg-cover bg-center"
        style={{ backgroundImage: "url('/bg-scene.jpg')" }} 
      />
      
      {/* Layer 2: Foreground (Archway) */}
      <div 
        ref={archRef}
        className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none"
        style={{ backgroundImage: "url('/arch.png')" }}
      />
    </section>
  );
}