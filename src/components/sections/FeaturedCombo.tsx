import { useState, useEffect } from "react";
import { Star, Flame, Shield, Truck, RefreshCw, Award, ShoppingBag, Clock } from "lucide-react";
import { getProductByHandle } from "@/lib/api";
import type { ShopifyProduct } from "@/lib/shopify";

const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;

export default function FeaturedCombo() {
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [imgUrl, setImgUrl] = useState("/images/Slide 2 .png"); // Fallback image

  useEffect(() => {
    // Try to fetch the product to get the real variant ID for the cart
    getProductByHandle("money-attraction-pyrite-pyramid-pyrite-bracelet-combo")
      .then(p => { 
        if (p) {
          setProduct(p);
          if (p.images.edges.length > 0) {
            setImgUrl(p.images.edges[0].node.url);
          }
        } 
      })
      .catch(() => {});
  }, []);

  const handleBuyNow = () => {
    if (product) {
      const vid = product.variants.edges[0]?.node.id.replace('gid://shopify/ProductVariant/', '');
      if (vid) window.open(`https://${domain}/cart/${vid}:1`, '_blank');
    } else {
      // Fallback
      window.location.href = `/collections`;
    }
  };

  return (
    <section className="py-20 bg-[#1A1A22] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        
        {/* Decorative heading */}
        <div className="text-center mb-12">
           <span className="section-label mb-4">✦ Special Offer ✦</span>
           <h2 className="text-3xl md:text-4xl font-bold text-[#F4F1FF] mt-4 font-cinzel">
              Featured <span className="gold-gradient-text">Combo</span>
           </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center bg-[var(--cream)] border border-[rgba(212,175,55,0.2)] rounded-[2rem] overflow-hidden p-6 lg:p-10 shadow-sm relative transition-all duration-300 hover:shadow-xl hover:border-[rgba(212,175,55,0.4)]">
          
          {/* Badge */}
          <div className="absolute top-8 left-8 z-10">
            <span className="px-4 py-1.5 bg-gradient-to-r from-[#5B3FD6] to-[#B8A4FF] text-white text-[10px] md:text-xs font-bold rounded-sm tracking-widest uppercase shadow-md">
              37% OFF
            </span>
          </div>

          {/* Left: Image */}
          <div className="w-full lg:w-1/2 bg-[#F8F5F2] rounded-2xl overflow-hidden aspect-square flex items-center justify-center relative group">
            <img 
              src={imgUrl} 
              alt="Money Attraction Pyrite Pyramid & Pyrite Bracelet Combo" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              onError={(e) => { e.currentTarget.src = "/images/Slide 2 .png"; }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#F4F1FF] leading-tight mb-4">
              Money Attraction Pyrite Pyramid & Pyrite Bracelet Combo
            </h2>
            
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1 bg-[#1A1A22] px-2 py-0.5 rounded border border-[#5B3FD6]/20">
                <span className="text-[#5B3FD6] font-bold text-sm">4.3</span>
                <Star size={12} className="fill-[#5B3FD6] text-[#5B3FD6]" />
              </div>
              <span className="text-[#B8A4FF] text-sm">12 Reviews</span>
              <span className="text-[#B8A4FF] text-sm">•</span>
              <span className="text-green-500 font-medium text-sm flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500 block"></span> In Stock
              </span>
            </div>

            {/* Price Box */}
            <div className="w-full bg-[#1A1A22] border border-[#5B3FD6]/10 rounded-xl p-5 mb-5 shadow-sm">
              <div className="flex items-end gap-3 mb-1">
                <span className="text-3xl font-bold text-[#F4F1FF]">₹2,699</span>
                <span className="text-lg text-[#B8A4FF] line-through mb-1">₹4,299</span>
                <span className="text-[10px] text-[#5B3FD6] font-bold uppercase tracking-widest mb-1.5 bg-[#5B3FD6]/10 px-2 py-1 rounded">37% off</span>
              </div>
              <p className="text-green-600 text-sm font-medium">You save ₹1,600</p>
              <p className="text-[#B8A4FF] text-xs mt-1">Inclusive of all taxes</p>
            </div>

            {/* Scarcity Banner */}
            <div className="w-full bg-[#FFF4F0] border border-[#5B3FD6]/20 rounded-lg p-3 flex items-center gap-2.5 mb-6">
              <Flame size={18} className="text-[#5B3FD6]" />
              <span className="text-[#5B3FD6] text-[13px] font-medium tracking-wide">Sale is live only for 3 days — Grab yours before it ends!</span>
            </div>

            {/* Buy Now Button */}
            <button 
              onClick={handleBuyNow}
              className="btn-premium w-full py-4 bg-gradient-to-r from-[#5B3FD6] to-[#B8A4FF] text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 mb-6 shadow-lg hover:shadow-2xl transition-all duration-300 group/btn"
            >
              <ShoppingBag size={20} className="group-hover/btn:scale-110 group-hover/btn:-rotate-12 transition-transform duration-300" />
              Buy Now
            </button>

            {/* Delivery */}
            <div className="w-full flex items-center gap-2 text-[#B8A4FF] text-sm mb-6 pb-6 border-b border-[rgba(212,175,55,0.1)]">
              <Clock size={16} />
              <span>Estimated delivery: <span className="font-semibold text-[#F4F1FF]">3-5 business days</span></span>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 w-full">
              {[
                { icon: Shield, text: "100% Authentic" },
                { icon: Truck, text: "Free Delivery" },
                { icon: RefreshCw, text: "7-Day Return" },
                { icon: Award, text: "Lab Certified" }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center justify-center text-center p-2.5 bg-[#1A1A22] border border-[rgba(212,175,55,0.15)] rounded-xl hover:border-[#5B3FD6]/30 transition-colors">
                  <item.icon size={20} className="text-[#D4AF37] mb-2" strokeWidth={1.5} />
                  <span className="text-[9px] md:text-[10px] text-[#B8A4FF] font-medium leading-tight uppercase tracking-wider">{item.text}</span>
                </div>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
