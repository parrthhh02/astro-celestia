import { Link, useLocation } from "react-router-dom";
import { Home, Grid3X3, Search, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function MobileBottomNav() {
  const location = useLocation();
  const { isLoggedIn } = useAuth();

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Grid3X3, label: "Shop", href: "/products" },
    { icon: Search, label: "Search", href: "#" },
    { icon: User, label: "Profile", href: isLoggedIn ? "/account" : "/login" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[80] lg:hidden">
      <div className="absolute inset-0 bg-[#1A1A22]/95 backdrop-blur-md border-t border-black/5" />
      <div className="relative flex items-center justify-around py-2.5 px-2 safe-area-bottom">
        {navItems.map(({ icon: Icon, label, href }) => {
          const isActive = location.pathname === href;
          return (
            <Link key={label} to={href} className={`flex flex-col items-center gap-0.5 py-1 px-4 transition-colors ${isActive ? "text-[#5B3FD6]" : "text-[#B8A4FF]/80"}`}>
              <Icon size={20} strokeWidth={isActive ? 2 : 1.5} />
              <span className="text-[9px]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
