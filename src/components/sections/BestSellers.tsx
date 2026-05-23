import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, ShoppingBag, Shield, Award, Truck, RefreshCw, Sparkles } from "lucide-react";
import { getAllProducts } from "@/lib/api";
import { getAverageRating } from "@/lib/reviews";
import type { ShopifyProduct } from "@/lib/shopify";

const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;

const trustItems = [
  { icon: Shield, text: "100% Lab Certified" },
  { icon: Award, text: "Govt Approved" },
  { icon: Truck, text: "Free Shipping ₹999+" },
  { icon: RefreshCw, text: "7-Day Easy Returns" },
  { icon: Shield, text: "Authentic & Natural" },
  { icon: Award, text: "10,000+ Happy Customers" },
  { icon: Truck, text: "Pan India Delivery" },
  { icon: RefreshCw, text: "Secure Payments" },
];

export default function BestSellers() {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const doubled = [...trustItems, ...trustItems];

  useEffect(() => { getAllProducts(50).then(setProducts).catch(() => { }); }, []);

  if (!products.length) return null;

  return (
    <>
      {/* Trust Marquee */}
      <div className="overflow-hidden bg-gradient-to-r from-[#5B3FD6] to-[#B8A4FF] border-b border-[rgba(212,175,55,0.2)] py-4 shadow-sm">
        <div className="flex animate-marquee will-change-transform">
          {doubled.map((item, i) => (
            <div key={i} className="trust-bar-item group">
              <item.icon size={16} className="text-white group-hover:scale-110 transition-transform" />
              <span className="text-white text-xs font-semibold tracking-wide uppercase">{item.text}</span>
              <Sparkles size={12} className="text-white/80 ml-6" />
            </div>
          ))}
        </div>
      </div>

      <section className="py-20 md:py-28 px-4 md:px-8 relative overflow-hidden bg-[var(--cream)]">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-[500px] bg-gradient-to-bl from-[rgba(212,175,55,0.05)] to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/2 h-[500px] bg-gradient-to-tr from-[rgba(91,63,214,0.03)] to-transparent pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-16"
          >
            <span className="section-label mb-4">✦ Exclusive Collection ✦</span>
            <h2 className="text-4xl md:text-5xl font-bold text-[#F4F1FF] mt-4 font-cinzel leading-tight">
              Divine <span className="gold-gradient-text">Offerings</span>
            </h2>
            <p className="text-[#B8A4FF] text-base mt-4 max-w-xl mx-auto font-light">
              Experience the power of authentic, lab-certified spiritual artifacts handpicked to elevate your journey.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {products.map((product) => {
              const img = product.images.edges[0]?.node.url;
              const price = parseFloat(product.priceRange.minVariantPrice.amount);
              const compare = product.compareAtPriceRange?.minVariantPrice
                ? parseFloat(product.compareAtPriceRange.minVariantPrice.amount) : null;
              const off = compare && compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
              const rating = getAverageRating(product.handle);
              const vid = product.variants.edges[0]?.node.id;

              return (
                <div key={product.id} className="product-card-item group bg-[#1A1A22] flex flex-col h-full">
                  <Link to={`/products/${product.handle}`} className="block relative overflow-hidden bg-white aspect-square">
                    {img && (
                      <img
                        src={img}
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        loading="lazy"
                        decoding="async"
                      />
                    )}
                    {/* Overlay Gradient on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {off > 0 && (
                      <span className="absolute top-4 left-4 px-3 py-1 bg-gradient-to-r from-[#5B3FD6] to-[#B8A4FF] text-white text-[10px] font-bold rounded-sm tracking-wider uppercase shadow-md">
                        {off}% OFF
                      </span>
                    )}

                    {/* Quick View Button - appears on hover */}
                    <div className="absolute bottom-4 left-0 w-full px-4 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <div className="w-full py-2.5 bg-[#1A1A22]/90 backdrop-blur text-center text-xs font-semibold text-[#F4F1FF] uppercase tracking-widest rounded shadow-sm hover:bg-[#1A1A22] transition-colors">
                        View Details
                      </div>
                    </div>
                  </Link>

                  <div className="p-3 sm:p-5 flex flex-col flex-grow">
                    {rating.count > 0 ? (
                      <div className="flex items-center gap-1 mb-2">
                        {[...Array(5)].map((_, j) => (
                          <Star key={j} size={10} className={`sm:w-3 sm:h-3 ${j < Math.round(rating.avg) ? "fill-[#D4AF37] text-[#D4AF37]" : "text-[#E5E0D8]"}`} />
                        ))}
                        <span className="text-[9px] sm:text-[10px] text-[#B8A4FF] ml-1 font-medium">({rating.count})</span>
                      </div>
                    ) : (
                      <div className="h-3 sm:h-4 mb-2" />
                    )}

                    <h3 className="text-[#F4F1FF] text-[13px] sm:text-sm md:text-base font-medium line-clamp-2 mb-3 group-hover:text-[#5B3FD6] transition-colors leading-snug">
                      {product.title}
                    </h3>

                    <div className="mt-auto pt-3 sm:pt-4 border-t border-[rgba(212,175,55,0.1)] flex items-center justify-between gap-1">
                      <div className="flex flex-col">
                        <span className="text-[#B8A4FF] text-[9px] sm:text-[10px] uppercase tracking-wider mb-0.5 hidden sm:block">Price</span>
                        <div className="flex flex-col sm:flex-row sm:items-baseline sm:gap-2">
                          <span className="text-[#F4F1FF] font-bold text-sm sm:text-lg">₹{price.toLocaleString()}</span>
                          {compare && compare > price && (
                            <span className="text-[#B8A4FF] text-[10px] sm:text-xs line-through">₹{compare.toLocaleString()}</span>
                          )}
                        </div>
                      </div>

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          const id = vid?.replace('gid://shopify/ProductVariant/', '');
                          if (id) window.open(`https://${domain}/cart/${id}:1`, '_blank');
                        }}
                        className="btn-premium px-4 py-2.5 rounded-md bg-gradient-to-r from-[#5B3FD6] to-[#B8A4FF] text-white flex items-center gap-2 font-bold text-[10px] sm:text-xs uppercase tracking-wider transition-all duration-300 group/btn"
                        title="Buy Now"
                      >
                        <ShoppingBag size={14} className="group-hover/btn:scale-110 group-hover/btn:-rotate-12 transition-transform duration-300" />
                        Buy Now
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center">
            <Link to="/collections" className="btn-outline-premium inline-flex items-center justify-center px-10 py-3.5 rounded-full font-semibold uppercase tracking-widest text-sm">
              View All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
