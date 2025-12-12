import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { User } from "../types/auth.types";
import { AUTH_STORAGE_KEY } from "../../../core/config/constants";

export interface AuthState {
  user: User | null;
  access: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

interface AuthActions {
  setAuthData: (data: Omit<AuthState, "isLoading" | "isAuthenticated">) => void;
  updateUser: (user: Partial<User>) => void;
  clearAuth: () => void;
  setLoading: (isLoading: boolean) => void;
}

const initialState: AuthState = {
  user: null,
  access: null,
  isAuthenticated: false,
  isLoading: true,
};

export const useAuthStore = create<AuthState & AuthActions>()(
  persist(
    (set, get) => ({
      ...initialState,

      setAuthData: (data) => {
        set({
          user: data.user,
          access: data.access,
          isAuthenticated: Boolean(data.user && data.access),
          isLoading: false,
        });
      },

      updateUser: (userData) => {
        const currentUser = get().user;
        if (!currentUser) return;

        set(() => ({
          user: { ...currentUser, ...userData } as User,
        }));
      },

      clearAuth: () => {
        set({
          user: null,
          access: null,
          isAuthenticated: false,
          isLoading: false,
        });
      },

      setLoading: (isLoading) => {
        set({ isLoading });
      },
    }),
    {
      name: AUTH_STORAGE_KEY, // نام کلید در LocalStorage
      storage: createJSONStorage(() => localStorage), // نوع ذخیره‌سازی

      partialize: (state) => ({
        user: state.user,
        access: state.access,
        isAuthenticated: state.isAuthenticated,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setLoading(false);
      },
    }
  )
);
