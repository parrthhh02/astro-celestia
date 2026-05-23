import { motion } from "framer-motion";
import { Shield, FlaskConical, Truck, Lock, Sparkles, Headphones } from "lucide-react";

const features = [
  { icon: Shield, title: "Govt Certified", desc: "Lab certification on every product" },
  { icon: FlaskConical, title: "Lab Tested", desc: "Rigorous quality testing" },
  { icon: Truck, title: "Free Shipping", desc: "Pan-India free delivery" },
  { icon: Lock, title: "Secure Payment", desc: "256-bit SSL encrypted" },
  { icon: Sparkles, title: "100% Authentic", desc: "Genuine spiritual products" },
  { icon: Headphones, title: "Expert Support", desc: "Personal guidance available" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-14 md:py-20 px-4 md:px-8 bg-[#1A1A22]">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <p className="text-[#E8732A] text-[10px] tracking-[0.3em] uppercase mb-1.5 font-medium">Our Promise</p>
          <h2 className="text-2xl md:text-3xl font-bold text-[#F4F1FF]">Why Choose Us</h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="bg-[#1A1A22] rounded-2xl p-5 md:p-6 text-center border border-black/[0.03] hover:shadow-md hover:border-[#E8732A]/10 transition-all duration-300"
            >
              <div className="w-11 h-11 mx-auto mb-3 rounded-xl bg-[#E8732A]/8 flex items-center justify-center">
                <Icon size={20} className="text-[#E8732A]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[#F4F1FF] font-semibold text-sm mb-1">{title}</h3>
              <p className="text-[#8B7355] text-[11px]">{desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
