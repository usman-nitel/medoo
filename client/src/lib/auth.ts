import { create } from "zustand";

// Types
export type Role = "customer" | "seller" | "admin";

export interface User {
  id: string;
  email: string;
  name: string;
  role: Role;
  avatar?: string;
  storeName?: string; // For sellers
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  login: (role: Role) => void;
  logout: () => void;
}

// Mock Users
const MOCK_USERS: Record<Role, User> = {
  customer: {
    id: "cust_1",
    email: "buyer@example.com",
    name: "Alex Buyer",
    role: "customer",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  },
  seller: {
    id: "sell_1",
    email: "seller@medo.com",
    name: "Sarah Seller",
    role: "seller",
    storeName: "Tech Haven",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  admin: {
    id: "adm_1",
    email: "admin@medo.com",
    name: "System Admin",
    role: "admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
  }
};

export const useAuth = create<AuthState>((set) => ({
  user: null, // Default to logged out
  isLoading: false,
  login: (role: Role) => {
    set({ isLoading: true });
    // Simulate API delay
    setTimeout(() => {
      set({ user: MOCK_USERS[role], isLoading: false });
    }, 600);
  },
  logout: () => {
    set({ user: null });
  }
}));
