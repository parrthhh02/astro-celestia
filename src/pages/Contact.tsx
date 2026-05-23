import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Clock, Mail, ChevronDown } from "lucide-react";

const contactOptions = [
  {
    id: "call",
    icon: <Phone className="w-6 h-6 text-[#5B3FD6]" />,
    title: "Call Us",
    subtitle: "ACTIVE NOW",
    subtitleColor: "text-emerald-400",
    content: (
      <div className="space-y-2 mt-4 text-white/80">
        <p className="text-xl font-medium text-white">+91 9729620891</p>
        <p className="text-sm text-white/60">Mon-Sat: 10 AM - 7 PM</p>
      </div>
    ),
  },
  {
    id: "hours",
    icon: <Clock className="w-6 h-6 text-[#D4AF37]" />,
    title: "Open",
    subtitle: "OFFICE HOURS",
    subtitleColor: "text-white/40",
    content: (
      <div className="space-y-2 mt-4 text-white/80">
        <p className="text-sm">Monday - Saturday: 10:00 - 19:00</p>
        <p className="text-sm text-red-400">Sunday: Closed</p>
      </div>
    ),
  },
  {
    id: "email",
    icon: <Mail className="w-6 h-6 text-[#B8A4FF]" />,
    title: "Emails",
    subtitle: "ONLINE 24/7",
    subtitleColor: "text-emerald-400",
    content: (
      <div className="space-y-2 mt-4 text-white/80">
        <p className="text-sm font-medium text-white">astrocelestiasupport@gmail.com</p>
        <p className="text-sm text-white/60">Response within 2 hours</p>
      </div>
    ),
  },
];

export default function Contact() {
  const [openCard, setOpenCard] = useState<string | null>("call");

  return (
    <div className="min-h-screen bg-[var(--cream)] pt-32 pb-20 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase font-semibold">We're Here to Help</span>
            <div className="w-8 h-px bg-[#D4AF37]" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cinzel">Contact Us</h1>
          <p className="text-white/60 text-sm md:text-base leading-relaxed max-w-2xl mx-auto">
            Have questions about your order, need guidance choosing the right spiritual item, or just want to connect? Our support team is dedicated to assisting you on your journey. Reach out to us through any of the channels below.
          </p>
        </div>

        <div className="space-y-4 max-w-2xl mx-auto">
          {contactOptions.map((option) => (
            <div 
              key={option.id}
              className={`bg-[#1A1A22] rounded-2xl border transition-colors duration-300 overflow-hidden cursor-pointer ${openCard === option.id ? 'border-[#5B3FD6]' : 'border-white/5 hover:border-white/10'}`}
              onClick={() => setOpenCard(openCard === option.id ? null : option.id)}
            >
              <div className="p-6 flex items-center justify-between">
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-[#140F2D] rounded-xl flex items-center justify-center border border-white/5 shadow-inner">
                    {option.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white tracking-wide">{option.title}</h3>
                    <p className={`text-[10px] font-bold tracking-wider uppercase mt-1 ${option.subtitleColor}`}>
                      {option.subtitle}
                    </p>
                  </div>
                </div>
                <div className={`w-8 h-8 rounded-full bg-[#140F2D] flex items-center justify-center transition-transform duration-300 ${openCard === option.id ? 'rotate-180' : ''}`}>
                  <ChevronDown size={16} className="text-white/60" />
                </div>
              </div>
              
              <AnimatePresence>
                {openCard === option.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-6 pb-6 pt-2 border-t border-white/5 ml-[76px]">
                      {option.content}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
