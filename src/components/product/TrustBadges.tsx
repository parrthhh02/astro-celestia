import { Shield, Truck, RotateCcw, Lock, Sparkles, Award } from "lucide-react";

const badges = [
  { icon: Shield, label: "100% Authentic", sub: "Genuine Products" },
  { icon: Truck, label: "Free Delivery", sub: "Pan India" },
  { icon: Lock, label: "Secure Payment", sub: "SSL Encrypted" },
  { icon: RotateCcw, label: "7-Day Return", sub: "Easy Refund" },
  { icon: Sparkles, label: "Energised", sub: "Ritually Charged" },
  { icon: Award, label: "Lab Certified", sub: "Govt Approved" },
];

export default function TrustBadges() {
  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-2 mt-6">
      {badges.map(({ icon: Icon, label, sub }) => (
        <div
          key={label}
          className="flex flex-col items-center text-center p-3 md:p-4 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/[0.04] hover:border-[#5B3FD6]/15 transition-all duration-300"
        >
          <div className="w-8 h-8 rounded-lg bg-[#5B3FD6]/[0.06] flex items-center justify-center mb-2">
            <Icon size={14} className="text-[#5B3FD6]" strokeWidth={1.5} />
          </div>
          <p className="text-[#F4F1FF]/80 text-[10px] font-medium leading-tight">{label}</p>
          <p className="text-[#F4F1FF]/90 text-[9px] mt-0.5">{sub}</p>
        </div>
      ))}
    </div>
  );
}
