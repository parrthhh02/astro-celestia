import { motion } from "framer-motion";

const sections = [
  {
    title: "1. Information We Collect",
    content: [
      {
        subtitle: "Personal Data",
        text: "Personally identifiable information, such as your name, date of birth, time of birth, place of birth (for astrological calculations), shipping address, email address, and telephone number that you voluntarily give to us when you register or inquire about our services.",
      },
      {
        subtitle: "Financial Data",
        text: "Financial information, such as data related to your payment method (e.g., valid credit card number, card brand, expiration date) that we may collect when you purchase, order, or request information about our services. All payment data is handled securely by our payment gateways.",
      },
      {
        subtitle: "Derivative Data",
        text: "Information our servers automatically collect when you access the site, such as your IP address, your browser type, your operating system, your access times, and the pages you have viewed directly before and after accessing the Site.",
      },
    ],
  },
  {
    title: "2. How We Use Your Information",
    items: [
      "Generate personalized astrological charts, readings, and reports.",
      "Process transactions, manage orders, and send order confirmations.",
      "Respond to your customer service requests and support needs.",
      "Send you promotional emails, newsletters, and updates regarding our services (you can opt-out at any time).",
      "Improve our website functionality, user experience, and service offerings.",
    ],
  },
  {
    title: "3. Disclosure of Your Information",
    content: [
      {
        subtitle: "By Law or to Protect Rights",
        text: "If we believe the release of information about you is necessary to respond to legal process, to investigate or remedy potential violations of our policies, or to protect the rights, property, and safety of others.",
      },
      {
        subtitle: "Third-Party Service Providers",
        text: "We may share your information with third parties that perform services for us or on our behalf, including payment processing, data analysis, email delivery, hosting services, and customer service.",
      },
    ],
  },
  {
    title: "4. Security of Your Information",
    text: "We use administrative, technical, and physical security measures to help protect your personal information. While we have taken reasonable steps to secure the personal information you provide to us, please be aware that despite our efforts, no security measures are perfect or impenetrable, and no method of data transmission can be guaranteed against any interception or other type of misuse.",
  },
  {
    title: "5. Use of Cookies",
    text: "We may use cookies, web beacons, tracking pixels, and other tracking technologies on our website to help customize the Site and improve your experience. You can choose to accept or decline cookies through your browser settings.",
  },
  {
    title: "6. Your Rights",
    items: [
      "Access the personal information we hold about you.",
      "Request correction or deletion of your personal data.",
      "Withdraw your consent for us to process your data at any time.",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="pt-[110px] pb-24 px-4 md:px-8 max-w-3xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header */}
        <div className="mb-10">
          <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-2 font-medium">Legal</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#F4F1FF] mb-2">Privacy Policy</h1>
          <p className="text-[#8B7355] text-sm">Website: astrocelestia.in &nbsp;·&nbsp; Last updated: December 2024</p>
        </div>

        {/* Intro */}
        <div className="p-5 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/10 mb-10">
          <p className="text-[#B8A4FF] text-sm leading-relaxed">
            Welcome to Astro Celestia. We value your trust and are committed to protecting your personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our astrological services.
          </p>
          <p className="text-[#8B7355] text-xs mt-3">
            Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
          </p>
        </div>

        {/* Sections */}
        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title} className="border-b border-black/[0.05] pb-8 last:border-0">
              <h2 className="text-base font-bold text-[#F4F1FF] mb-4">{section.title}</h2>

              {/* Plain text */}
              {"text" in section && (
                <p className="text-[#B8A4FF] text-sm leading-relaxed">{section.text}</p>
              )}

              {/* Bullet items */}
              {"items" in section && (
                <ul className="space-y-2">
                  {section.items!.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#B8A4FF]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#5B3FD6] mt-1.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}

              {/* Sub-sections */}
              {"content" in section && (
                <div className="space-y-4">
                  {section.content!.map((sub) => (
                    <div key={sub.subtitle} className="pl-4 border-l-2 border-[#5B3FD6]/20">
                      <p className="text-[#F4F1FF] text-sm font-semibold mb-1">{sub.subtitle}</p>
                      <p className="text-[#B8A4FF] text-sm leading-relaxed">{sub.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
