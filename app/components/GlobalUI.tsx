"use client";

import { Volume2 } from "lucide-react";

export default function GlobalUI() {
  // We completely removed the useState and useEffect!
  // Next.js can render this HTML and the Lucide icon directly on the server without hydration issues.

  return (
    <div className="fixed inset-0 pointer-events-none z-40">
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center opacity-70">
        <span className="font-sans text-[10px] tracking-[0.2em] uppercase text-ink-light mb-2">
          Scroll to RSVP
        </span>
        <div className="w-[1px] h-8 bg-ink-light/50 animate-pulse" />
      </div>

      {/* Floating Audio Button */}
      <button className="absolute bottom-8 right-6 w-10 h-10 rounded-full bg-white/40 backdrop-blur-md border border-white/30 flex items-center justify-center pointer-events-auto text-ink transition-transform hover:scale-105 active:scale-95 shadow-sm">
        <Volume2 size={18} strokeWidth={1.5} />
      </button>

    </div>
  );
}