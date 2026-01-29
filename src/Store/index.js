import { create } from "zustand";

export const CartCount = create((set) => ({
  value: 30,
  productCount: 1,
  setCartCount: () => set(() => ({ value: 50 })),

  setIncrement: () =>
    set((state) => ({ productCount: state.productCount + 1 })),

  setDecrement: () =>
    set((state) => ({
      productCount: state.productCount > 1 ? state.productCount - 1 : 1,
    })),
}));

export const useCart = create((set) => ({
  cart: [],

  setCart: (product) => set((state) => ({ cart: [...state.cart, product] })),

  removeFromCart: (productId) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.documentId !== productId),
    })),
}));

export const domain = "https://store.skyready.online";
