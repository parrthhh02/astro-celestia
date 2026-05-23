import { motion } from "framer-motion";

export default function ShippingPolicy() {
  return (
    <div className="pt-[110px] pb-24 px-4 md:px-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-2 font-medium">Legal</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#F4F1FF] mb-2">Shipping & Delivery Policy</h1>
          <p className="text-[#8B7355] text-sm">Website: astrocelestia.in &nbsp;·&nbsp; Last updated: December 2024</p>
        </div>

        {/* Intro */}
        <div className="p-5 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/10 mb-10">
          <p className="text-[#B8A4FF] text-sm leading-relaxed">
            At Astro Celestia, we are dedicated to delivering our astrological services and spiritual products to you in a timely and secure manner. This Shipping and Delivery Policy outlines the delivery processes for both our digital services and physical products.
          </p>
        </div>

        <div className="space-y-8">

          {/* Section 1 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">1. Delivery of Digital Services</h2>
            <p className="text-[#8B7355] text-xs mb-4">This section applies to digital products such as personalized Kundli reports, matchmaking reports, tarot readings, and online consultation details.</p>
            <div className="space-y-3">
              {[
                { label: "Automated Reports", text: "Instantly generated reports will be available for download immediately after successful payment and will also be sent to your registered email address." },
                { label: "Personalized/Manual Reports", text: "Detailed reports analyzed manually by our astrologers will be delivered to your registered email ID or WhatsApp within 24 to 48 business hours of order confirmation." },
                { label: "Consultations", text: "Booking confirmations and links for online sessions (Zoom/Google Meet/Audio Call) will be sent via email/WhatsApp immediately after booking." },
                { label: "No Shipping Fees", text: "There are absolutely no shipping or delivery charges for digital products and online services." },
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
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">2. Shipping of Physical Products</h2>
            <p className="text-[#8B7355] text-xs mb-4">This section applies to physical items such as Gemstones, Yantras, Rudraksha, and Puja items ordered through our website.</p>
            <div className="space-y-3">
              {[
                { label: "Processing Time", text: "All physical orders are processed and dispatched within 1 to 3 business days." },
                { label: "Abhimantrit Products", text: "If you order an \"Abhimantrit\" (energized) product, please allow an additional 1 to 2 days for processing, as our Pandits perform specific rituals before dispatching it to you." },
                { label: "Estimated Delivery — Metro Cities", text: "3 to 5 business days after dispatch." },
                { label: "Estimated Delivery — Rest of India", text: "5 to 7 business days after dispatch." },
                { label: "Shipping Partners", text: "We use premium and reliable courier services (such as BlueDart, Delhivery, Expressbees, or India Post) to ensure your sacred items reach you safely." },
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
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">3. Shipping Charges</h2>
            <div className="space-y-2.5">
              {[
                "Standard Shipping: A flat shipping rate of ₹99 applies to all physical orders under ₹999.",
                "Free Shipping: We offer free shipping across India on all physical product orders valued above ₹999.",
                "Shipping charges will be clearly displayed at checkout before you complete your payment.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">4. Order Tracking</h2>
            <div className="space-y-2.5">
              {[
                "Once your physical order is dispatched, you will receive a shipping confirmation email and SMS containing your tracking number (AWB) and a link to track your package in real-time.",
                "You can also track your order status by logging into your Astro Celestia account.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 5 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">5. International Shipping</h2>
            <div className="space-y-2.5">
              {[
                "Currently, physical products are shipped only within India.",
                "However, our Digital Services and Online Consultations are available to clients worldwide.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6 */}
          <div className="pb-4">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">6. Delayed or Lost Packages</h2>
            <div className="space-y-2.5">
              {[
                "While we strive to ensure timely delivery, external factors (like extreme weather, strikes, or remote locations) may occasionally cause delays.",
                "If your tracking status shows delivered but you haven't received the package, or if your package is significantly delayed, please contact our support team within 48 hours so we can resolve the issue with our courier partners.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Contact */}
        <div className="mt-10 p-5 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/10 text-center">
          <p className="text-[#B8A4FF] text-sm font-medium mb-1">Need help? Contact us</p>
          <p className="text-[#5B3FD6] font-semibold text-sm">astrocelestiasupport@gmail.com</p>
          <p className="text-[#5B3FD6] font-semibold text-sm">+91-9729620891</p>
        </div>
      </motion.div>
    </div>
  );
}
