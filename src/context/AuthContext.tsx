import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface Customer {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  defaultAddress: {
    address1: string;
    city: string;
    province: string;
    zip: string;
    country: string;
  } | null;
  orders: {
    id: string;
    orderNumber: number;
    totalPrice: { amount: string; currencyCode: string };
    processedAt: string;
    fulfillmentStatus: string;
  }[];
}

interface AuthContextType {
  customer: Customer | null;
  loading: boolean;
  isLoggedIn: boolean;
  login: (email: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);
const USER_KEY = "astro_celestia_user";

const DEFAULT_USER: Customer = {
  id: "demo-user-001",
  email: "demo@astrocelestia.in",
  firstName: "Astro",
  lastName: "User",
  phone: "+91 9876543210",
  defaultAddress: {
    address1: "123, Spiritual Lane",
    city: "Varanasi",
    province: "Uttar Pradesh",
    zip: "221001",
    country: "India",
  },
  orders: [
    { id: "order-1", orderNumber: 1001, totalPrice: { amount: "1696", currencyCode: "INR" }, processedAt: "2025-05-10T10:00:00Z", fulfillmentStatus: "FULFILLED" },
    { id: "order-2", orderNumber: 1002, totalPrice: { amount: "748", currencyCode: "INR" }, processedAt: "2025-05-15T10:00:00Z", fulfillmentStatus: "UNFULFILLED" },
  ],
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(USER_KEY);
    if (saved) setCustomer(JSON.parse(saved));
    setLoading(false);
  }, []);

  async function login(email: string) {
    const user = { ...DEFAULT_USER, email };
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    setCustomer(user);
    return { success: true };
  }

  function logout() {
    localStorage.removeItem(USER_KEY);
    setCustomer(null);
  }

  return (
    <AuthContext.Provider value={{ customer, loading, isLoggedIn: !!customer, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
