import { create } from "zustand";
import { PRODUCTS, Product, AdClass } from "./mockData";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface StoreState {
  products: Product[];
  cart: CartItem[];
  
  // Product Actions
  addProduct: (product: Omit<Product, "id" | "created_at" | "updated_at">) => void;
  deleteProduct: (id: string) => void;
  updateProduct: (id: string, updates: Partial<Product>) => void;
  promoteProduct: (productId: string, adClass: AdClass) => void;
  
  // Cart Actions
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, delta: number) => void;
  clearCart: () => void;
}

export const useStore = create<StoreState>((set) => ({
  products: PRODUCTS,
  cart: [],
  
  addProduct: (newProduct) => set((state) => ({
    products: [
      {
        ...newProduct,
        id: `p_${Date.now()}`,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      } as Product,
      ...state.products
    ]
  })),

  deleteProduct: (id) => set((state) => ({
    products: state.products.filter(p => p.id !== id)
  })),

  updateProduct: (id, updates) => set((state) => ({
    products: state.products.map(p => 
      p.id === id ? { ...p, ...updates } : p
    )
  })),

  promoteProduct: (productId, adClass) => set((state) => ({
    products: state.products.map(p => 
      p.id === productId ? { ...p, ad_class: adClass } : p
    )
  })),

  addToCart: (product) => set((state) => {
    const existing = state.cart.find(item => item.product.id === product.id);
    if (existing) {
      return {
        cart: state.cart.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        )
      };
    }
    return { cart: [...state.cart, { product, quantity: 1 }] };
  }),

  removeFromCart: (productId) => set((state) => ({
    cart: state.cart.filter(item => item.product.id !== productId)
  })),

  updateCartQuantity: (productId, delta) => set((state) => ({
    cart: state.cart.map(item => {
      if (item.product.id === productId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    })
  })),

  clearCart: () => set({ cart: [] })
}));
