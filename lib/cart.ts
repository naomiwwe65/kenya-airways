"use client";

import { products } from "./products";

export type CartItem = { id: string; qty: number };

const CART_KEY = "kq.cart";

function read<T>(key: string, fallback: T): T {
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function getCart() {
  return read<CartItem[]>(CART_KEY, []);
}

export function setCart(cart: CartItem[]) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event("kq-cart"));
}

export function addToCart(id: string, qty = 1) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (item) item.qty += qty;
  else cart.push({ id, qty });
  setCart(cart);
}

export function cartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}

export function cartRows() {
  return getCart()
    .map((item) => ({ ...item, product: products.find((product) => product.id === item.id) }))
    .filter((item) => item.product);
}
