"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";
import { ExternalLink } from "lucide-react";
import Image from "next/image";

export default function Venues() {
  const [activeDay, setActiveDay] = useState(1);

  const venueData = {
    1: {
      title: "Oceanfront Estate",
      image: "/images/venue-sketch-1.png", // Replace with your sketch image
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3592.834!2d-80.33!3d25.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMzJzAwLjAiTiA4MMKwMTknNDguMCJX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
      link: "https://maps.google.com"
    },
    2: {
      title: "St. Patrick's Cathedral",
      image: "/images/venue-sketch-2.png",
      mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3592.834!2d-80.33!3d25.55!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDMzJzAwLjAiTiA4MMKwMTknNDguMCJX!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus",
      link: "https://maps.google.com"
    }
  };

  return (
    <section className="py-24 px-6 flex flex-col items-center bg-[#fdfbf7]">
      <FadeIn>
        <div className="flex flex-col items-center mb-10">
           <Image src="/images/church-icon.png" width={48} height={48} className="w-12 h-auto mb-6 opacity-60" alt="Church Icon" />
           <h2 className="font-serif text-5xl text-[#4A3721] tracking-wide uppercase">Venues</h2>
        </div>
      </FadeIn>

      {/* Day Tabs */}
      <FadeIn delay={0.1}>
        <div className="flex gap-4 mb-12">
          {[1, 2].map((day) => (
            <button
              key={day}
              onClick={() => setActiveDay(day)}
              className={`px-8 py-2 rounded-full font-serif text-lg transition-all duration-500 border ${
                activeDay === day 
                ? "bg-[#634E34]/20 border-[#4A3721]/20 text-[#4A3721]" 
                : "bg-transparent border-transparent text-[#4A3721]/40"
              }`}
            >
              Day {day}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Venue Card */}
      <FadeIn delay={0.2} key={activeDay}>
        <div className="w-full max-w-lg bg-white/40 border border-[#4A3721]/10 rounded-[40px] overflow-hidden shadow-sm">
          {/* Sketch Image Area */}
          <div className="p-8 pb-0">
            <Image 
              src={venueData[activeDay as 1 | 2].image} 
              className="w-full h-auto grayscale opacity-80" 
              alt="Venue Sketch" 
            />
          </div>

          {/* Map Section */}
          <div className="relative w-full h-64 mt-4">
            <iframe
              src={venueData[activeDay as 1 | 2].mapUrl}
              className="w-full h-full grayscale contrast-75 brightness-110"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
            ></iframe>
            
            {/* Floating Maps Button */}
            <a 
              href={venueData[activeDay as 1 | 2].link}
              target="_blank"
              className="absolute top-4 left-4 bg-white px-4 py-2 rounded shadow-md flex items-center gap-2 text-[#4A3721] text-xs font-bold uppercase tracking-tighter"
            >
              Maps <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}