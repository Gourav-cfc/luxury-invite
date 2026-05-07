"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"; 
import Image from "next/image";

// --- Types & Data ---
interface HeroRevealProps {
  onVideoComplete?: () => void;
}

const photoCategories = ["All", "Ceremony", "Portraits", "Pre-Wedding"];

const photos = [
  { id: 1, src: "/images/KKP04386.JPG", category: "Ceremony" },
  { id: 2, src: "/images/KKP04471.JPG", category: "Portraits" },
  { id: 3, src: "/images/KKP04425.JPG", category: "Pre-Wedding" },
  { id: 4, src: "/images/KKP04356.JPG", category: "Ceremony" },
  { id: 5, src: "/images/KKP04342.JPG", category: "Portraits" },
  { id: 6, src: "/images/KKP04347.JPG", category: "Pre-Wedding" },
  { id: 7, src: "/images/KKP04381.JPG", category: "Ceremony" },
];

const TimerBox = ({ value, label }: { value: number; label: string }) => (
  <div className="flex flex-col items-center gap-1">
    <div className="w-14 h-14 bg-[#634E34]/10 backdrop-blur-md rounded-lg flex items-center justify-center border border-[#4A3721]/10">
      <span className="font-serif text-xl text-[#4A3721]">{value.toString().padStart(2, '0')}</span>
    </div>
    <span className="font-sans text-[8px] tracking-widest uppercase text-[#634E34] font-bold">{label}</span>
  </div>
);

