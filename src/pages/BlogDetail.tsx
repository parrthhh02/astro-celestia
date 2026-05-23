import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Tag, Zap } from "lucide-react";
import { blogs } from "@/data/content";
import { getAllProducts } from "@/lib/api";
import type { ShopifyProduct } from "@/lib/shopify";

const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;

const blogContent: Record<string, { body: string[]; relatedKeywords: string[] }> = {
  "power-of-pyrite": {
    relatedKeywords: ["pyrite"],
    body: [
      "Pyrite, often called 'Fool's Gold', is one of the most powerful manifestation stones in the world of crystal healing. Its golden metallic luster has captivated humans for thousands of years — and for good reason.",
      "In Vedic astrology and crystal healing traditions, Pyrite is strongly associated with the planet Sun and the solar plexus chakra. It radiates masculine energy, confidence, and willpower. Keeping Pyrite in your workspace or home is believed to attract financial abundance and block negative energies.",
      "How to Use Pyrite: Place a Pyrite cluster on your work desk to attract wealth and success. Hold it during meditation to boost confidence and clarity. Keep it near your cash box or locker to invite prosperity. Combine it with Green Aventurine for maximum abundance energy.",
      "Pyrite is also known as a powerful protection stone. It creates an energy shield around the aura, deflecting negative energies, environmental pollutants, and psychic attacks. Many people carry a small Pyrite tumble in their pocket for daily protection.",
      "At Astro Celestia, all our Pyrite products are 100% natural and lab-certified. Whether you choose a Pyrite cluster, a Pyrite bracelet, or a Pyrite pyramid — each piece is carefully selected for its quality and energetic properties.",
    ],
  },
  "karungali-mala-benefits": {
    relatedKeywords: ["karungali"],
    body: [
      "Karungali, known as Ebony wood in English, is one of the most sacred and powerful materials used in South Indian spiritual traditions. The word 'Karungali' literally means 'black wood' in Tamil, and this dense, dark wood has been revered for centuries.",
      "In Hindu tradition, Karungali is considered extremely auspicious and is associated with Lord Shiva and Lord Hanuman. Wearing a Karungali mala or bracelet is believed to provide powerful protection against negative energies, evil eye (drishti), and black magic.",
      "Spiritual Benefits of Karungali: Provides strong protection against negative energies and evil eye. Enhances meditation and spiritual practice. Brings mental peace and emotional stability. Helps overcome fears and anxiety. Strengthens the aura and energy field.",
      "Karungali is particularly recommended for people who are sensitive to negative energies or who work in environments with high stress and negativity. The wood acts as a natural energy absorber, taking in negative vibrations and transforming them.",
      "Our Karungali products at Astro Celestia are sourced directly from authentic suppliers in Tamil Nadu. Each mala and bracelet is handcrafted by skilled artisans who follow traditional methods, ensuring the spiritual integrity of every piece.",
    ],
  },
  "healing-crystal-bracelets": {
    relatedKeywords: ["bracelet"],
    body: [
      "Crystal bracelets are one of the most popular and accessible ways to harness the healing power of gemstones. By wearing crystals directly on your wrist, you allow their energies to interact with your body's energy field throughout the day.",
      "Different crystals carry different energies and serve different purposes. Choosing the right crystal bracelet depends on your personal intentions, challenges, and goals. Here is a guide to some of the most popular healing crystals.",
      "Popular Crystal Bracelets and Their Benefits: Rose Quartz — the stone of unconditional love, attracts love and heals emotional wounds. Black Tourmaline — powerful protection against negative energies and EMF radiation. Amethyst — enhances intuition, promotes calm and restful sleep. Tiger's Eye — boosts confidence, courage and mental clarity. Green Aventurine — the luckiest of all crystals, attracts opportunity and prosperity.",
      "How to Choose Your Crystal: Trust your intuition — you are often drawn to the crystal you need most. Consider your current life challenges and what energy you want to invite. You can also consult an astrologer to find crystals aligned with your birth chart.",
      "At Astro Celestia, our crystal bracelets are made with genuine, natural gemstones — never dyed or synthetic. Each bracelet comes with a certificate of authenticity and detailed instructions on how to cleanse and energize your crystal.",
    ],
  },
  "yantra-kavach-guide": {
    relatedKeywords: ["yantra", "kavach", "bhojpatra"],
    body: [
      "Yantras are sacred geometric diagrams that serve as visual representations of divine energy. The word 'Yantra' comes from Sanskrit, meaning 'instrument' or 'machine'. These powerful tools have been used in Hindu and Tantric traditions for thousands of years.",
      "A Yantra works on the principle of sacred geometry — specific geometric patterns that resonate with cosmic energies. When you meditate on a Yantra or keep one in your home, you are essentially tuning into that specific divine frequency.",
      "Types of Yantras and Their Purposes: Sri Yantra — the most powerful of all Yantras, attracts wealth, prosperity and spiritual growth. Kuber Yantra — specifically for financial abundance and business success. Vastu Yantra — corrects Vastu doshas in your home or office. Mahamrityunjaya Yantra — for health, protection and overcoming obstacles.",
      "A Kavach (protective amulet) is a yantra that is worn on the body, usually around the neck or arm. It provides continuous protection and blessings from the deity it represents. Bhojpatra Kavach, written on sacred birch bark, is considered especially powerful.",
      "At Astro Celestia, our Yantras are energized (pran pratishtha) by qualified priests before being shipped to you. This ensures that the Yantra is activated and ready to work for you from the moment you receive it.",
    ],
  },
  "gemstone-pyramids": {
    relatedKeywords: ["pyramid", "frame", "horses", "lakshmi"],
    body: [
      "The pyramid shape is one of the most powerful geometric forms in the universe. Ancient Egyptians built massive pyramids not just as tombs, but as energy generators — structures that could concentrate and amplify cosmic energy.",
      "Gemstone pyramids combine the power of sacred geometry with the healing properties of crystals. The pyramid shape acts as an antenna, drawing in universal energy from above and concentrating it at the apex, then radiating it outward through the base.",
      "Benefits of Gemstone Pyramids in Your Space: Purifies and energizes the environment. Neutralizes negative energies and geopathic stress. Enhances meditation and spiritual practice. Improves focus, clarity and productivity. Attracts positive energy and abundance.",
      "Popular Gemstone Pyramids: Clear Quartz Pyramid — amplifies energy and intention, master healer. Amethyst Pyramid — promotes calm, intuition and spiritual connection. Black Tourmaline Pyramid — powerful protection and grounding. Pyrite Pyramid — attracts wealth and abundance.",
      "Place your gemstone pyramid in the center of your home for overall energy balancing, in your office for focus and success, or in your meditation space to deepen your practice. Cleanse your pyramid regularly under running water or moonlight.",
    ],
  },
  "energize-cleanse-guide": {
    relatedKeywords: ["pyrite", "bracelet", "karungali"],
    body: [
      "Every spiritual product — whether it is a gemstone, mala, crystal bracelet, or Yantra — needs to be cleansed and energized before use. This is because these items pass through many hands before reaching you, and may have absorbed various energies along the way.",
      "Step 1 — Cleansing: The first step is to remove any unwanted energies from your spiritual product. There are several effective methods. Sunlight and Moonlight: Place your item in direct sunlight for 4-6 hours or under the full moon overnight. Running Water: Hold your item under clean running water for a few minutes while visualizing all negative energies washing away. Incense Smoke: Pass your item through the smoke of sandalwood or frankincense incense.",
      "Step 2 — Energizing: After cleansing, you need to charge your item with positive intention. Hold the item in both hands, close your eyes, and set a clear intention for what you want this item to help you with. Chant the relevant mantra — for example, 'Om Namah Shivaya' for Rudraksha, or 'Om Shreem Hreem Kleem' for wealth-related items.",
      "Step 3 — Programming: This is the most important step. Speak your intention clearly to your crystal or mala. Tell it exactly what you need help with. The more specific and heartfelt your intention, the more powerfully your spiritual tool will work for you.",
      "Maintenance: Cleanse your spiritual products at least once a month, or whenever they feel heavy or dull. Trust your intuition — if something feels off, it is time for a cleanse. With proper care, your spiritual tools will serve you powerfully for years to come.",
    ],
  },
};

