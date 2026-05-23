import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Pencil, Trash2, Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import StarRating from "./StarRating";
import {
  getProductReviews,
  addReview,
  editReview,
  deleteReview,
  getAverageRating,
  type Review,
} from "@/lib/reviews";

interface Props {
  productHandle: string;
}

export default function ReviewSection({ productHandle }: Props) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [ratingInfo, setRatingInfo] = useState({ avg: 0, count: 0 });
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", rating: 0, title: "", body: "" });
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => { refresh(); }, [productHandle]);

  function refresh() {
    setReviews(getProductReviews(productHandle));
    setRatingInfo(getAverageRating(productHandle));
  }

  function resetForm() {
    setForm({ name: "", email: "", rating: 0, title: "", body: "" });
    setShowForm(false);
    setEditingId(null);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (form.rating === 0) return;
    if (editingId) {
      editReview(editingId, { rating: form.rating, title: form.title, body: form.body });
    } else {
      addReview({ ...form, productHandle });
    }
    resetForm();
    refresh();
  }

  function startEdit(review: Review) {
    setEditingId(review.id);
    setForm({ name: review.name, email: review.email, rating: review.rating, title: review.title, body: review.body });
    setShowForm(true);
  }

  function handleDelete(id: string) {
    deleteReview(id);
    setDeleteConfirm(null);
    refresh();
  }

  function scroll(dir: "left" | "right") {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({ left: dir === "left" ? -340 : 340, behavior: "smooth" });
  }

  const distribution = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.rating === star).length;
    return { star, count, pct: reviews.length ? (count / reviews.length) * 100 : 0 };
  });

  return (
    <section className="pt-2">
      {/* Header */}
      <div className="flex items-end justify-between mb-8">
        <h2 className="text-lg md:text-xl font-['Cinzel'] font-bold text-[#F4F1FF]">Ratings & Reviews</h2>
        {reviews.length > 2 && (
          <div className="hidden md:flex gap-2">
            <button onClick={() => scroll("left")} className="w-8 h-8 rounded-full border border-white/8 flex items-center justify-center text-[#F4F1FF]/90 hover:text-[#5B3FD6] hover:border-[#5B3FD6]/30 transition-all">
              <ChevronLeft size={15} />
            </button>
            <button onClick={() => scroll("right")} className="w-8 h-8 rounded-full border border-white/8 flex items-center justify-center text-[#F4F1FF]/90 hover:text-[#5B3FD6] hover:border-[#5B3FD6]/30 transition-all">
              <ChevronRight size={15} />
            </button>
          </div>
        )}
      </div>

      <div className="grid md:grid-cols-[240px_1fr] gap-8 mb-8">
        {/* Left — Rating Summary */}
        <div className="p-5 bg-[#1A1A22] rounded-2xl border border-black/[0.06] text-center">
          {ratingInfo.count > 0 ? (
            <>
              <div className="text-4xl font-bold text-[#F4F1FF] mb-1">{ratingInfo.avg}</div>
              <StarRating value={Math.round(ratingInfo.avg)} readonly size={16} />
              <p className="text-[#8B7355] text-xs mt-2">{ratingInfo.count} {ratingInfo.count === 1 ? "Review" : "Reviews"}</p>
              <div className="mt-5 space-y-1.5">
                {distribution.map(({ star, count, pct }) => (
                  <div key={star} className="flex items-center gap-2 text-[11px]">
                    <span className="text-[#B8A4FF] w-3">{star}</span>
                    <Star size={9} className="text-[#5B3FD6] fill-[#5B3FD6]" />
                    <div className="flex-1 h-1.5 bg-[#1A1A22] rounded-full overflow-hidden">
                      <div className="h-full bg-[#5B3FD6]/80 rounded-full transition-all" style={{ width: `${pct}%` }} />
                    </div>
                    <span className="text-[#8B7355] w-4 text-right">{count}</span>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="py-6">
              <Star size={28} className="text-[#F4F1FF]/8 mx-auto mb-3" />
              <p className="text-[#B8A4FF] text-xs">No reviews yet</p>
              <p className="text-[#8B7355] text-[10px] mt-1">Be the first to review</p>
            </div>
          )}

          <button
            onClick={() => { resetForm(); setShowForm(true); }}
            className="mt-5 w-full py-2.5 bg-[#5B3FD6] text-white rounded-xl text-xs font-bold hover:bg-[#5B3FD6] transition-colors"
          >
            Write a Review
          </button>
        </div>

        {/* Right — Reviews Horizontal Slider */}
        <div>
          {reviews.length > 0 ? (
            <div ref={scrollRef} className="flex gap-4 overflow-x-auto scrollbar-hide pb-2 snap-x snap-mandatory">
              {reviews.map((review) => (
                <motion.div
                  key={review.id}
                  layout
                  className="min-w-[280px] md:min-w-[320px] snap-start p-5 bg-[#1A1A22] rounded-2xl border border-black/[0.06] flex-shrink-0 group"
                >
                  {/* Rating + Verified */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-1 px-2 py-0.5 bg-green-50 rounded-md border border-green-200/15">
                        <span className="text-green-600 text-[11px] font-bold">{review.rating}</span>
                        <Star size={9} className="fill-green-400 text-green-600" />
                      </div>
                      {review.verified && (
                        <span className="flex items-center gap-1 text-[10px] text-green-600/60">
                          <CheckCircle2 size={10} /> Verified
                        </span>
                      )}
                    </div>
                    {/* Edit/Delete */}
                    <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => startEdit(review)} className="p-1.5 rounded-md hover:bg-[rgba(91,63,214,0.15)]/5 text-[#F4F1FF]/90 hover:text-[#5B3FD6] transition-all">
                        <Pencil size={12} />
                      </button>
                      <button onClick={() => setDeleteConfirm(review.id)} className="p-1.5 rounded-md hover:bg-[rgba(91,63,214,0.15)]/5 text-[#F4F1FF]/90 hover:text-red-400 transition-all">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </div>

                  {/* Content */}
                  <h4 className="text-[#F4F1FF] text-sm font-medium mb-1.5 line-clamp-1">{review.title}</h4>
                  <p className="text-[#B8A4FF] text-xs leading-relaxed line-clamp-3 mb-4">{review.body}</p>

                  {/* Author */}
                  <div className="flex items-center gap-2.5 pt-3 border-t border-black/[0.05]">
                    <div className="w-7 h-7 rounded-full bg-[#5B3FD6]/10 border border-[#5B3FD6]/20 flex items-center justify-center">
                      <span className="text-[#5B3FD6] text-[10px] font-bold">{review.name.charAt(0)}</span>
                    </div>
                    <div>
                      <p className="text-[#F4F1FF] text-[11px] font-medium">{review.name}</p>
                      <p className="text-[#8B7355] text-[10px]">
                        {new Date(review.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                  </div>

                  {/* Delete Confirmation */}
                  <AnimatePresence>
                    {deleteConfirm === review.id && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mt-3 pt-3 border-t border-white/5 flex items-center gap-2"
                      >
                        <p className="text-[#F4F1FF]/80 text-[10px] flex-1">Delete?</p>
                        <button onClick={() => handleDelete(review.id)} className="px-3 py-1.5 bg-red-500/10 text-red-400 border border-red-500/15 rounded-lg text-[10px] font-medium">Yes</button>
                        <button onClick={() => setDeleteConfirm(null)} className="px-3 py-1.5 border border-white/8 text-[#F4F1FF]/90 rounded-lg text-[10px]">No</button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <p className="text-[#B8A4FF] text-sm">No reviews yet. Be the first to share your experience!</p>
            </div>
          )}
        </div>
      </div>

      {/* Write Review Form */}
      <AnimatePresence>
        {showForm && (
          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSubmit}
            className="p-6 bg-[#1A1A22] rounded-2xl border border-black/[0.06] space-y-4 max-w-2xl"
          >
            <h3 className="text-[#F4F1FF] font-bold text-sm">{editingId ? "Edit Review" : "Write a Review"}</h3>

            <div>
              <p className="text-[#B8A4FF] text-[11px] mb-2">Your Rating *</p>
              <StarRating value={form.rating} onChange={(val) => setForm({ ...form, rating: val })} size={26} />
              {form.rating === 0 && <p className="text-red-500 text-[10px] mt-1">Please select a rating</p>}
            </div>

            {!editingId && (
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text" placeholder="Your Name *" value={form.name} required
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-[#1A1A22] border border-black/10 rounded-xl px-4 py-3 text-[#F4F1FF] text-sm outline-none focus:border-[#5B3FD6] placeholder:text-[#B8A08A]"
                />
                <input
                  type="email" placeholder="Your Email *" value={form.email} required
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-[#1A1A22] border border-black/10 rounded-xl px-4 py-3 text-[#F4F1FF] text-sm outline-none focus:border-[#5B3FD6] placeholder:text-[#B8A08A]"
                />
              </div>
            )}

            <input
              type="text" placeholder="Review Title *" value={form.title} required
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full bg-[#1A1A22] border border-black/10 rounded-xl px-4 py-3 text-[#F4F1FF] text-sm outline-none focus:border-[#5B3FD6] placeholder:text-[#B8A08A]"
            />

            <textarea
              placeholder="Share your experience... *" value={form.body} required rows={3}
              onChange={(e) => setForm({ ...form, body: e.target.value })}
              className="w-full bg-[#1A1A22] border border-black/10 rounded-xl px-4 py-3 text-[#F4F1FF] text-sm outline-none focus:border-[#5B3FD6] placeholder:text-[#B8A08A] resize-none"
            />

            <div className="flex gap-3">
              <button type="submit" disabled={form.rating === 0}
                className="px-6 py-3 bg-[#5B3FD6] text-white rounded-xl text-sm font-bold hover:bg-[#5B3FD6] transition-colors disabled:opacity-40">
                {editingId ? "Update" : "Submit Review"}
              </button>
              <button type="button" onClick={resetForm}
                className="px-6 py-3 border border-black/10 text-[#B8A4FF] rounded-xl text-sm hover:border-[#5B3FD6] transition-all">
                Cancel
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </section>
  );
}