export default function HeroReveal({ onVideoComplete }: HeroRevealProps) {
  const [hasPlayed, setHasPlayed] = useState(false);
  const [hasTapped, setHasTapped] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  
  const [activeFilter, setActiveFilter] = useState("All"); 
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0); 
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const dataRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!hasPlayed) {
      document.body.style.overflow = "hidden";
      document.body.style.height = "100vh";
    } else {
      document.body.style.overflow = "unset";
      document.body.style.height = "auto";
    }
    return () => {
      document.body.style.overflow = "unset";
      document.body.style.height = "auto";
    };
  }, [hasPlayed]);

  useEffect(() => {
    const targetDate = new Date("2026-05-10T18:30:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;
      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (hasPlayed && dataRef.current) {
      gsap.fromTo(dataRef.current.children,
        { opacity: 0, scale: 0.9, filter: "blur(8px)" },
        { 
          opacity: 1, 
          scale: 1, 
          filter: "blur(0px)", 
          duration: 1.5, 
          ease: "power4.out", 
          stagger: 0.3, 
          delay: 0.5 
        }
      );
    }
  }, [hasPlayed]);

  const filteredPhotos = activeFilter === "All" 
    ? photos 
    : photos.filter(photo => photo.category === activeFilter);

  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentPhotoIndex((prev) => 
        prev === filteredPhotos.length - 1 ? 0 : prev + 1
      );
    }, 4000);
    return () => clearInterval(slideTimer);
  }, [filteredPhotos.length, currentPhotoIndex]);

  const nextSlide = () => {
    setCurrentPhotoIndex((prev) => (prev === filteredPhotos.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentPhotoIndex((prev) => (prev === 0 ? filteredPhotos.length - 1 : prev - 1));
  };

  const startIntro = () => {
    if (!hasTapped && videoRef.current) {
      setHasTapped(true);
      videoRef.current.play();
    }
  };

  const handleVideoEnd = () => {
    setHasPlayed(true);
    if (onVideoComplete) {
      onVideoComplete();
    }
  };

  return (
    <section className={`relative w-full bg-[#fdfbf7] z-40 ${!hasPlayed ? 'fixed inset-0 h-screen overflow-hidden' : ''}`}>
      
      {!hasPlayed ? (
        <div className="relative h-full w-full flex items-center justify-center overflow-hidden bg-black">
          <video 
            ref={videoRef} 
            src="/WhatsApp Video 2026-05-07 at 4.41.26 PM.mp4" 
            className="absolute inset-0 w-full h-full object-cover" 
            playsInline 
            onEnded={handleVideoEnd} 
          />
          {/* UPDATED: Invisible clickable layer - No text, no blur */}
          {!hasTapped && (
            <div 
              className="absolute inset-0 z-50 cursor-pointer" 
              onClick={startIntro}
            />
          )}
        </div>
      ) : (
        
        <div className="flex flex-col w-full">
          
          {/* Section 1: Couple Hero */}
          <div className="relative h-[100dvh] w-full shrink-0 overflow-hidden">
            <Image 
              src="/images/first-image.png" 
              fill
              priority
              className="object-cover" 
              alt="Archway" 
            />
            {/* UPDATED TEXT PLACEMENT AND STYLING FOR MOBILE */}
            <div ref={dataRef} className="absolute inset-0 flex flex-col items-center justify-center text-center px-6 md:px-12 pt-8 md:pt-20">
              
              {/* Names */}
              <div className="mb-2 mt-28 text-[#4A3721]">
                <h1 className="font-serif text-5xl sm:text-5xl md:text-7xl tracking-tight leading-none">Mahendra</h1>
                <span className="font-serif text-xl md:text-2xl italic opacity-70 block my-3">&</span>
                <h1 className="font-serif text-4xl sm:text-5xl md:text-7xl tracking-tight leading-none">Snehal</h1>
              </div>
              
              {/* Pill-shaped Badge (Replaced the harsh background stripe) */}
              <div className="font-sans text-[8px] md:text-[10px] tracking-[0.3em] md:tracking-[0.5em] uppercase text-[#634E34] font-bold bg-[#fdfbf7]/60 backdrop-blur-md rounded-full px-6 py-2.5 border border-[#4A3721]/15 mb-8 shadow-sm">
                WE ARE GETTING MARRIED
              </div>
              
              {/* Date Box */}
              <div className="w-full max-w-[180px] md:max-w-[240px] border-y border-[#4A3721]/30 py-3 md:py-4 text-[#4A3721]">
                <p className="font-sans text-xs md:text-lg tracking-[0.3em] font-bold">MAY 10 - 2026</p>
              </div>

            </div>
          </div>

          <div className="relative w-full shrink-0">
            <Image 
              src="/images/second-img.png" 
              width={1080}
              height={1920}
              className="w-full h-auto block" 
              alt="Floral Detail" 
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/5">
               <h2 className="font-serif text-3xl italic text-[#4A3721] mb-2 drop-shadow-sm">Countdown</h2>
               <p className="font-sans text-[10px] tracking-widest text-[#634E34] mb-8">We can&apos;t wait until this moment!</p>
               <div className="flex gap-4">
                  <TimerBox value={timeLeft.days} label="Days" />
                  <TimerBox value={timeLeft.hours} label="Hours" />
                  <TimerBox value={timeLeft.minutes} label="Minutes" />
                  <TimerBox value={timeLeft.seconds} label="Seconds" />
               </div>
            </div>
          </div>

          <div className="relative w-full pt-24 pb-12 px-6 flex flex-col items-center">
            <h2 className="font-serif text-4xl text-[#4A3721] mb-12 italic tracking-wide">Venues</h2>

            <div className="w-full max-w-sm bg-white border border-[#4A3721]/10 rounded-[40px] overflow-hidden shadow-xl mb-12">
              <div className="p-8 text-center">
                <Image 
                  src="/images/venue-sketch-1.png" 
                  width={600}
                  height={400}
                  className="w-full h-48 object-cover rounded-2xl mb-6 shadow-md" 
                  alt="Vrundavan Lawns" 
                />
                <h3 className="font-serif text-2xl text-[#4A3721] mb-2">Vrundavan Lawns</h3>
                <p className="font-sans text-[10px] tracking-widest text-[#634E34] uppercase font-bold mb-4">
                  Wedding Ceremony & Reception
                </p>
                <p className="font-sans text-[10px] text-[#4A3721]/70 leading-relaxed italic">
                  Opp Rathi Sansar, Pisadevi Rd, Jadhavwadi, <br />
                  Chhatrapati Sambhajinagar, Maharashtra 431008
                </p>
              </div>

              <div className="relative w-full h-64 bg-stone-100">
                <iframe
                  title="Venue Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3751.481541432328!2d75.3671480758455!3d19.905067581481232!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bdb03eca3cd7b57%3A0x3cc01c2441f1c362!2sVrundavan%20Lawns!5e0!3m2!1sen!2sin!4v1715080000000!5m2!1sen!2sin" 
                  className="w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=Vrundavan+Lawns+Chhatrapati+Sambhajinagar" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="absolute bottom-6 right-6 bg-[#634E34] text-white px-6 py-3 rounded-full shadow-xl flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest hover:bg-[#4A3721] transition-all transform hover:scale-105 active:scale-95"
                >
                  Navigate Now <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </div>

          <div className="relative w-full py-16 px-4 md:px-12 flex flex-col items-center bg-[#fdfbf7] border-t border-[#4A3721]/10">
            
            <div className="text-center mb-10">
              <h2 className="font-serif italic text-4xl uppercase text-[#634E34] tracking-widest mb-3">
                Photo Gallery
              </h2>
              <span className="font-serif text-[#634E34]/80 text-lg">
                Moments we treasure
              </span>
            </div>

            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {photoCategories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveFilter(category); 
                    setCurrentPhotoIndex(0);
                  }}
                  className={`font-sans text-[11px] md:text-xs tracking-widest uppercase transition-all duration-300 pb-1 border-b-2 ${
                    activeFilter === category 
                      ? "text-[#4A3721] border-[#4A3721] font-bold" 
                      : "text-[#4A3721]/50 border-transparent hover:text-[#4A3721]"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            <div className="relative w-full max-w-sm md:max-w-xl mx-auto flex items-center justify-center mb-6">
              
              <button 
                onClick={prevSlide}
                className="absolute -left-4 md:-left-12 z-20 w-10 h-10 bg-[#fdfbf7] border border-[#4A3721]/20 rounded-full flex items-center justify-center text-[#4A3721] shadow-sm hover:scale-110 transition-all"
              >
                <ChevronLeft size={20} strokeWidth={1.5} />
              </button>

              <div className="relative w-full aspect-[2/3] overflow-hidden shadow-xl rounded-sm">
                {filteredPhotos.map((photo, index) => (
                  <Image
                    key={photo.id}
                    src={photo.src}
                    alt={`Wedding ${photo.category}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover transition-opacity duration-1000 ease-in-out ${
                      index === currentPhotoIndex ? "opacity-100 z-10" : "opacity-0 z-0"
                    }`}
                  />
                ))}
              </div>

              <button 
                onClick={nextSlide}
                className="absolute -right-4 md:-right-12 z-20 w-10 h-10 bg-[#fdfbf7] border border-[#4A3721]/20 rounded-full flex items-center justify-center text-[#4A3721] shadow-sm hover:scale-110 transition-all"
              >
                <ChevronRight size={20} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex justify-center gap-3">
              {filteredPhotos.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPhotoIndex(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentPhotoIndex 
                      ? "w-2 h-2 bg-[#4A3721]" 
                      : "w-2 h-2 bg-[#4A3721]/30"
                  }`}
                />
              ))}
            </div>

          </div>

        </div>
      )}
    </section>
  );
}