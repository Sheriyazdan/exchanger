import { create } from "zustand";

type User = {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
} | null;

type Theme = "light" | "dark";

interface Store {
  user: User;
  theme: Theme;
  setUser: (u: User) => void;
  setTheme: (t: Theme) => void;
}

export const useStore = create<Store>((set) => ({
  user: null,
  theme: "light",
  setUser: (u) => set({ user: u }),
  setTheme: (t) => set({ theme: t }),
}));
