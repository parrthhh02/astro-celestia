import { Link } from "react-router-dom";
import { Send, Sparkles } from "lucide-react";

const footerLinks = {
  Collections: [
    { label: "Rudraksha", href: "/collections/rudraksha" },
    { label: "Gemstones", href: "/collections/gemstones" },
    { label: "Bracelets", href: "/collections/bracelets" },
    { label: "Karungali", href: "/collections/karungali" },
  ],
  Support: [
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Return & Refund", href: "/refund-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms-of-service" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0A0716] pt-16 pb-28 lg:pb-8 overflow-hidden">
      {/* Decorative mandala top right */}
      <div className="absolute w-[400px] h-[400px] -top-20 -right-20 border border-white/[0.05] rounded-full animate-[spin_40s_linear_infinite] pointer-events-none" />
      <div className="absolute w-[280px] h-[280px] top-0 right-0 border border-white/[0.08] rounded-full animate-[spin_25s_linear_infinite_reverse] pointer-events-none" />

      {/* Orb glow bottom left */}
      <div className="absolute -bottom-20 -left-20 w-[350px] h-[350px] rounded-full bg-[radial-gradient(circle,rgba(91,63,214,0.15)_0%,transparent_70%)] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 md:px-8">


        {/* Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10">
          <div className="col-span-1 sm:col-span-2 md:col-span-2 pr-0 md:pr-12">
            <div className="mb-6">
              <img src="/images/logo.png" alt="Astro Celestia" className="h-10 w-auto object-contain brightness-0 invert opacity-90" />
            </div>
            <div className="space-y-1.5">
              <p className="text-white/80 text-xs font-medium">Ehika Agency</p>
              <p className="text-white/60 text-[11px]">(Additional Trade Name: Astro Celestia)</p>
              <p className="text-white/60 text-[11px]">Plot no. 196, Bala Wala Mandir, Charkhi Dadri, Haryana - 127306</p>
              <p className="text-white/60 text-[11px]">GST: 06EHFPG3164R1ZW</p>
              <p className="text-white/60 text-[11px]">Grievance: Krishna Shrivastava</p>
              <p className="text-white/60 text-[11px]">097 296 20891 (Mon-Sat, 10AM-7PM)</p>
              <p className="text-[#B8A4FF] text-[11px]">astrocelestiasupport@gmail.com</p>
            </div>
            <div className="flex gap-2 mt-5">
              {["✦ Authentic", "✦ Certified"].map((tag) => (
                <span key={tag} className="text-[10px] text-white font-medium bg-[#5B3FD6] px-2.5 py-1 rounded-full shadow-sm">{tag}</span>
              ))}
            </div>
          </div>
          
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="col-span-1">
              <h5 className="font-bold text-xs mb-5 text-white tracking-widest uppercase">{title}</h5>
              <ul className="space-y-3">
                {links.map(({ label, href }) => (
                  <li key={label}>
                    <Link to={href} className="text-white/60 hover:text-[#B8A4FF] text-sm transition-colors hover:translate-x-1 inline-block">{label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-white/70 text-[11px]">© 2024 Astro Celestia. All rights reserved.</p>
          <div className="flex gap-2">
            {["Visa", "MC", "UPI", "GPay"].map((p) => (
              <span key={p} className="px-2.5 py-1 bg-white/[0.05] border border-white/10 rounded-lg text-[9px] text-white/70">{p}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}


