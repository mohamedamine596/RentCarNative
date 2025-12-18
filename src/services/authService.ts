import { api } from './api';
import { LoginCredentials, RegisterData, AuthResponse } from '../types/auth.types';
import { useUserStore } from '../store/userStore';

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/login', credentials);
      return response.data;
    } catch (error: any) {
      // En mode développement, retourner des données mock
      if (__DEV__) {
        const users = useUserStore.getState().users;
        const user = users.find(u => u.email === credentials.email);

        if (user) {
          return {
            user,
            token: 'mock-token-' + Date.now(),
          };
        }

        // Si l'utilisateur n'existe pas, c'est une erreur
        throw new Error('Email ou mot de passe incorrect');
      }
      throw error;
    }
  },

  async register(data: RegisterData): Promise<AuthResponse> {
    try {
      const response = await api.post<AuthResponse>('/auth/register', data);
      return response.data;
    } catch (error: any) {
      // En mode développement, créer un nouvel utilisateur
      if (__DEV__) {
        const newUser = {
          id: 'user-' + Date.now(),
          email: data.email,
          name: data.name,
          phone: data.phone,
          role: 'user' as const,
          createdAt: new Date().toISOString(),
          totalBookings: 0,
          blocked: false,
        };

        // Ajouter l'utilisateur au store
        useUserStore.getState().addUser(newUser);

        return {
          user: newUser,
          token: 'mock-token-' + Date.now(),
        };
      }
      throw error;
    }
  },

  async logout(): Promise<void> {
    // En mode développement, ne pas faire d'appel API
    if (__DEV__) {
      return;
    }

    try {
      await api.post('/auth/logout');
    } catch (error) {
      console.error('Logout error:', error);
    }
  },

  async refreshToken(): Promise<string> {
    const response = await api.post<{ token: string }>('/auth/refresh');
    return response.data.token;
  },
};

