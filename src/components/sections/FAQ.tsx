import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, Minus, Sparkles } from "lucide-react";

const faqs = [
  { q: "Are your products lab certified?", a: "Yes, all our products come with government-approved lab certification ensuring authenticity and quality." },
  { q: "How do I choose the right gemstone?", a: "Our expert astrologers can analyze your birth chart and suggest the most beneficial gemstone for you." },
  { q: "What is your return policy?", a: "We offer a 7-day easy return policy. Return in original condition for a full refund." },
  { q: "Do you ship internationally?", a: "Currently we ship across India with free delivery on orders above ₹999." },
  { q: "How should I energize my Rudraksha?", a: "Each Rudraksha comes with detailed energization instructions included in the package." },
  { q: "Are the healing crystals natural?", a: "All our crystals are 100% natural and ethically sourced." },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const headingRef = useRef<HTMLDivElement>(null);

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
    <section className="py-20 md:py-28 px-4 md:px-8 bg-[var(--cream)] relative overflow-hidden">
      {/* Background Ornamentation */}
      <div className="absolute left-1/2 top-0 -translate-x-1/2 w-[800px] h-[800px] bg-[radial-gradient(circle,rgba(212,175,55,0.03)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-3xl mx-auto relative z-10">
        <div
          ref={headingRef}
          className="text-center mb-14 transition-all duration-700"
          style={{ opacity: 0, transform: "translateY(30px)" }}
        >
          <span className="section-label mb-4 inline-flex">✦ Support ✦</span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1FF] mt-4 font-cinzel leading-tight">
            Frequently Asked <span className="gold-gradient-text">Questions</span>
          </h2>
          <p className="text-[#B8A4FF] text-base mt-4 font-light max-w-lg mx-auto">
            Find clarity on our offerings, certifications, and policies to help you on your spiritual journey.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`rounded-xl border overflow-hidden transition-all duration-400 ${
                open === i 
                  ? "border-[rgba(212,175,55,0.4)] bg-[#1A1A22] shadow-lg shadow-[rgba(212,175,55,0.05)] transform scale-[1.02]" 
                  : "border-[rgba(212,175,55,0.15)] bg-[#1A1A22]/60 hover:bg-[#1A1A22] hover:border-[rgba(91,63,214,0.3)] hover:shadow-md"
              }`}
            >
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full flex items-center justify-between p-5 md:p-6 text-left group">
                <div className="flex items-center gap-3">
                  <Sparkles size={16} className={`transition-colors ${open === i ? "text-[#5B3FD6]" : "text-[rgba(212,175,55,0.4)] group-hover:text-[#5B3FD6]"}`} />
                  <span className={`text-base font-semibold pr-4 transition-colors ${open === i ? "text-[#5B3FD6]" : "text-[#F4F1FF] group-hover:text-[#5B3FD6]"}`}>
                    {faq.q}
                  </span>
                </div>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-300 ${
                  open === i ? "bg-[#5B3FD6] text-white rotate-180" : "bg-[rgba(212,175,55,0.1)] text-[#F4F1FF] group-hover:bg-[rgba(91,63,214,0.1)] group-hover:text-[#5B3FD6]"
                }`}>
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }} 
                    animate={{ height: "auto", opacity: 1 }} 
                    exit={{ height: 0, opacity: 0 }} 
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-5 md:px-14 pb-5 md:pb-6 border-t border-[rgba(212,175,55,0.1)]">
                      <p className="text-[#B8A4FF] text-sm md:text-base leading-relaxed pt-4 font-light">
                        {faq.a}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
           <p className="text-[#B8A4FF] text-sm">Still have questions? <a href="mailto:support@astrocelestia.com" className="text-[#5B3FD6] font-semibold hover:underline">Contact our guides</a></p>
        </div>
      </div>
    </section>
  );
}
