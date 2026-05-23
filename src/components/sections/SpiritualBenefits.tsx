import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const benefits = [
  { title: "Benefits of Rudraksha", desc: "Rudraksha beads are known to reduce stress, enhance clarity, and create a protective shield of positive energy around the wearer.", image: "https://images.unsplash.com/photo-1609590981063-d495e2914ce4?w=800" },
  { title: "Energy Healing", desc: "Natural crystals and gemstones channel cosmic energy to heal physical, emotional, and spiritual imbalances in your life.", image: "https://images.unsplash.com/photo-1603344797033-f0f4f587ab60?w=800" },
  { title: "Vastu Correction", desc: "Proper Vastu alignment using sacred products can transform the energy flow in your home and workspace.", image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800" },
  { title: "Chakra Balance", desc: "Align your seven chakras with specifically chosen crystals and spiritual tools for complete mind-body harmony.", image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=800" },
];

export default function SpiritualBenefits() {
  return (
    <section className="py-24 md:py-36 px-4 md:px-8 relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20 md:mb-28"
        >
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 font-light">Ancient Wisdom</p>
          <h2 className="text-3xl md:text-5xl font-['Cinzel'] text-white font-bold tracking-tight">Spiritual Benefits</h2>
          <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/50 to-transparent mx-auto mt-6" />
        </motion.div>

        <div className="space-y-24 md:space-y-36">
          {benefits.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} items-center gap-10 md:gap-20`}
            >
              {/* Image */}
              <div className="w-full md:w-1/2">
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] group">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/40 to-transparent" />
                  <div className="absolute inset-0 ring-1 ring-inset ring-white/5 rounded-2xl" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full md:w-1/2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-px bg-[#D4AF37]/50" />
                  <span className="text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase font-light">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="text-2xl md:text-4xl font-['Cinzel'] text-white font-bold mb-5 tracking-tight">{item.title}</h3>
                <p className="text-white/90 leading-relaxed mb-8 text-base font-light">{item.desc}</p>
                <Link
                  to="/blog"
                  className="group/link inline-flex items-center gap-3 text-[#D4AF37] font-medium text-sm tracking-wide hover:gap-4 transition-all duration-300"
                >
                  Learn More
                  <ArrowRight size={14} className="transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
