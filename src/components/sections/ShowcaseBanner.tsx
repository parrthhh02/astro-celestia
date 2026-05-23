import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function ShowcaseBanner() {
  return (
    <section className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: "url(https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=1920)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/70 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-[#0D0D0D]/30" />

      {/* Content */}
      <div className="relative h-full flex items-center px-4 md:px-16 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-[#D4AF37]" />
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-light">New Arrival</p>
          </div>

          <h2 className="text-4xl md:text-6xl font-['Cinzel'] text-white font-bold leading-[1.1] mb-6 tracking-tight">
            Sacred Karungali Collection
          </h2>

          <p className="text-white/90 mb-10 leading-relaxed text-base md:text-lg font-light max-w-md">
            Handcrafted from sacred ebony wood, each piece carries centuries of spiritual tradition and protective energy.
          </p>

          <Link
            to="/collections/karungali"
            className="btn-shine btn-glow group inline-flex items-center gap-3 px-9 py-4.5 bg-[#D4AF37] text-[#0D0D0D] font-semibold rounded-full text-sm tracking-wider"
          >
            Shop Collection
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>

      {/* Decorative elements */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/20 to-transparent" />
    </section>
  );
}
