import { create } from 'zustand';
import Cookies from 'js-cookie';

interface AuthState {
  token: string | null;
  user: any | null; // Will type properly later
  setAuth: (token: string, user: any) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  token: Cookies.get('token') || null,
  user: null,
  setAuth: (token, user) => {
    Cookies.set('token', token, { expires: 7 }); // expires in 7 days
    set({ token, user });
  },
  logout: () => {
    Cookies.remove('token');
    set({ token: null, user: null });
  },
}));
