"use client";

import { useState } from "react";
import HeroReveal from "./components/HeroReveal";
import GlobalUI from "./components/GlobalUI";
// import Venues from "./components/Venues"; <-- Isko HATA dein
import DressCode from "./components/DressCode";
import Schedule from "./components/Schedule";

export default function Home() {
  const [showContent, setShowContent] = useState(false);

  return (
    <main className="relative bg-[#fdfbf7] min-h-screen">
      {/* HeroReveal ab Names, Countdown, Venues, aur Gallery sab handle kar raha hai */}
      <HeroReveal onVideoComplete={() => setShowContent(true)} />

      {showContent && (
        <div className="animate-in fade-in duration-1000">
          <GlobalUI />
          {/* <Venues /> <-- Isko HATA dein */}
          {/* Add the Schedule Component here */}
          <Schedule />
          <DressCode />
        </div>
      )}
    </main>
  );
}