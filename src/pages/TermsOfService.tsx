import { motion } from "framer-motion";

export default function TermsOfService() {
  return (
    <div className="pt-[110px] pb-24 px-4 md:px-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-2 font-medium">Legal</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#F4F1FF] mb-2">Terms of Service</h1>
          <p className="text-[#8B7355] text-sm">Website: astrocelestia.in &nbsp;·&nbsp; Last updated: December 2024</p>
        </div>

        {/* Intro */}
        <div className="p-5 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/10 mb-10">
          <p className="text-[#B8A4FF] text-sm leading-relaxed">
            Welcome to Astro Celestia. These Terms of Service ("Terms") govern your access to and use of the Astro Celestia website, mobile applications, and all astrological services, consultations, and products provided by us. By accessing or using our platform, you agree to be bound by these Terms. If you do not agree, please do not use our services.
          </p>
        </div>

        <div className="space-y-8">

          {/* Section 1 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">1. Nature of Services and Astrological Disclaimer</h2>
            <p className="text-[#8B7355] text-xs mb-4">Please read this section carefully before using our services.</p>
            <div className="space-y-3">
              {[
                { label: "Guidance, Not Guarantee", text: "Astrology is a guiding science based on ancient traditions, planetary positions, and individual belief systems. The astrological predictions, consultations, and remedies provided by Astro Celestia are meant for spiritual guidance and entertainment purposes only. We do not guarantee specific outcomes or results." },
                { label: "Not Professional Advice", text: "Our services do not replace and should not be construed as professional medical, legal, financial, or psychological advice. If you are facing serious health, mental, or financial issues, please consult a certified professional in that specific field. Astro Celestia holds no responsibility for the actions you take based on our readings." },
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
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">2. Eligibility</h2>
            <div className="space-y-2.5">
              {[
                "You must be at least 18 years old to use this website and purchase our services.",
                "By using Astro Celestia, you represent and warrant that you have the legal capacity to enter into a binding contract and that all information you submit is accurate and truthful.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">3. User Accounts and Privacy</h2>
            <div className="space-y-2.5">
              {[
                "To access certain features (such as booking consultations or viewing reports), you may need to register an account.",
                "You are responsible for maintaining the confidentiality of your account credentials. You agree to accept responsibility for all activities that occur under your account.",
                "Your personal information is handled in accordance with our Privacy Policy.",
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
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">4. Payments, Pricing, and Billing</h2>
            <div className="space-y-2.5">
              {[
                "All prices for consultations, reports, and physical products are listed in Indian Rupees (INR) and are subject to change without prior notice.",
                "Payment must be made in full before a consultation is confirmed, a report is generated, or a product is dispatched.",
                "We use secure third-party payment gateways. We do not store your complete credit/debit card details on our servers.",
                "For rules regarding refunds and cancellations, please refer to our Return and Refund Policy.",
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
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">5. Intellectual Property Rights</h2>
            <div className="space-y-2.5">
              {[
                "All content on this website, including but not limited to text, graphics, logos, images, audio clips, video clips, digital downloads, and software, is the property of Astro Celestia and is protected by Indian and international copyright laws.",
                "You may not reproduce, distribute, duplicate, copy, or exploit any part of our website or services for commercial purposes without our express written consent.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 6 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">6. Limitation of Liability</h2>
            <p className="text-[#B8A4FF] text-sm leading-relaxed">
              To the fullest extent permitted by applicable law, Astro Celestia, its founders, astrologers, and employees shall not be liable for any direct, indirect, incidental, consequential, or punitive damages arising out of your use of, or inability to use, our website, services, or products.
            </p>
          </div>

          {/* Section 7 */}
          <div className="border-b border-black/[0.05] pb-8">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">7. Governing Law and Dispute Resolution</h2>
            <div className="space-y-2.5">
              {[
                "These Terms shall be governed by and constructed in accordance with the laws of India.",
                "Any disputes arising out of or related to these Terms, our services, or products shall be subject to the exclusive jurisdiction of the courts located in Charkhi Dadri, Haryana.",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                  <p className="text-[#B8A4FF] text-sm leading-relaxed">{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 8 */}
          <div className="pb-4">
            <h2 className="text-base font-bold text-[#F4F1FF] mb-4">8. Changes to These Terms</h2>
            <p className="text-[#B8A4FF] text-sm leading-relaxed">
              We reserve the right to modify or replace these Terms at any time. Any changes will be posted on this page with an updated "Effective Date." Your continued use of the website after any such changes constitutes your acceptance of the new Terms.
            </p>
          </div>

        </div>

        {/* Contact */}
        <div className="mt-10 p-5 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/10 text-center">
          <p className="text-[#B8A4FF] text-sm font-medium mb-1">Questions? Contact us</p>
          <p className="text-[#5B3FD6] font-semibold text-sm">astrocelestiasupport@gmail.com</p>
          <p className="text-[#5B3FD6] font-semibold text-sm">+91-9729620891</p>
        </div>
      </motion.div>
    </div>
  );
}
