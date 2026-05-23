import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Truck, HelpCircle } from "lucide-react";
import ReviewSection from "@/components/reviews/ReviewSection";

interface Props {
  descriptionHtml: string;
  productHandle: string;
}

const tabs = ["Description", "Benefits", "Shipping", "Reviews", "FAQs"] as const;
type Tab = (typeof tabs)[number];

export default function ProductTabs({ descriptionHtml, productHandle }: Props) {
  const [active, setActive] = useState<Tab>("Description");

  return (
    <section className="mt-16 md:mt-24">
      <div className="flex gap-1 overflow-x-auto scrollbar-hide border-b border-[#140F2D]/[0.04] mb-8">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActive(tab)}
            className={`relative px-5 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
              active === tab ? "text-[#5B3FD6]" : "text-[#F4F1FF]/90 hover:text-[#F4F1FF]/80"
            }`}
          >
            {tab}
            {active === tab && (
              <motion.div
                layoutId="tab-underline"
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#5B3FD6]"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.2 }}
        >
          {active === "Description" && (
            <div
              className="text-[#F4F1FF]/80 text-sm leading-[1.9] max-w-3xl space-y-4 [&_ul]:space-y-2 [&_ul]:pl-4 [&_li]:relative [&_li]:pl-4 [&_li]:before:content-[''] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:top-[10px] [&_li]:before:w-1.5 [&_li]:before:h-1.5 [&_li]:before:rounded-full [&_li]:before:bg-[#5B3FD6]/30 [&_p]:mb-3 [&_strong]:text-[#F4F1FF]/90 [&_h1]:text-[#F4F1FF]/80 [&_h1]:text-lg [&_h1]:font-semibold [&_h1]:font-['Cinzel'] [&_h1]:mt-6 [&_h1]:mb-3 [&_h2]:text-[#F4F1FF]/80 [&_h2]:text-base [&_h2]:font-semibold [&_h2]:mt-6 [&_h2]:mb-3 [&_h3]:text-[#F4F1FF]/90 [&_h3]:text-sm [&_h3]:font-medium [&_h3]:mt-4 [&_h3]:mb-2 [&_a]:text-[#5B3FD6] [&_a]:underline"
              dangerouslySetInnerHTML={{ __html: descriptionHtml }}
            />
          )}

          {active === "Benefits" && (
            <div className="max-w-3xl space-y-3">
              {[
                "Attracts positive cosmic energy and spiritual vibrations",
                "Enhances meditation and mindfulness practice",
                "Provides protection from negative energies",
                "Balances chakras and promotes inner peace",
                "Improves focus, clarity, and mental strength",
                "Brings prosperity and good fortune",
              ].map((benefit, i) => (
                <div key={i} className="flex items-start gap-3 p-4 bg-[#1A1A22] border border-black/[0.04] rounded-xl">
                  <Sparkles size={14} className="text-[#5B3FD6] mt-0.5 flex-shrink-0" />
                  <p className="text-[#F4F1FF]/80 text-sm">{benefit}</p>
                </div>
              ))}
            </div>
          )}

          {active === "Shipping" && (
            <div className="max-w-2xl space-y-4">
              {[
                { title: "Free Shipping", desc: "On all orders above ₹999 across India" },
                { title: "Delivery Time", desc: "3-7 business days depending on location" },
                { title: "Secure Packaging", desc: "Premium box with protective wrapping" },
                { title: "Tracking", desc: "Real-time tracking via SMS & email" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-[#5B3FD6]/[0.06] border border-[#5B3FD6]/[0.08] flex items-center justify-center flex-shrink-0">
                    <Truck size={14} className="text-[#5B3FD6]" />
                  </div>
                  <div>
                    <p className="text-[#F4F1FF]/90 text-sm font-medium">{item.title}</p>
                    <p className="text-[#F4F1FF]/90 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {active === "Reviews" && <ReviewSection productHandle={productHandle} />}

          {active === "FAQs" && (
            <div className="max-w-2xl space-y-3">
              {[
                { q: "Is this product authentic?", a: "Yes, all our products are 100% authentic and come with lab certification." },
                { q: "How should I energise this product?", a: "Detailed energising instructions are included with every order." },
                { q: "Can I return this product?", a: "Yes, we offer a 7-day easy return and refund policy." },
                { q: "How long does delivery take?", a: "Standard delivery takes 3-7 business days across India." },
              ].map((faq, i) => (
                <div key={i} className="p-5 bg-[#1A1A22] border border-black/[0.04] rounded-xl">
                  <div className="flex items-start gap-3">
                    <HelpCircle size={14} className="text-[#5B3FD6] mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-[#F4F1FF]/90 text-sm font-medium mb-1.5">{faq.q}</p>
                      <p className="text-[#F4F1FF]/90 text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
