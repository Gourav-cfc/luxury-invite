import FadeIn from "./FadeIn";

export default function DressCode() {
  return (
    <section className="py-32 px-6 flex flex-col items-center justify-center text-center bg-[#fdfbf7] border-t border-[#4A3721]/10">
      {/* We use delays to create a staggered "waterfall" effect */}
      <FadeIn>
        <p className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#634E34] font-bold mb-2">
          Dress Code
        </p>
      </FadeIn>
      
      <FadeIn delay={0.1}>
        <h2 className="text-5xl font-serif text-[#4A3721] mb-8 italic tracking-wide">
          Indian Traditional
        </h2>
      </FadeIn>

      <FadeIn delay={0.2}>
        <p className="max-w-md text-[#4A3721]/80 leading-relaxed mb-12 font-sans text-sm md:text-base">
          We invite you to grace our celebration in your finest Indian traditional attire. 
          Ladies, think elegant sarees, vibrant lehengas, or Anarkalis. Gentlemen, classic kurtas, sherwanis, or bandhgalas.
        </p>
      </FadeIn>

      {/* Elegant Indian Wedding Color Swatches */}
      <div className="flex gap-5">
        <FadeIn delay={0.3}>
          <div className="w-12 h-12 rounded-full bg-[#8B2323] shadow-md border border-white/50" title="Deep Maroon" />
        </FadeIn>
        <FadeIn delay={0.4}>
          <div className="w-12 h-12 rounded-full bg-[#D4AF37] shadow-md border border-white/50" title="Warm Gold" />
        </FadeIn>
        <FadeIn delay={0.5}>
          <div className="w-12 h-12 rounded-full bg-[#4A3721] shadow-md border border-white/50" title="Deep Bronze" />
        </FadeIn>
      </div>
    </section>
  );
}