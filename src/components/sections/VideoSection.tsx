import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";

export default function VideoSection() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <section className="relative w-full overflow-hidden h-[70vh] md:h-[80vh] flex items-center justify-center bg-[var(--cream)]">
      {/* Video Background */}
      <div className="absolute inset-0 w-full h-full">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
          src="/images/hero-bg.mp4"
        />
        {/* Subtle Dark Overlay to keep text readable without washing out the video */}
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-start justify-center pt-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 mb-6">
              <div className="w-8 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-semibold">Experience The Magic</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6 font-cinzel">
              Awaken Your <br />
              <span className="gold-gradient-text">Spiritual Energy</span>
            </h2>
            
            <p className="text-white/80 text-lg mb-8 max-w-lg font-light leading-relaxed">
              Discover the profound peace and cosmic balance that comes with our authentically sourced and energized spiritual items.
            </p>
            
            <button
              onClick={() => setIsVideoOpen(true)}
              className="btn-premium inline-flex items-center gap-3 px-8 py-4 bg-[#5B3FD6] text-white font-semibold rounded-full text-sm tracking-wide"
            >
              <Play size={16} fill="currentColor" />
              Watch Our Story
            </button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>
            <div className="w-full max-w-5xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl relative">
               <video
                  autoPlay
                  controls
                  playsInline
                  className="w-full h-full object-contain"
                  src="/images/hero-bg.mp4"
                />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
