import FadeIn from "./FadeIn";

export default function Schedule() {
  const events = [
    {
      id: 1,
      title: "Baan & Devkarya",
      date: "Thursday, 7 May 2026",
      time: "", // Time not specified
    },
    {
      id: 2,
      title: "Haldi Ceremony",
      date: "Friday, 8 May 2026",
      time: "10:00 AM",
    },
    {
      id: 3,
      title: "Mandav Ceremony",
      date: "Saturday, 9 May 2026",
      time: "4:00 PM",
    },
    
    {
      id: 4,
      title: "Main Wedding & Phere",
      date: "Sunday, 10 May 2026",
      time: "6:30 PM (Goraj Muhurat)",
      highlight: true, // We will style the main wedding to stand out slightly
    },
  ];

  return (
    <section className="py-24 px-6 flex flex-col items-center justify-center bg-[#fdfbf7] border-t border-[#4A3721]/10">
      
      <FadeIn>
        <div className="text-center mb-16">
          <span className="font-sans text-[10px] tracking-[0.4em] uppercase text-[#634E34] font-bold block mb-3">
            Itinerary
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-[#4A3721] italic tracking-wide">
            Wedding Functions
          </h2>
        </div>
      </FadeIn>

      <div className="w-full max-w-2xl relative">
        {/* Central Vertical Line for Desktop Timeline effect */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-[#4A3721]/10 -translate-x-1/2"></div>

        <div className="flex flex-col gap-12 md:gap-8">
          {events.map((event, index) => (
            <FadeIn delay={index * 0.1} key={event.id}>
              <div 
                className={`relative flex flex-col md:flex-row items-center md:justify-between w-full ${
                  event.highlight ? "bg-[#634E34]/5 py-6 px-4 rounded-2xl border border-[#4A3721]/10 shadow-sm" : ""
                }`}
              >
                
                {/* Desktop: Left Side (Date & Time) */}
                <div className="md:w-1/2 md:pr-12 md:text-right text-center mb-2 md:mb-0">
                  <p className="font-sans text-xs tracking-widest uppercase text-[#634E34] font-bold">
                    {event.date}
                  </p>
                  {event.time && (
                    <p className="font-sans text-[10px] tracking-widest text-[#4A3721]/70 mt-1 uppercase">
                      Time: {event.time}
                    </p>
                  )}
                </div>

                {/* Decorative Timeline Dot (Hidden on mobile) */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-[#fdfbf7] border-2 border-[#4A3721] z-10 items-center justify-center">
                   {event.highlight && <div className="w-1 h-1 bg-[#4A3721] rounded-full"></div>}
                </div>

                {/* Right Side (Event Title) */}
                <div className="md:w-1/2 md:pl-12 text-center md:text-left">
                  <h3 className={`font-serif text-[#4A3721] ${event.highlight ? "text-3xl" : "text-2xl"}`}>
                    {event.title}
                  </h3>
                </div>

              </div>
            </FadeIn>
          ))}
        </div>
      </div>
      
    </section>
  );
}