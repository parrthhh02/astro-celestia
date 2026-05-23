import { useRef, useEffect } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { reviews } from "@/data/content";

export default function Testimonials() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const scroll = (dir: "l" | "r") => scrollRef.current?.scrollBy({ left: dir === "l" ? -320 : 320, behavior: "smooth" });

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.style.opacity = "1"; el.style.transform = "translateY(0)"; obs.disconnect(); }
    }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section className="py-20 md:py-28 px-4 md:px-8 bg-[var(--warm-white)] relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[rgba(212,175,55,0.03)] rounded-full blur-[80px]" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[rgba(91,63,214,0.02)] rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div
          ref={headingRef}
          className="flex flex-col md:flex-row items-center md:items-end justify-between mb-12 transition-all duration-700"
          style={{ opacity: 0, transform: "translateY(30px)" }}
        >
          <div className="text-center md:text-left mb-6 md:mb-0">
            <span className="section-label mb-4">✦ Divine Experiences ✦</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1FF] mt-4 font-cinzel leading-tight">
              Words of <span className="gold-gradient-text">Transformation</span>
            </h2>
          </div>
          <div className="flex gap-3">
            <button onClick={() => scroll("l")} className="w-12 h-12 rounded-full border border-[rgba(212,175,55,0.3)] bg-[#1A1A22] flex items-center justify-center text-[#F4F1FF] hover:border-[#5B3FD6] hover:text-[#5B3FD6] hover:shadow-lg transition-all">
              <ChevronLeft size={20} />
            </button>
            <button onClick={() => scroll("r")} className="w-12 h-12 rounded-full border border-[rgba(212,175,55,0.3)] bg-[#1A1A22] flex items-center justify-center text-[#F4F1FF] hover:border-[#5B3FD6] hover:text-[#5B3FD6] hover:shadow-lg transition-all">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        <div ref={scrollRef} className="flex gap-6 overflow-x-auto scrollbar-hide pb-8 -mx-4 px-4 snap-x snap-mandatory pt-4">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="min-w-[280px] md:min-w-[340px] max-w-[340px] snap-start flex-shrink-0 bg-[#1A1A22] rounded-2xl border border-[rgba(212,175,55,0.15)] p-8 hover:shadow-2xl hover:-translate-y-2 hover:border-[rgba(212,175,55,0.4)] transition-all duration-500 relative"
            >
              <Quote size={40} className="absolute -top-4 right-6 text-[rgba(91,63,214,0.08)] rotate-180" />
              
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => <Star key={j} size={14} className="fill-[#D4AF37] text-[#D4AF37]" />)}
              </div>
              
              <p className="text-[#B8A4FF] text-sm md:text-base leading-relaxed mb-6 italic font-light line-clamp-4">"{review.text}"</p>
              
              <div className="flex items-center gap-4 pt-4 border-t border-[rgba(212,175,55,0.1)]">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#5B3FD6] to-[#D4AF37] p-[1px] shrink-0">
                  <div className="w-full h-full bg-[#1A1A22] rounded-full flex items-center justify-center">
                    <span className="text-[#5B3FD6] text-base font-cinzel font-bold">{review.name.charAt(0)}</span>
                  </div>
                </div>
                <div className="min-w-0 flex-grow">
                  <p className="text-[#F4F1FF] text-sm font-semibold truncate">{review.name}</p>
                  <p className="text-[#B8A4FF] text-xs mt-0.5">{review.location}</p>
                </div>
                <div className="flex flex-col items-end shrink-0">
                   <ShieldCheck size={16} className="text-[#D4AF37] mb-1" />
                   <span className="text-[9px] text-[#B8A4FF] uppercase tracking-widest font-semibold">Verified</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Ensure ShieldCheck is imported
import { ShieldCheck } from "lucide-react";
