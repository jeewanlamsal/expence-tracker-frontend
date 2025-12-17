/**Central place to manage user session across the entire app.
🧩 Used in:
Login/Register pages
Dashboard page
Navbar (later, for logout and displaying username) */
import { create } from "zustand";

interface User {
  _id: string;
  name: string;
  email: string;
  token: string;
}

interface UserStore {
  user: User | null;
  setUser: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  setUser: (user) => {
    localStorage.setItem("token", user.token);
    set({ user });
  },
  logout: () => {
    localStorage.removeItem("token");
    set({ user: null });
  },
}));
