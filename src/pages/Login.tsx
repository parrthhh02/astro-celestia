import { useState } from "react";
import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowRight, Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await login(email);
    navigate("/account");
    setLoading(false);
  }

  return (
    <div className="min-h-screen bg-[#FDF6EE] flex items-center justify-center px-4 pt-[80px] pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-[#1A1A22] rounded-2xl shadow-sm border border-black/[0.06] p-8 md:p-10">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-full bg-[#5B3FD6] flex items-center justify-center mx-auto mb-4">
              <span className="text-white font-bold text-sm" style={{ fontFamily: "'Cinzel', serif" }}>AC</span>
            </div>
            <h1 className="text-2xl font-bold text-[#F4F1FF] mb-1" style={{ fontFamily: "'Cinzel', serif" }}>Welcome Back</h1>
            <p className="text-[#8B7355] text-sm">Sign in to your Astro Celestia account</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-[#B8A4FF] text-xs font-semibold uppercase tracking-wider mb-1.5">Email Address</label>
              <div className="relative">
                <Mail size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B8A08A]" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="your@email.com"
                  className="w-full bg-[#FDF6EE] border border-black/10 rounded-xl pl-10 pr-4 py-3 text-[#F4F1FF] text-sm outline-none focus:border-[#5B3FD6] focus:ring-2 focus:ring-[#5B3FD6]/10 transition-all placeholder:text-[#C4A882]"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-[#B8A4FF] text-xs font-semibold uppercase tracking-wider mb-1.5">Password</label>
              <div className="relative">
                <Lock size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B8A08A]" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#FDF6EE] border border-black/10 rounded-xl pl-10 pr-4 py-3 text-[#F4F1FF] text-sm outline-none focus:border-[#5B3FD6] focus:ring-2 focus:ring-[#5B3FD6]/10 transition-all placeholder:text-[#C4A882]"
                />
              </div>
            </div>

            {/* Forgot */}
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-[#5B3FD6] text-xs hover:underline">Forgot password?</Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#5B3FD6] text-white py-3.5 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-[#5B3FD6] transition-colors disabled:opacity-50 mt-2"
            >
              {loading ? "Signing In..." : "Sign In"}
              {!loading && <ArrowRight size={15} />}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px bg-black/[0.06]" />
            <span className="text-[#B8A08A] text-xs">or</span>
            <div className="flex-1 h-px bg-black/[0.06]" />
          </div>

          {/* Sign up */}
          <p className="text-center text-[#8B7355] text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-[#5B3FD6] font-semibold hover:underline">Create one</Link>
          </p>
        </div>

        {/* Back */}
        <p className="text-center mt-5">
          <Link to="/" className="text-[#B8A08A] text-xs hover:text-[#5B3FD6] transition-colors">← Back to Home</Link>
        </p>
      </motion.div>
    </div>
  );
}
