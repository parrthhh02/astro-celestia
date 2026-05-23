import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Search, User, Menu, X, ChevronDown, Sparkles } from "lucide-react";
import { announcements } from "@/data/content";
import { useAuth } from "@/context/AuthContext";
import { getAllProducts } from "@/lib/api";
import type { ShopifyProduct } from "@/lib/shopify";

const categories = [
  { name: "Pyrite", keywords: ["pyrite"] },
  { name: "Yantra", keywords: ["yantra", "kavach", "bhojpatra"] },
  { name: "Bracelets", keywords: ["bracelet"] },
  { name: "Karungali", keywords: ["karungali"] },
  { name: "Decor", keywords: ["frame", "horses", "pyramid", "lakshmi"] },
  { name: "Combo", keywords: ["combo", "+"] },
];

export default function Header() {
  const { isLoggedIn } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hoveredCat, setHoveredCat] = useState<string | null>(null);
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  useEffect(() => { getAllProducts(50).then(setProducts).catch(() => { }); }, []);

  function getProducts(cat: typeof categories[0]) {
    return products.filter((p) => cat.keywords.some((kw) => p.title.toLowerCase().includes(kw)));
  }

  return (
    <>
      {/* Announcement */}
      <div className="fixed top-0 left-0 right-0 z-[100] bg-gradient-to-r from-[#5B3FD6] to-[#B8A4FF] border-b border-[#D4AF37]/20 overflow-hidden">
        <div className="flex animate-marquee will-change-transform py-1.5 w-max">
          {[...announcements, ...announcements, ...announcements, ...announcements].map((text, i) => (
            <div key={i} className="flex items-center gap-4 px-8 whitespace-nowrap">
              <span className="text-[14px] text-white/90">•</span>
              <span className="text-[11px] md:text-xs text-white tracking-wide capitalize font-medium">
                {text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <header className={`fixed top-[28px] left-0 right-0 z-[90] transition-all duration-500 bg-[#1A1A22] ${scrolled ? "shadow-sm border-b border-[rgba(212,175,55,0.15)] py-1" : "py-2"}`}>
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-14">
          <button onClick={() => setMenuOpen(true)} className="lg:hidden text-[#F4F1FF]"><Menu size={22} /></button>

          <Link to="/" className="absolute left-1/2 -translate-x-1/2 lg:relative lg:left-0 lg:translate-x-0 flex items-center">
            <img src="/images/logo.png" alt="Astro Celestia" className="h-10 sm:h-11 w-auto object-contain brightness-0 invert opacity-90 drop-shadow-[0_0_15px_rgba(184,164,255,0.4)]" />
          </Link>

          <nav className="hidden lg:flex items-center gap-2">
            <Link to="/" className="px-3 py-2 text-[13px] font-bold tracking-wide capitalize text-[#F4F1FF] hover:text-[#5B3FD6] transition-colors">Home</Link>
            {categories.map((cat) => (
              <div key={cat.name} className="relative" onMouseEnter={() => setHoveredCat(cat.name)} onMouseLeave={() => setHoveredCat(null)}>
                <button className={`px-3 py-2 text-[13px] font-bold tracking-wide capitalize flex items-center gap-1.5 transition-colors ${hoveredCat === cat.name ? "text-[#5B3FD6]" : "text-[#F4F1FF]"}`}>
                  {cat.name} <ChevronDown size={11} className={`transition-transform ${hoveredCat === cat.name ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {hoveredCat === cat.name && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 5 }} transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 min-w-[220px] bg-[#1A1A22] border border-[rgba(212,175,55,0.15)] rounded-xl shadow-xl shadow-[rgba(212,175,55,0.05)] py-3 mt-2 overflow-hidden">
                      {getProducts(cat).length > 0 ? getProducts(cat).map((p) => (
                        <Link key={p.id} to={`/products/${p.handle}`} className="block px-5 py-2.5 text-[12px] font-medium text-[#F4F1FF] hover:text-white hover:bg-[#140F2D] transition-all truncate border-l-2 border-transparent hover:border-[#5B3FD6]">{p.title}</Link>
                      )) : <p className="px-5 py-2.5 text-[12px] text-[#F4F1FF] italic">Curating collection...</p>}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
            <Link to="/contact" className="px-3 py-2 text-[13px] font-bold tracking-wide capitalize text-[#F4F1FF] hover:text-[#5B3FD6] transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-2">
            <button onClick={() => setSearchOpen(true)} className="p-2 text-[#B8A4FF] hover:text-[#5B3FD6] transition-colors"><Search size={20} /></button>
            <Link to={isLoggedIn ? "/account" : "/login"} className="hidden md:flex p-2 text-[#B8A4FF] hover:text-[#5B3FD6] transition-colors"><User size={20} /></Link>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[200]" onClick={() => setMenuOpen(false)} />
            <motion.div initial={{ x: "-100%" }} animate={{ x: 0 }} exit={{ x: "-100%" }} transition={{ type: "tween", duration: 0.3, ease: "easeInOut" }}
              className="fixed top-0 left-0 bottom-0 w-[80%] max-w-[300px] bg-[var(--cream)] z-[201] overflow-y-auto border-r border-[rgba(212,175,55,0.2)]">
              <div className="p-6">
                <div className="flex items-center justify-between mb-8 pb-4 border-b border-[rgba(212,175,55,0.15)]">
                  <img src="/images/logo.png" alt="Astro Celestia" className="h-8 w-auto object-contain brightness-0 invert" />
                  <button onClick={() => setMenuOpen(false)} className="text-[#F4F1FF] bg-[rgba(212,175,55,0.1)] p-1.5 rounded-full"><X size={18} /></button>
                </div>
                <nav className="space-y-1.5">
                  <Link to="/" onClick={() => setMenuOpen(false)} className="block py-3 px-4 text-sm font-semibold tracking-wide capitalize text-[#B8A4FF] hover:text-[#5B3FD6] hover:bg-[#1A1A22] rounded-lg transition-all">Home</Link>
                  {categories.map((cat) => (
                    <div key={cat.name}>
                      <button onClick={() => setMobileExpanded(mobileExpanded === cat.name ? null : cat.name)}
                        className="w-full flex items-center justify-between py-3 px-4 text-sm font-semibold tracking-wide capitalize text-[#B8A4FF] hover:bg-[#1A1A22] rounded-lg transition-all">
                        {cat.name} <ChevronDown size={14} className={`transition-transform duration-300 ${mobileExpanded === cat.name ? "rotate-180 text-[#5B3FD6]" : ""}`} />
                      </button>
                      <AnimatePresence>
                        {mobileExpanded === cat.name && (
                          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                            <div className="pl-6 pb-2 pt-1 border-l-2 border-[rgba(212,175,55,0.2)] ml-4 mt-1 space-y-1">
                              {getProducts(cat).map((p) => (
                                <Link key={p.id} to={`/products/${p.handle}`} onClick={() => setMenuOpen(false)} className="block py-2 px-2 text-[12px] font-medium text-[#F4F1FF] hover:text-white truncate">{p.title}</Link>
                              ))}
                              {getProducts(cat).length === 0 && <p className="py-2 px-2 text-[12px] text-[#F4F1FF] italic">Curating collection...</p>}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                  <Link to="/contact" onClick={() => setMenuOpen(false)} className="block py-3 px-4 text-sm font-semibold tracking-wide capitalize text-[#B8A4FF] hover:text-[#5B3FD6] hover:bg-[#1A1A22] rounded-lg transition-all">Contact</Link>
                  <div className="h-px bg-[rgba(212,175,55,0.15)] my-5" />
                  <Link to={isLoggedIn ? "/account" : "/login"} onClick={() => setMenuOpen(false)} className="block py-3 px-4 text-sm font-semibold tracking-wide capitalize text-[#B8A4FF] hover:text-[#5B3FD6] hover:bg-[#1A1A22] rounded-lg transition-all">{isLoggedIn ? "My Account" : "Login / Register"}</Link>
                </nav>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Search */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.3 }} className="fixed inset-0 bg-[#140F2D]/95 backdrop-blur-xl z-[200] flex items-start justify-center pt-[20vh]" onClick={() => setSearchOpen(false)}>
            <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} onClick={(e) => e.stopPropagation()} className="w-full max-w-xl px-6 relative">
              <Search size={24} className="absolute left-6 top-4 text-[#D4AF37]" />
              <input type="text" placeholder="Search for divine artifacts..." autoFocus className="w-full bg-transparent border-b-2 border-[rgba(212,175,55,0.3)] text-[#F4F1FF] text-xl py-4 pl-12 outline-none placeholder:text-[#B8A4FF] placeholder:font-light focus:border-[#D4AF37] transition-colors" />
              <button onClick={() => setSearchOpen(false)} className="absolute right-6 top-4 text-[#B8A4FF] hover:text-[#F4F1FF]">
                <X size={24} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
