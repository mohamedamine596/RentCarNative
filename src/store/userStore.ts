import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types/auth.types';

interface UserState {
  users: User[];
  isLoading: boolean;
  addUser: (user: User) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  deleteUser: (id: string) => void;
  getUsers: () => User[];
  blockUser: (id: string) => void;
  unblockUser: (id: string) => void;
}

// Utilisateurs par défaut
const defaultUsers: User[] = [
  {
    id: '1',
    name: 'Utilisateur Test',
    email: 'test@test.com',
    phone: '0612345678',
    role: 'user',
    createdAt: '2025-01-15',
    totalBookings: 3,
    blocked: false,
  },
  {
    id: 'admin-1',
    name: 'Administrateur',
    email: 'admin@rentcar.com',
    phone: '0612345678',
    role: 'admin',
    createdAt: '2024-12-01',
    totalBookings: 0,
    blocked: false,
  },
];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      users: defaultUsers,
      isLoading: false,

      addUser: (user) => {
        set((state) => ({
          users: [...state.users, user],
        }));
      },

      updateUser: (id, data) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, ...data } : user
          ),
        }));
      },

      deleteUser: (id) => {
        set((state) => ({
          users: state.users.filter((user) => user.id !== id),
        }));
      },

      getUsers: () => {
        return get().users;
      },

      blockUser: (id) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, blocked: true } : user
          ),
        }));
      },

      unblockUser: (id) => {
        set((state) => ({
          users: state.users.map((user) =>
            user.id === id ? { ...user, blocked: false } : user
          ),
        }));
      },
    }),
    {
      name: 'rentcar-users-storage', // Nom unique dans AsyncStorage
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

