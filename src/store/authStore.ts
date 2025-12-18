import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState } from '../types/auth.types';
import { authService } from '../services/authService';
import { storage } from '../utils/storage';

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      isLoading: false,

      login: async (credentials) => {
        set({ isLoading: true });
        try {
          const response = await authService.login(credentials);
          await storage.setToken(response.token);
          await storage.setUserData(response.user);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      register: async (data) => {
        set({ isLoading: true });
        try {
          const response = await authService.register(data);
          await storage.setToken(response.token);
          await storage.setUserData(response.user);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            isLoading: false,
          });
        } catch (error) {
          set({ isLoading: false });
          throw error;
        }
      },

      logout: async () => {
        try {
          await authService.logout();
        } catch (error) {
          console.error('Logout error:', error);
        } finally {
          await storage.clearAll();
          set({
            user: null,
            token: null,
            isAuthenticated: false,
          });
        }
      },

      hydrate: async () => {
        set({ isLoading: true });
        try {
          const token = await storage.getToken();
          const user = await storage.getUserData();

          if (token && user) {
            set({
              user,
              token,
              isAuthenticated: true,
            });
          }
        } catch (error) {
          console.error('Hydration error:', error);
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: 'rentcar-auth-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

