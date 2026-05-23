import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import type { ShopifyCart } from "@/lib/shopify";
import { createCart, addToCart, updateCartLine, removeFromCart } from "@/lib/api";

interface CartContextType {
  cart: ShopifyCart | null;
  loading: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (variantId: string, quantity?: number) => Promise<void>;
  updateItem: (lineId: string, quantity: number) => Promise<void>;
  removeItem: (lineId: string) => Promise<void>;
  checkout: () => void;
}

const CartContext = createContext<CartContextType | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<ShopifyCart | null>(null);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    initCart();
  }, []);

  async function initCart() {
    const savedCartId = localStorage.getItem("shopify_cart_id");
    if (savedCartId) {
      setCart({ id: savedCartId } as ShopifyCart);
      return;
    }
    try {
      const newCart = await createCart();
      setCart(newCart);
      localStorage.setItem("shopify_cart_id", newCart.id);
    } catch {
      // silent
    }
  }

  async function addItem(variantId: string, quantity = 1) {
    if (!cart?.id) return;
    setLoading(true);
    try {
      const updated = await addToCart(cart.id, variantId, quantity);
      setCart(updated);
      setIsOpen(true);
    } catch (err) {
      console.error("Add to cart failed:", err);
    }
    setLoading(false);
  }

  async function updateItem(lineId: string, quantity: number) {
    if (!cart?.id) return;
    setLoading(true);
    try {
      const updated = await updateCartLine(cart.id, lineId, quantity);
      setCart(updated);
    } catch (err) {
      console.error("Update cart failed:", err);
    }
    setLoading(false);
  }

  async function removeItem(lineId: string) {
    if (!cart?.id) return;
    setLoading(true);
    try {
      const updated = await removeFromCart(cart.id, [lineId]);
      setCart(updated);
    } catch (err) {
      console.error("Remove from cart failed:", err);
    }
    setLoading(false);
  }

  function checkout() {
    if (cart?.checkoutUrl) {
      window.location.href = cart.checkoutUrl;
    }
  }

  return (
    <CartContext.Provider value={{ cart, loading, isOpen, openCart: () => setIsOpen(true), closeCart: () => setIsOpen(false), addItem, updateItem, removeItem, checkout }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
