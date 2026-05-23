import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Heart, ChevronLeft, ChevronRight, Clock, Flame, X, Zap, Shield, Truck, RotateCcw, Award } from "lucide-react";
import { getProductByHandle } from "@/lib/api";
import { getAverageRating } from "@/lib/reviews";
import ProductTabs from "@/components/product/ProductTabs";
import RelatedProducts from "@/components/product/RelatedProducts";
import type { ShopifyProduct } from "@/lib/shopify";

const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;

export default function ProductDetail() {
  const { handle } = useParams<{ handle: string }>();
  const [product, setProduct] = useState<ShopifyProduct | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [ratingInfo, setRatingInfo] = useState({ avg: 0, count: 0 });
  const [imgZoom, setImgZoom] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  useEffect(() => {
    if (!handle) return;
    setLoading(true);
    setSelectedImage(0);
    setSelectedVariant(0);
    getProductByHandle(handle).then((p) => { setProduct(p); setLoading(false); }).catch(() => setLoading(false));
    setRatingInfo(getAverageRating(handle));
  }, [handle]);

  if (loading) return (
    <div className="pt-[120px] pb-24 min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-[#5B3FD6] border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!product) return (
    <div className="pt-[120px] pb-24 min-h-screen flex flex-col items-center justify-center gap-3">
      <p className="text-[#B8A4FF]">Product not found</p>
      <Link to="/products" className="text-[#5B3FD6] text-sm hover:underline">← Back to Products</Link>
    </div>
  );

  const images = product.images.edges.map((e) => e.node.url);
  const variants = product.variants.edges.map((e) => e.node);
  const currentVariant = variants[selectedVariant];
  const price = parseFloat(currentVariant.price.amount);
  const comparePrice = currentVariant.compareAtPrice ? parseFloat(currentVariant.compareAtPrice.amount) : null;
  const discount = comparePrice ? Math.round(((comparePrice - price) / comparePrice) * 100) : 0;
  const savings = comparePrice ? comparePrice - price : 0;

  function handleBuyNow() {
    const variantId = currentVariant.id.replace("gid://shopify/ProductVariant/", "");
    window.open(`https://${domain}/cart/${variantId}:1`, "_blank");
  }

  const badges = [
    { icon: Shield, label: "100% Authentic" },
    { icon: Truck, label: "Free Delivery" },
    { icon: RotateCcw, label: "7-Day Return" },
    { icon: Award, label: "Lab Certified" },
  ];

  return (
    <>
      <div className="pt-[100px] lg:pt-[110px] pb-24 lg:pb-12 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[11px] text-[#8B7355] mb-6">
          <Link to="/" className="hover:text-[#5B3FD6]">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#5B3FD6]">Products</Link>
          <span>/</span>
          <span className="text-[#B8A4FF] truncate max-w-[180px]">{product.title}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_1fr] gap-8 lg:gap-12">
          {/* LEFT: Gallery */}
          <div className="lg:sticky lg:top-[120px] lg:self-start space-y-3">
            <div className="aspect-square rounded-2xl overflow-hidden bg-white relative group cursor-zoom-in" onClick={() => setImgZoom(true)}>
              <AnimatePresence mode="wait">
                <motion.img key={selectedImage} src={images[selectedImage]} alt={product.title}
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500" />
              </AnimatePresence>
              {discount > 0 && <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#5B3FD6] text-white text-[10px] font-bold rounded-full">{discount}% OFF</div>}
              <button onClick={(e) => { e.stopPropagation(); setWishlisted(!wishlisted); }} className="absolute top-3 right-3 w-8 h-8 bg-[#1A1A22]/80 rounded-full flex items-center justify-center shadow-sm">
                <Heart size={15} className={wishlisted ? "fill-red-500 text-red-500" : "text-[#B8A4FF]"} />
              </button>
              {images.length > 1 && (
                <>
                  <button onClick={(e) => { e.stopPropagation(); setSelectedImage((p) => (p - 1 + images.length) % images.length); }} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#1A1A22]/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm"><ChevronLeft size={15} /></button>
                  <button onClick={(e) => { e.stopPropagation(); setSelectedImage((p) => (p + 1) % images.length); }} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#1A1A22]/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-sm"><ChevronRight size={15} /></button>
                </>
              )}
            </div>
            {images.length > 1 && (
              <div className="flex gap-2 overflow-x-auto scrollbar-hide">
                {images.map((img, i) => (
                  <button key={i} onClick={() => setSelectedImage(i)} className={`w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden border-2 bg-white transition-all ${i === selectedImage ? "border-[#5B3FD6]" : "border-transparent opacity-60 hover:opacity-100"}`}>
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* RIGHT: Details */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="space-y-5">
            <h1 className="text-2xl md:text-3xl font-bold text-[#F4F1FF] leading-tight">{product.title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 flex-wrap">
              {ratingInfo.count > 0 && (
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center gap-1 px-2 py-0.5 bg-[#5B3FD6]/10 rounded border border-[#5B3FD6]/15">
                    <span className="text-[#5B3FD6] text-xs font-bold">{ratingInfo.avg}</span>
                    <Star size={10} className="fill-[#5B3FD6] text-[#5B3FD6]" />
                  </div>
                  <span className="text-[#8B7355] text-xs">{ratingInfo.count} Reviews</span>
                </div>
              )}
              {currentVariant.availableForSale && (
                <span className="flex items-center gap-1 text-green-600 text-xs"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> In Stock</span>
              )}
            </div>

            {/* Price */}
            <div className="p-4 bg-[#1A1A22] rounded-xl border border-[#5B3FD6]/20">
              <div className="flex items-baseline gap-2.5 mb-1">
                <span className="text-3xl font-bold text-[#F4F1FF]">₹{price.toLocaleString()}</span>
                {comparePrice && <span className="text-sm text-[#B8A4FF] line-through">₹{comparePrice.toLocaleString()}</span>}
                {discount > 0 && <span className="px-2 py-0.5 bg-[#5B3FD6]/20 text-[#B8A4FF] text-xs font-bold rounded-full">{discount}% off</span>}
              </div>
              {savings > 0 && <p className="text-green-400 text-xs">You save ₹{savings.toLocaleString()}</p>}
              <p className="text-[#B8A4FF]/70 text-[10px] mt-1">Inclusive of all taxes</p>
            </div>

            {/* Urgency */}
            <div className="flex items-center gap-2 px-3 py-2 bg-[#5B3FD6]/10 rounded-lg border border-[#5B3FD6]/20">
              <Flame size={13} className="text-[#B8A4FF]" />
              <p className="text-[#B8A4FF] text-xs font-medium">Sale is live only for 3 days — Grab yours before it ends!</p>
            </div>

            {/* Variants */}
            {variants.length > 1 && (
              <div>
                <p className="text-[#B8A4FF] text-xs font-medium mb-2">{variants[0].selectedOptions?.[0]?.name}: <span className="text-[#5B3FD6]">{currentVariant.title}</span></p>
                <div className="flex gap-2 flex-wrap">
                  {variants.map((v, i) => (
                    <button key={v.id} onClick={() => setSelectedVariant(i)}
                      className={`px-3.5 py-2 rounded-lg text-sm border transition-all ${i === selectedVariant ? "border-[#5B3FD6] text-[#F4F1FF] bg-[#5B3FD6]/20" : "border-white/10 text-[#B8A4FF] hover:border-[#5B3FD6]/50"}`}>
                      {v.title}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Buy Now — Desktop */}
            <div className="hidden lg:block pt-1">
              <button onClick={handleBuyNow} disabled={!currentVariant.availableForSale}
                className="w-full py-4 bg-[#5B3FD6] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#5B3FD6] transition-colors disabled:opacity-40">
                <Zap size={16} /> Buy Now
              </button>
            </div>

            {/* Delivery */}
            <div className="flex items-center gap-2 py-3 border-t border-b border-black/5">
              <Clock size={13} className="text-[#5B3FD6]" />
              <p className="text-[#8B7355] text-xs">Estimated delivery: <span className="text-[#B8A4FF] font-medium">3-5 business days</span></p>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-4 gap-2">
              {badges.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center text-center p-2.5 bg-[#1A1A22] rounded-xl border border-white/5">
                  <Icon size={16} className="text-[#5B3FD6] mb-1" strokeWidth={1.5} />
                  <p className="text-[#B8A4FF] text-[9px] font-medium leading-tight">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <ProductTabs descriptionHtml={product.descriptionHtml} productHandle={handle!} />
        <RelatedProducts currentHandle={handle!} />
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {imgZoom && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-[400] flex items-center justify-center p-4" onClick={() => setImgZoom(false)}>
            <button className="absolute top-4 right-4 w-9 h-9 bg-[#1A1A22]/10 rounded-full flex items-center justify-center text-white"><X size={18} /></button>
            <img src={images[selectedImage]} alt="" className="max-w-[90vw] max-h-[85vh] object-contain rounded-xl" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Buy Now */}
      <div className="fixed bottom-[60px] left-0 right-0 z-[70] lg:hidden">
        <div className="bg-[#1A1A22] border-t border-black/5 px-4 py-3">
          <button onClick={handleBuyNow} disabled={!currentVariant.availableForSale}
            className="w-full py-3.5 bg-[#5B3FD6] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-40">
            <Zap size={15} /> Buy Now — ₹{price.toLocaleString()}
          </button>
        </div>
      </div>
    </>
  );
}
