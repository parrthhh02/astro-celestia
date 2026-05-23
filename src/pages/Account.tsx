import { useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { User, Package, MapPin, LogOut, Heart, Settings } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const tabs = ["Overview", "Orders", "Wishlist", "Settings"];

export default function Account() {
  const { customer, isLoggedIn, loading, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState(0);

  if (loading) {
    return (
      <div className="page-bg pt-[88px] pb-24 min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-[#5B3FD6] border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!isLoggedIn) { navigate("/login"); return null; }

  return (
    <div className="page-bg min-h-screen pt-[88px] pb-24 px-4 md:px-8">
      {/* Decorative orbs */}
      <div className="fixed top-20 right-0 w-[400px] h-[400px] rounded-full opacity-30 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(244,108,51,0.1) 0%, transparent 70%)", filter: "blur(60px)" }} />
      <div className="fixed bottom-0 left-0 w-[300px] h-[300px] rounded-full opacity-20 pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(212,168,83,0.12) 0%, transparent 70%)", filter: "blur(60px)" }} />

      <div className="max-w-5xl mx-auto relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>

          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <span className="section-label mb-2 inline-flex">✦ My Account ✦</span>
              <h1 className="text-2xl md:text-3xl font-bold text-[#F4F1FF] mt-2 font-cinzel">
                Welcome, <span className="shimmer-text">{customer?.firstName || "User"}</span>
              </h1>
            </div>
            <button
              onClick={() => { logout(); navigate("/"); }}
              className="flex items-center gap-2 px-4 py-2 border border-red-200 rounded-xl text-red-400 text-sm hover:bg-red-50 transition-all"
            >
              <LogOut size={15} /> Logout
            </button>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 border-b border-[rgba(212,168,83,0.2)] mb-8 overflow-x-auto">
            {tabs.map((tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-3 text-sm font-medium whitespace-nowrap transition-all ${
                  i === activeTab
                    ? "text-[#5B3FD6] border-b-2 border-[#5B3FD6]"
                    : "text-[#8B7355] hover:text-[#B8A4FF]"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Overview */}
          {activeTab === 0 && (
            <div className="grid md:grid-cols-3 gap-5">
              {/* Profile */}
              <div className="bg-[#1A1A22] rounded-2xl border border-[rgba(212,168,83,0.15)] p-5 shadow-sm hover:shadow-md hover:border-[#5B3FD6]/25 transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5B3FD6]/20 to-[#5B3FD6]/05 flex items-center justify-center">
                    <User size={18} className="text-[#5B3FD6]" />
                  </div>
                  <h3 className="text-[#F4F1FF] font-semibold text-sm">Profile</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-[#B8A08A] text-[10px] uppercase tracking-wider mb-0.5">Name</p>
                    <p className="text-[#F4F1FF] text-sm font-medium">{customer?.firstName} {customer?.lastName}</p>
                  </div>
                  <div>
                    <p className="text-[#B8A08A] text-[10px] uppercase tracking-wider mb-0.5">Email</p>
                    <p className="text-[#B8A4FF] text-sm">{customer?.email}</p>
                  </div>
                  {customer?.phone && (
                    <div>
                      <p className="text-[#B8A08A] text-[10px] uppercase tracking-wider mb-0.5">Phone</p>
                      <p className="text-[#B8A4FF] text-sm">{customer.phone}</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Address */}
              <div className="bg-[#1A1A22] rounded-2xl border border-[rgba(212,168,83,0.15)] p-5 shadow-sm hover:shadow-md hover:border-[#5B3FD6]/25 transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5B3FD6]/20 to-[#5B3FD6]/05 flex items-center justify-center">
                    <MapPin size={18} className="text-[#5B3FD6]" />
                  </div>
                  <h3 className="text-[#F4F1FF] font-semibold text-sm">Default Address</h3>
                </div>
                {customer?.defaultAddress ? (
                  <div className="text-[#B8A4FF] text-sm leading-relaxed space-y-1">
                    <p>{customer.defaultAddress.address1}</p>
                    <p>{customer.defaultAddress.city}, {customer.defaultAddress.province}</p>
                    <p>{customer.defaultAddress.zip}, {customer.defaultAddress.country}</p>
                  </div>
                ) : (
                  <p className="text-[#B8A08A] text-sm">No address saved yet.</p>
                )}
              </div>

              {/* Orders count */}
              <div className="bg-[#1A1A22] rounded-2xl border border-[rgba(212,168,83,0.15)] p-5 shadow-sm hover:shadow-md hover:border-[#5B3FD6]/25 transition-all">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#5B3FD6]/20 to-[#5B3FD6]/05 flex items-center justify-center">
                    <Package size={18} className="text-[#5B3FD6]" />
                  </div>
                  <h3 className="text-[#F4F1FF] font-semibold text-sm">Orders</h3>
                </div>
                <p className="text-4xl font-bold text-[#F4F1FF] mb-1 font-cinzel">{customer?.orders.length || 0}</p>
                <p className="text-[#B8A08A] text-xs">Total orders placed</p>
              </div>
            </div>
          )}

          {/* Orders */}
          {activeTab === 1 && (
            <div className="space-y-3">
              {customer?.orders && customer.orders.length > 0 ? (
                customer.orders.map((order) => (
                  <div key={order.id} className="bg-[#1A1A22] rounded-xl border border-[rgba(212,168,83,0.15)] p-5 flex items-center justify-between hover:shadow-md hover:border-[#5B3FD6]/25 transition-all">
                    <div>
                      <p className="text-[#F4F1FF] text-sm font-semibold">Order #{order.orderNumber}</p>
                      <p className="text-[#B8A08A] text-xs mt-1">
                        {new Date(order.processedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#F4F1FF] font-bold text-sm">₹{parseFloat(order.totalPrice.amount).toLocaleString()}</p>
                      <p className={`text-xs mt-1 font-medium ${order.fulfillmentStatus === "FULFILLED" ? "text-green-600" : "text-[#5B3FD6]"}`}>
                        {order.fulfillmentStatus === "FULFILLED" ? "✓ Delivered" : "⏳ Processing"}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-16">
                  <Package size={44} className="text-[#E8DDD0] mx-auto mb-4" />
                  <p className="text-[#B8A08A] text-sm">No orders yet</p>
                  <button onClick={() => navigate("/products")} className="mt-3 text-[#5B3FD6] text-sm hover:underline">Browse Products →</button>
                </div>
              )}
            </div>
          )}

          {/* Wishlist */}
          {activeTab === 2 && (
            <div className="text-center py-16">
              <Heart size={44} className="text-[#E8DDD0] mx-auto mb-4" />
              <p className="text-[#B8A08A] text-sm">Your wishlist is empty</p>
              <button onClick={() => navigate("/products")} className="mt-3 text-[#5B3FD6] text-sm hover:underline">Browse Products →</button>
            </div>
          )}

          {/* Settings */}
          {activeTab === 3 && (
            <div className="max-w-lg space-y-5">
              <div className="bg-[#1A1A22] rounded-2xl border border-[rgba(212,168,83,0.15)] p-5 shadow-sm">
                <div className="flex items-center gap-3 mb-5">
                  <Settings size={18} className="text-[#5B3FD6]" />
                  <h3 className="text-[#F4F1FF] font-semibold text-sm">Account Settings</h3>
                </div>
                <div className="space-y-3">
                  <p className="text-[#B8A08A] text-[10px] uppercase tracking-wider">Email Notifications</p>
                  {["Order updates", "Promotional emails"].map((label, i) => (
                    <div key={label} className="flex items-center justify-between p-3 bg-[#FDF6EE] rounded-xl border border-[rgba(212,168,83,0.1)]">
                      <span className="text-[#B8A4FF] text-sm">{label}</span>
                      <div className={`w-10 h-5 rounded-full relative cursor-pointer transition-colors ${i === 0 ? "bg-[#5B3FD6]" : "bg-[#E8DDD0]"}`}>
                        <div className={`w-4 h-4 bg-[#1A1A22] rounded-full absolute top-0.5 transition-all shadow-sm ${i === 0 ? "right-0.5" : "left-0.5"}`} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <button className="w-full py-3 border border-red-200 text-red-400 rounded-xl text-sm hover:bg-red-50 transition-colors">
                Delete Account
              </button>
            </div>
          )}

        </motion.div>
      </div>
    </div>
  );
}
