import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Clock, ArrowRight, Tag } from "lucide-react";
import { blogs } from "@/data/content";
import { getAllProducts } from "@/lib/api";
import type { ShopifyProduct } from "@/lib/shopify";

export default function Blog() {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);

  useEffect(() => { getAllProducts(6).then(setProducts).catch(() => {}); }, []);

  return (
    <div className="min-h-screen page-bg pt-[88px]">

      {/* Hero */}
      <div className="bg-gradient-to-b from-[#FFF5EC] to-[#FFFDF9] px-4 md:px-8 py-14 text-center">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <p className="text-[#5B3FD6] text-[10px] tracking-[0.35em] uppercase mb-2 font-medium">Knowledge & Wisdom</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[#F4F1FF] mb-3">Spiritual Insights</h1>
          <p className="text-[#8B7355] text-sm max-w-md mx-auto">Explore the ancient wisdom behind our products — from Pyrite to Karungali, crystals to Yantras.</p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-8 pb-24">

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {blogs.map((blog, i) => (
            <motion.div
              key={blog.slug}
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
            >
              <Link to={`/blog/${blog.slug}`} className="group block bg-[#1A1A22] rounded-2xl overflow-hidden border border-black/[0.05] hover:shadow-lg hover:border-[#5B3FD6]/20 transition-all duration-300">
                <div className="aspect-[16/10] overflow-hidden relative bg-[#1A1A22]">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#1A1A22]/90 backdrop-blur-sm text-[#5B3FD6] text-[10px] font-semibold rounded-full border border-[#5B3FD6]/20">
                      <Tag size={9} /> {blog.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[11px] text-[#B8A08A]">{blog.date}</span>
                    <span className="w-1 h-1 rounded-full bg-[#E8DDD0]" />
                    <span className="text-[11px] text-[#B8A08A] flex items-center gap-1"><Clock size={10} /> 5 min read</span>
                  </div>
                  <h3 className="font-bold text-[#F4F1FF] text-sm mb-2 group-hover:text-[#5B3FD6] transition-colors line-clamp-2 leading-snug">{blog.title}</h3>
                  <p className="text-xs text-[#8B7355] line-clamp-2 leading-relaxed mb-4">{blog.excerpt}</p>
                  <div className="flex items-center gap-1.5 text-[#5B3FD6] text-xs font-semibold">
                    Read More <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Featured Products from Shopify */}
        {products.length > 0 && (
          <div>
            <div className="text-center mb-8">
              <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-1.5 font-medium">Shop the Collection</p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#F4F1FF]">Products We Write About</h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
              {products.map((product, i) => {
                const img = product.images.edges[0]?.node.url;
                const price = parseFloat(product.priceRange.minVariantPrice.amount);
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link to={`/products/${product.handle}`} className="group block bg-[#1A1A22] rounded-xl border border-black/[0.04] overflow-hidden hover:shadow-md hover:border-[#5B3FD6]/20 transition-all duration-300">
                      <div className="aspect-square overflow-hidden bg-[#1A1A22]">
                        {img && <img src={img} alt={product.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-400" loading="lazy" />}
                      </div>
                      <div className="p-2.5">
                        <p className="text-[#F4F1FF] text-[11px] font-medium line-clamp-2 mb-1 group-hover:text-[#5B3FD6] transition-colors">{product.title}</p>
                        <p className="text-[#5B3FD6] text-xs font-bold">₹{price.toLocaleString()}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
            <div className="text-center mt-8">
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 bg-[#5B3FD6] text-white rounded-full text-sm font-semibold hover:bg-[#5B3FD6] transition-colors">
                View All Products <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
