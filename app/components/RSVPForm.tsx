"use client";

import { useState } from "react";
import FadeIn from "./FadeIn";

export default function RSVPForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  // Simulate a network request (e.g., sending data to an API or Google Sheet)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    
    setTimeout(() => {
      setStatus("success");
    }, 1500); // Fake 1.5 second loading time
  };

  // The Success Screen
  if (status === "success") {
    return (
      <section className="relative w-full bg-paper py-32 px-6 flex flex-col items-center justify-center min-h-[60vh]">
        <FadeIn>
          <h2 className="font-serif text-4xl text-ink mb-4 text-center">Thank You</h2>
          <p className="text-ink-light font-sans text-center max-w-sm leading-relaxed">
            Your response has been elegantly recorded. We look forward to celebrating with you.
          </p>
        </FadeIn>
      </section>
    );
  }

  // The Form Screen
  return (
    <section className="relative w-full bg-paper py-32 px-6 flex flex-col items-center justify-center" id="rsvp">
      <FadeIn>
        <span className="font-sans text-[11px] tracking-[0.2em] text-ink-light uppercase mb-6 block text-center">
          Join Us
        </span>
      </FadeIn>
      <FadeIn delay={0.1}>
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-16">RSVP</h2>
      </FadeIn>

      <FadeIn delay={0.2}>
        {/* We use a max-width to keep the form feeling narrow and editorial */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-10 w-full max-w-md mx-auto">
          
          {/* Name Input - Styled as a clean underline */}
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="font-sans text-[10px] tracking-widest uppercase text-ink-light">
              Name(s)
            </label>
            <input
              type="text"
              id="name"
              required
              className="bg-transparent border-b border-ink/20 py-2 font-serif text-xl text-ink focus:outline-none focus:border-gold transition-colors placeholder:text-ink/30"
              placeholder="e.g. Yassin & Eleonora"
            />
          </div>

          {/* Attendance Custom Radio Buttons */}
          <div className="flex flex-col gap-4">
            <span className="font-sans text-[10px] tracking-widest uppercase text-ink-light">
              Will you attend?
            </span>
            <div className="flex gap-4">
              <label className="flex-1 flex items-center justify-center border border-ink/20 py-4 cursor-pointer hover:border-gold transition-all duration-300 has-[:checked]:bg-ink has-[:checked]:text-paper has-[:checked]:border-ink group">
                <input type="radio" name="attending" value="yes" className="hidden" required />
                <span className="font-sans text-[11px] tracking-widest uppercase">Joyfully Accept</span>
              </label>
              
              <label className="flex-1 flex items-center justify-center border border-ink/20 py-4 cursor-pointer hover:border-gold transition-all duration-300 has-[:checked]:bg-ink has-[:checked]:text-paper has-[:checked]:border-ink group">
                <input type="radio" name="attending" value="no" className="hidden" />
                <span className="font-sans text-[11px] tracking-widest uppercase">Regretfully Decline</span>
              </label>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={status === "submitting"}
            className="mt-4 w-full bg-ink text-paper py-5 font-sans text-xs tracking-[0.2em] uppercase hover:bg-gold transition-colors duration-500 disabled:opacity-50 disabled:cursor-wait"
          >
            {status === "submitting" ? "Sealing Envelope..." : "Send Reply"}
          </button>
        </form>
      </FadeIn>
    </section>
  );
}