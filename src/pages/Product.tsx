import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Star, Zap } from "lucide-react";
import { getAllProducts } from "@/lib/api";
import { getAverageRating } from "@/lib/reviews";
import type { ShopifyProduct } from "@/lib/shopify";

const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;

export default function Product() {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("default");

  useEffect(() => {
    getAllProducts(50).then((p) => { setProducts(p); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  const sorted = [...products].sort((a, b) => {
    const pA = parseFloat(a.priceRange.minVariantPrice.amount);
    const pB = parseFloat(b.priceRange.minVariantPrice.amount);
    if (sortBy === "price-low") return pA - pB;
    if (sortBy === "price-high") return pB - pA;
    if (sortBy === "name") return a.title.localeCompare(b.title);
    return 0;
  });

  function buyNow(product: ShopifyProduct) {
    const variantId = product.variants.edges[0]?.node.id.replace("gid://shopify/ProductVariant/", "");
    if (variantId) window.open(`https://${domain}/cart/${variantId}:1`, "_blank");
  }

  if (loading) return (
    <div className="pt-[120px] pb-24 min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#5B3FD6] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="pt-[110px] pb-24 px-4 md:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-2xl md:text-4xl font-bold text-[#F4F1FF]">All Products</h1>
        <p className="text-[#8B7355] text-sm mt-1">Explore our sacred collection</p>
      </div>

      <div className="flex justify-end mb-6">
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}
          className="bg-[#1A1A22] border border-black/10 rounded-lg px-3 py-2 text-[#B8A4FF] text-sm outline-none focus:border-[#5B3FD6]">
          <option value="default">Sort: Default</option>
          <option value="price-low">Price: Low to High</option>
          <option value="price-high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
        {sorted.map((product, i) => {
          const image = product.images.edges[0]?.node.url;
          const price = parseFloat(product.priceRange.minVariantPrice.amount);
          const compare = product.compareAtPriceRange?.minVariantPrice ? parseFloat(product.compareAtPriceRange.minVariantPrice.amount) : null;
          const discount = compare && compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
          const rating = getAverageRating(product.handle);

          return (
            <motion.div key={product.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}
              className="group bg-[#1A1A22] rounded-2xl border border-black/[0.04] overflow-hidden hover:shadow-md transition-all">
              <Link to={`/products/${product.handle}`} className="block">
                <div className="aspect-square overflow-hidden relative bg-[#1A1A22]">
                  {image && <img src={image} alt={product.title} className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-400" />}
                  {discount > 0 && <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#5B3FD6] text-white text-[9px] font-bold rounded-full">{discount}% OFF</span>}
                </div>
                <div className="p-3">
                  <h3 className="text-[#F4F1FF] text-xs md:text-sm font-medium line-clamp-2 mb-1 group-hover:text-[#5B3FD6] transition-colors">{product.title}</h3>
                  {rating.count > 0 && (
                    <div className="flex items-center gap-0.5 mb-1">
                      {[...Array(5)].map((_, j) => <Star key={j} size={9} className={j < Math.round(rating.avg) ? "fill-[#5B3FD6] text-[#5B3FD6]" : "text-[#E8DDD0]"} />)}
                      <span className="text-[9px] text-[#B8A08A] ml-1">({rating.count})</span>
                    </div>
                  )}
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[#F4F1FF] font-bold text-sm">₹{price.toLocaleString()}</span>
                    {compare && compare > price && <span className="text-[#B8A08A] text-[10px] line-through">₹{compare.toLocaleString()}</span>}
                  </div>
                </div>
              </Link>
              <div className="px-3 pb-3">
                <button onClick={() => buyNow(product)}
                  className="w-full py-2 bg-[#5B3FD6] text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#5B3FD6] transition-colors">
                  <Zap size={11} /> Buy Now
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
