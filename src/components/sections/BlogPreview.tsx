import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock } from "lucide-react";
import { blogs } from "@/data/content";

export default function BlogPreview() {
  return (
    <section className="py-24 md:py-36 px-4 md:px-8 relative">
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent" />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-16 md:mb-20"
        >
          <div>
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-4 font-light">Knowledge & Wisdom</p>
            <h2 className="text-3xl md:text-5xl font-['Cinzel'] text-white font-bold tracking-tight">Spiritual Insights</h2>
          </div>
          <Link
            to="/blog"
            className="mt-6 md:mt-0 inline-flex items-center gap-2 text-white/90 hover:text-[#D4AF37] text-sm transition-all duration-300 font-medium"
          >
            View All Articles
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {blogs.map((blog, i) => (
            <motion.div
              key={blog.slug}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/blog/${blog.slug}`}
                className="group block bg-[#1A1A1A] rounded-2xl overflow-hidden border border-white/5 hover:border-[#D4AF37]/20 transition-all duration-500 hover:shadow-[0_20px_60px_rgba(0,0,0,0.3)]"
              >
                {/* Image */}
                <div className="aspect-[16/10] overflow-hidden relative">
                  <img
                    src={blog.image}
                    alt={blog.title}
                    className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent opacity-60" />

                  {/* Category badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1.5 bg-[#0D0D0D]/80 backdrop-blur-sm text-[#D4AF37] text-[10px] font-semibold rounded-full uppercase tracking-wider border border-[#D4AF37]/20">
                      {blog.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-7">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-[11px] text-white/80">{blog.date}</span>
                    <span className="w-1 h-1 rounded-full bg-[#1A1A22]/20" />
                    <span className="text-[11px] text-white/80 flex items-center gap-1">
                      <Clock size={10} /> 5 min read
                    </span>
                  </div>

                  <h3 className="font-semibold text-white/90 mb-3 group-hover:text-[#D4AF37] transition-colors duration-300 line-clamp-2 text-base leading-relaxed font-['Cinzel']">
                    {blog.title}
                  </h3>

                  <p className="text-sm text-white/80 line-clamp-2 font-light leading-relaxed">
                    {blog.excerpt}
                  </p>

                  <div className="mt-5 flex items-center gap-2 text-[#D4AF37] text-xs font-medium opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    Read Article <ArrowUpRight size={12} />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