export default function BlogDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [relatedProducts, setRelatedProducts] = useState<ShopifyProduct[]>([]);
  const blog = blogs.find((b) => b.slug === slug);
  const content = slug ? blogContent[slug] : null;

  useEffect(() => {
    if (!content) return;
    getAllProducts(50).then((all) => {
      const filtered = all.filter((p) =>
        content.relatedKeywords.some((kw) => p.title.toLowerCase().includes(kw))
      );
      setRelatedProducts(filtered.slice(0, 4));
    }).catch(() => {});
  }, [slug]);

  if (!blog || !content) {
    return (
      <div className="min-h-screen bg-[#FFFDF9] pt-[88px] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#8B7355] mb-4">Blog post not found.</p>
          <Link to="/blog" className="text-[#5B3FD6] font-semibold hover:underline">← Back to Blog</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen page-bg pt-[88px]">
      {/* Hero Image */}
      <div className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img src={blog.image} alt={blog.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex items-end px-6 md:px-12 pb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#5B3FD6] text-white text-[10px] font-semibold rounded-full mb-3">
              <Tag size={9} /> {blog.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold text-white max-w-3xl leading-snug drop-shadow-lg">{blog.title}</h1>
            <div className="flex items-center gap-3 mt-3">
              <span className="text-white/70 text-xs">{blog.date}</span>
              <span className="w-1 h-1 rounded-full bg-[#1A1A22]/40" />
              <span className="text-white/70 text-xs flex items-center gap-1"><Clock size={10} /> 5 min read</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 md:px-8 py-12">
        {/* Back */}
        <Link to="/blog" className="inline-flex items-center gap-1.5 text-[#8B7355] text-sm hover:text-[#5B3FD6] transition-colors mb-8">
          <ArrowLeft size={14} /> Back to Blog
        </Link>

        {/* Body */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }} className="space-y-5">
          {content.body.map((para, i) => (
            <p key={i} className="text-[#B8A4FF] text-sm md:text-base leading-relaxed">{para}</p>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#5B3FD6]/20 to-transparent my-12" />

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <p className="text-[#5B3FD6] text-[10px] tracking-[0.3em] uppercase mb-1.5 font-medium">Shop This Topic</p>
            <h2 className="text-xl font-bold text-[#F4F1FF] mb-6">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {relatedProducts.map((product) => {
                const img = product.images.edges[0]?.node.url;
                const price = parseFloat(product.priceRange.minVariantPrice.amount);
                const compare = product.compareAtPriceRange?.minVariantPrice ? parseFloat(product.compareAtPriceRange.minVariantPrice.amount) : null;
                const off = compare && compare > price ? Math.round(((compare - price) / compare) * 100) : 0;
                const vid = product.variants.edges[0]?.node.id;
                return (
                  <div key={product.id} className="group bg-[#1A1A22] rounded-2xl border border-black/[0.04] overflow-hidden hover:shadow-lg transition-all duration-300">
                    <Link to={`/products/${product.handle}`} className="block">
                      <div className="aspect-square overflow-hidden relative bg-[#1A1A22]">
                        {img && <img src={img} alt={product.title} className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500" loading="lazy" />}
                        {off > 0 && <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#5B3FD6] text-white text-[9px] font-bold rounded-full">{off}% OFF</span>}
                      </div>
                      <div className="p-3">
                        <h3 className="text-[#F4F1FF] text-xs font-medium line-clamp-2 mb-1 group-hover:text-[#5B3FD6] transition-colors">{product.title}</h3>
                        <div className="flex items-center justify-between">
                          <div className="flex items-baseline gap-1">
                            <span className="text-[#F4F1FF] font-bold text-sm">₹{price.toLocaleString()}</span>
                            {compare && compare > price && <span className="text-[#B8A08A] text-[10px] line-through">₹{compare.toLocaleString()}</span>}
                          </div>
                          {off > 0 && <span className="text-[10px] font-bold text-green-600">{off}% off</span>}
                        </div>
                      </div>
                    </Link>
                    <button
                      onClick={() => { const id = vid?.replace('gid://shopify/ProductVariant/', ''); if(id) window.open(`https://${domain}/cart/${id}:1`, '_blank'); }}
                      className="mx-3 mb-3 w-[calc(100%-24px)] py-2 bg-[#5B3FD6] text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1.5 hover:bg-[#5B3FD6] transition-all"
                    >
                      <Zap size={12} /> Buy Now
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
