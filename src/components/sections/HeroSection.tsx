import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  {
    id: 1,
    image: "/images/Slide 1 .png",
    link: "/collections/karungali",
    alt: "Slide 1",
    // X and Y coordinates (0% to 100%)
    // x: 0% is Left, 50% is Center, 100% is Right
    // y: 0% is Top, 50% is Center, 100% is Bottom
    x: "20%", 
    y: "50%", 
  },
  {
    id: 2,
    image: "/images/Slide 2 .png",
    link: "/collections",
    alt: "Slide 2",
    x: "50%",
    y: "50%",
  },
  {
    id: 3,
    image: "/images/Slide 3 .png",
    link: "/collections",
    alt: "Slide 3",
    x: "50%",
    y: "50%",
  },
  {
    id: 4,
    image: "/images/Slide 4 .png",
    link: "/collections",
    alt: "Slide 4",
    x: "50%",
    y: "50%",
  }
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000); // Auto-slide every 6 seconds
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full h-[50vh] sm:h-[60vh] md:h-[70vh] lg:h-[80vh] max-h-[800px] overflow-hidden bg-[#F4F1FF] mt-[56px] md:mt-[72px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <Link to={slides[current].link} className="block w-full h-full relative">
            <img
              src={slides[current].image}
              alt={slides[current].alt}
              className="w-full h-full object-cover"
              style={{ objectPosition: `${slides[current].x} ${slides[current].y}` }}
            />
          </Link>
        </motion.div>
      </AnimatePresence>

        {/* Navigation Controls */}
        <div className="absolute bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 md:gap-3 z-20">
          {slides.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrent(idx)}
              className={`transition-all duration-300 rounded-full ${
                current === idx 
                  ? "w-6 h-2 md:w-8 bg-[#D4AF37]" 
                  : "w-2 h-2 bg-[#1A1A22]/50 hover:bg-[#1A1A22]"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>

        <button 
          onClick={prevSlide}
          className="absolute left-3 md:left-6 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm border border-white/10 transition-all z-20"
        >
          <ChevronLeft size={20} className="md:w-6 md:h-6" />
        </button>
        
        <button 
          onClick={nextSlide}
          className="absolute right-3 md:right-6 top-1/2 -translate-y-1/2 w-8 h-8 md:w-12 md:h-12 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white backdrop-blur-sm border border-white/10 transition-all z-20"
        >
          <ChevronRight size={20} className="md:w-6 md:h-6" />
        </button>
    </section>
  );
}
