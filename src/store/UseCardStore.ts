import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types/Product';

interface CartState {
  cart: Product[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (id: number) => void;
  updateQuantity: (id: number, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: [],

      addToCart: (product, quantity = 1) => set((state) => {
        const existing = state.cart.find((item) => item._id === product._id);
        
        if (existing) {
          return {
            cart: state.cart.map((item) =>
              item._id === product._id 
                ? { ...item, quantity: (item.quantity || 0) + quantity } 
                : item
            ),
          };
        }
        
        return { cart: [...state.cart, { ...product, quantity }] };
      }),

      removeFromCart: (id) => set((state) => ({
        cart: state.cart.filter((item) => item._id !== id),
      })),

      updateQuantity: (id, quantity) => set((state) => ({
        cart: state.cart.map((item) =>
          item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item
        ),
      })),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: 'cart-storage', // localStorage'daki anahtar adı
    }
  )
);