import { shopifyClient, type ShopifyProduct, type ShopifyCollection, type ShopifyCart } from "./shopify";
import {
  GET_ALL_PRODUCTS,
  GET_PRODUCT_BY_HANDLE,
  GET_COLLECTIONS,
  GET_COLLECTION_PRODUCTS,
  CREATE_CART,
  ADD_TO_CART,
  UPDATE_CART_LINE,
  REMOVE_FROM_CART,
} from "./queries";

// Products
export async function getAllProducts(first = 20): Promise<ShopifyProduct[]> {
  const data = await shopifyClient.request<{ products: { edges: { node: ShopifyProduct }[] } }>(
    GET_ALL_PRODUCTS,
    { first }
  );
  return data.products.edges.map((e) => e.node);
}

export async function getProductByHandle(handle: string): Promise<ShopifyProduct | null> {
  const data = await shopifyClient.request<{ product: ShopifyProduct | null }>(
    GET_PRODUCT_BY_HANDLE,
    { handle }
  );
  return data.product;
}

// Collections
export async function getCollections(first = 10): Promise<ShopifyCollection[]> {
  const data = await shopifyClient.request<{ collections: { edges: { node: ShopifyCollection }[] } }>(
    GET_COLLECTIONS,
    { first }
  );
  return data.collections.edges.map((e) => e.node);
}

export async function getCollectionProducts(handle: string, first = 20): Promise<{ collection: ShopifyCollection; products: ShopifyProduct[] }> {
  const data = await shopifyClient.request<{
    collection: ShopifyCollection & { products: { edges: { node: ShopifyProduct }[] } };
  }>(GET_COLLECTION_PRODUCTS, { handle, first });

  return {
    collection: data.collection,
    products: data.collection.products.edges.map((e) => e.node),
  };
}

// Cart
export async function createCart(): Promise<ShopifyCart> {
  const data = await shopifyClient.request<{ cartCreate: { cart: ShopifyCart } }>(CREATE_CART);
  return data.cartCreate.cart;
}

export async function addToCart(cartId: string, variantId: string, quantity = 1): Promise<ShopifyCart> {
  const data = await shopifyClient.request<{ cartLinesAdd: { cart: ShopifyCart } }>(ADD_TO_CART, {
    cartId,
    lines: [{ merchandiseId: variantId, quantity }],
  });
  return data.cartLinesAdd.cart;
}

export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<ShopifyCart> {
  const data = await shopifyClient.request<{ cartLinesUpdate: { cart: ShopifyCart } }>(UPDATE_CART_LINE, {
    cartId,
    lines: [{ id: lineId, quantity }],
  });
  return data.cartLinesUpdate.cart;
}

export async function removeFromCart(cartId: string, lineIds: string[]): Promise<ShopifyCart> {
  const data = await shopifyClient.request<{ cartLinesRemove: { cart: ShopifyCart } }>(REMOVE_FROM_CART, {
    cartId,
    lineIds,
  });
  return data.cartLinesRemove.cart;
}
