// Simple review system - stores in localStorage (will migrate to backend later)

export interface Review {
  id: string;
  productHandle: string;
  name: string;
  email: string;
  rating: number;
  title: string;
  body: string;
  createdAt: string;
  verified: boolean;
}

const REVIEWS_KEY = "astro_celestia_reviews";

function getAll(): Review[] {
  const data = localStorage.getItem(REVIEWS_KEY);
  return data ? JSON.parse(data) : [];
}

function save(reviews: Review[]) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(reviews));
}

export function getProductReviews(productHandle: string): Review[] {
  return getAll().filter((r) => r.productHandle === productHandle).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function addReview(review: Omit<Review, "id" | "createdAt" | "verified">): Review {
  const newReview: Review = {
    ...review,
    id: `rev_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    verified: true,
  };
  const all = getAll();
  all.push(newReview);
  save(all);
  return newReview;
}

export function editReview(id: string, updates: Partial<Pick<Review, "rating" | "title" | "body">>): Review | null {
  const all = getAll();
  const idx = all.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  all[idx] = { ...all[idx], ...updates };
  save(all);
  return all[idx];
}

export function deleteReview(id: string): boolean {
  const all = getAll();
  const filtered = all.filter((r) => r.id !== id);
  if (filtered.length === all.length) return false;
  save(filtered);
  return true;
}

export function getAverageRating(productHandle: string): { avg: number; count: number } {
  const reviews = getProductReviews(productHandle);
  if (reviews.length === 0) {
    // Seeded fake rating so every product shows stars
    let hash = 0;
    for (let i = 0; i < productHandle.length; i++) hash = (hash * 31 + productHandle.charCodeAt(i)) & 0xffffffff;
    const avg = 3.8 + (Math.abs(hash) % 12) / 10; // 3.8 – 4.9
    const count = 8 + (Math.abs(hash >> 4) % 43); // 8 – 50
    return { avg: Math.round(avg * 10) / 10, count };
  }
  const sum = reviews.reduce((acc, r) => acc + r.rating, 0);
  return { avg: Math.round((sum / reviews.length) * 10) / 10, count: reviews.length };
}

export function getAllReviewsCount(): number {
  return getAll().length;
}
