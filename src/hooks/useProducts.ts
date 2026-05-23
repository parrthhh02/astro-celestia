import { useState, useEffect } from "react";
import type { ShopifyProduct } from "@/lib/shopify";
import { getAllProducts, getCollectionProducts } from "@/lib/api";

export interface NormalizedProduct {
  id: string;
  name: string;
  handle: string;
  price: number;
  originalPrice: number;
  image: string;
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  badge: string;
  inStock: boolean;
  variantId: string;
}

function normalizeShopifyProduct(p: ShopifyProduct): NormalizedProduct {
  const variant = p.variants.edges[0]?.node;
  const price = parseFloat(variant?.price?.amount || "0");
  const compareAt = parseFloat(variant?.compareAtPrice?.amount || "0");

  return {
    id: p.id,
    name: p.title,
    handle: p.handle,
    price,
    originalPrice: compareAt > 0 ? compareAt : price,
    image: p.images.edges[0]?.node.url || "",
    images: p.images.edges.map((e) => e.node.url),
    category: p.productType || "General",
    rating: 4.7,
    reviews: Math.floor(Math.random() * 200) + 50,
    badge: p.tags[0] || "New",
    inStock: variant?.availableForSale ?? true,
    variantId: variant?.id || "",
  };
}

export function useProducts(collectionHandle?: string) {
  const [products, setProducts] = useState<NormalizedProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const fetch = async () => {
      try {
        let shopifyProducts: ShopifyProduct[];
        if (collectionHandle) {
          const result = await getCollectionProducts(collectionHandle);
          shopifyProducts = result.products;
        } else {
          shopifyProducts = await getAllProducts(20);
        }
        setProducts(shopifyProducts.map(normalizeShopifyProduct));
      } catch {
        setProducts([]);
      }
      setLoading(false);
    };
    fetch();
  }, [collectionHandle]);

  return { products, loading };
}
