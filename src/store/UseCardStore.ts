import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../types/Product';

interface CartItem extends Product {
  cartItemId: string; 
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (product: Product, quantity: number, size: string, color: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cart: [],

      addToCart: (product, quantity, size, color) => set((state) => {
        const cartItemId = `${product._id}-${size}-${color}`;
        
        const existingItemIndex = state.cart.findIndex((item) => item.cartItemId === cartItemId);

        if (existingItemIndex !== -1) {
          const updatedCart = [...state.cart];
          updatedCart[existingItemIndex] = {
            ...updatedCart[existingItemIndex],
            quantity: updatedCart[existingItemIndex].quantity + quantity
          };
          return { cart: updatedCart };
        }
        
        const newItem: CartItem = {
          ...product,
          cartItemId,
          selectedSize: size,
          selectedColor: color,
          quantity
        };

        return { cart: [...state.cart, newItem] };
      }),

      removeFromCart: (cartItemId) => set((state) => ({
        cart: state.cart.filter((item) => item.cartItemId !== cartItemId),
      })),

      updateQuantity: (cartItemId, quantity) => set((state) => ({
        cart: state.cart.map((item) =>
          item.cartItemId === cartItemId ? { ...item, quantity: Math.max(1, quantity) } : item
        ),
      })),

      clearCart: () => set({ cart: [] }),
    }),
    { name: 'cart-storage' }
  )
);