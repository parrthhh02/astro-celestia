import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { getAllProducts } from "@/lib/api";
import type { ShopifyProduct } from "@/lib/shopify";

interface Props { currentHandle: string; }

export default function RelatedProducts({ currentHandle }: Props) {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);

  useEffect(() => {
    getAllProducts(12).then((all) => setProducts(all.filter((p) => p.handle !== currentHandle).slice(0, 4))).catch(() => {});
  }, [currentHandle]);

  if (!products.length) return null;

  return (
    <section className="mt-16 border-t border-black/5 pt-10">
      <div className="text-center mb-8">
        <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-1">You May Also Like</p>
        <h2 className="text-xl font-bold text-[#F4F1FF]">Related Products</h2>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product, i) => {
          const image = product.images.edges[0]?.node.url;
          const price = parseFloat(product.priceRange.minVariantPrice.amount);
          const compare = product.compareAtPriceRange?.minVariantPrice ? parseFloat(product.compareAtPriceRange.minVariantPrice.amount) : null;
          const off = compare && compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
          return (
            <motion.div key={product.id} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
              className="group bg-[#1A1A22] rounded-xl border border-black/[0.04] overflow-hidden hover:shadow-md transition-all">
              <Link to={`/products/${product.handle}`} className="block">
                <div className="aspect-square bg-white overflow-hidden relative">
                  {image && <img src={image} alt={product.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />}
                  {off > 0 && <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#5B3FD6] text-white text-[9px] font-bold rounded-full">{off}% OFF</span>}
                </div>
                <div className="p-3">
                  <h3 className="text-[#F4F1FF] text-xs font-medium line-clamp-2 mb-1 group-hover:text-[#5B3FD6] transition-colors">{product.title}</h3>
                  <div className="flex items-center gap-0.5 mb-1">
                    {[...Array(5)].map((_, j) => <Star key={j} size={8} className={j < 4 ? "fill-[#5B3FD6] text-[#5B3FD6]" : "text-[#E8DDD0]"} />)}
                  </div>
                  <span className="text-[#F4F1FF] font-bold text-sm">₹{price.toLocaleString()}</span>
                </div>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
