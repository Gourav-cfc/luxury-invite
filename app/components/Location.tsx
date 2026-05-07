import FadeIn from "./FadeIn";
import { MapPin } from "lucide-react";

export default function Location() {
  return (
    <section className="relative w-full bg-paper-dark py-32 px-6 sm:px-12 flex flex-col items-center justify-center border-y border-ink/5">
      
      <FadeIn>
        <span className="font-sans text-[11px] tracking-[0.2em] text-ink-light uppercase mb-6 block text-center">
          The Venue
        </span>
      </FadeIn>

      <FadeIn delay={0.1}>
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-12">
          Oceanfront Beach House
        </h2>
      </FadeIn>

      {/* The Address Card */}
      <FadeIn delay={0.2}>
        <div className="bg-paper border border-ink/10 p-8 md:p-12 max-w-lg w-full text-center shadow-sm flex flex-col items-center">
          <MapPin className="text-gold mb-6" size={24} strokeWidth={1.5} />
          
          <p className="font-sans text-ink leading-relaxed mb-8">
            State Road Highway, Homestead, <br />
            Miami-Dade County, Florida, <br />
            33030, United States
          </p>

          <a 
            href="https://maps.google.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center border border-ink px-8 py-3 font-sans text-xs tracking-widest uppercase text-ink hover:bg-ink hover:text-paper transition-colors duration-300"
          >
            Get Directions
          </a>
        </div>
      </FadeIn>

    </section>
  );
}