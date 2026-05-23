import { motion } from "framer-motion";

export default function RefundPolicy() {
  return (
    <div className="pt-[110px] pb-24 px-4 md:px-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-2 font-medium">Legal</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#F4F1FF] mb-2">Return & Refund Policy</h1>
          <p className="text-[#8B7355] text-sm">Website: astrocelestia.in &nbsp;·&nbsp; Last updated: December 2024</p>
        </div>

        {/* Intro */}
        <div className="p-5 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/10 mb-10">
          <p className="text-[#B8A4FF] text-sm leading-relaxed">
            At Astro Celestia, we strive to provide the most accurate astrological insights, remedies, and high-quality products. We understand that situations may arise where you need to cancel a service or return a product. Please read our Return and Refund Policy carefully to understand your rights and our processes.
          </p>
        </div>

        <div className="space-y-8">

          {/* Section 1 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">1. Digital Services & Consultations</h2>
            <p className="text-[#8B7355] text-xs mb-4">This includes personalized astrology reports, matchmaking, kundli generation, and live audio/video consultations.</p>
            <div className="space-y-3">
              {[
                { label: "Cancellations by You", text: "If you cancel a booked consultation at least 24 hours before the scheduled time, you are eligible for a 100% refund. Cancellations made within 24 hours of the scheduled consultation will not be eligible for a refund." },
                { label: "Rescheduling", text: "You can reschedule your consultation up to 12 hours before the appointment time without any extra charges." },
                { label: "No-Shows", text: "If you fail to join the scheduled consultation without prior notice, no refund will be issued." },
                { label: "Digital Reports", text: "Once a personalized digital report (PDF/Email) has been processed and sent to you, it is non-refundable, as the service has already been consumed." },
                { label: "Dissatisfaction", text: "Astrology is a guiding science, and interpretations may vary. We do not offer refunds if you disagree with the astrological reading or if a suggested remedy does not yield the expected results." },
              ].map((item) => (
                <div key={item.label} className="pl-4 border-l-2 border-[#5B3FD6]/20">
                  <p className="text-[#F4F1FF] text-sm font-semibold mb-0.5">{item.label}</p>
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">2. Physical Products</h2>
            <p className="text-[#8B7355] text-xs mb-4">If you purchase physical items from us (such as Gemstones, Yantras, Rudraksha, etc.), the following policy applies:</p>
            <div className="space-y-3">
              {[
                { label: "Damaged or Incorrect Items", text: "If you receive a damaged, defective, or incorrect product, you must notify us within 48 hours of delivery. We highly recommend recording an unboxing video when you receive the package — this will help us process your replacement or refund quickly." },
                { label: "Return Conditions", text: "The item must be unused, in its original packaging, and with all tags/certificates intact." },
                { label: "Non-Returnable Items", text: "Customized or energized (Abhimantrit) products specifically made for you cannot be returned or refunded unless they arrived damaged." },
              ].map((item) => (
                <div key={item.label} className="pl-4 border-l-2 border-[#5B3FD6]/20">
                  <p className="text-[#F4F1FF] text-sm font-semibold mb-0.5">{item.label}</p>
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">3. How to Request a Refund or Return</h2>
            <div className="space-y-2.5">
              {[
                "Email our support team at astrocelestiasupport@gmail.com or call us at +91-9729620891.",
                "Provide your Order ID / Booking ID, full name, and registered mobile number.",
                "Clearly state the reason for cancellation or return (attach unboxing photos/videos if it is a physical product issue).",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="w-5 h-5 rounded-full bg-[#5B3FD6] text-white text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">{i + 1}</span>
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4 */}
          <div className="pb-4">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">4. Refund Processing Time</h2>
            <div className="space-y-2.5">
              {[
                "Once your cancellation or return request is approved, we will initiate the refund.",
                "Refunds will be credited back to the original payment method (Credit Card, UPI, Bank Account, etc.).",
                "Please allow 5 to 7 business days for the refunded amount to reflect in your account, depending on your bank or payment provider.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </motion.div>
    </div>
  );
}
