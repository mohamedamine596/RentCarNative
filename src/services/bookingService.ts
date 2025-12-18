import { api } from './api';
import { Booking, CreateBookingData } from '../types/booking.types';
import { carService } from './carService';
import { useAuthStore } from '../store/authStore';
import { useUserStore } from '../store/userStore';

export const bookingService = {
  async getBookings(): Promise<Booking[]> {
    try {
      const response = await api.get<Booking[]>('/bookings');
      return response.data;
    } catch (error) {
      // En mode développement, retourner un tableau vide
      // Les bookings seront gérés directement par le store
      if (__DEV__) {
        return [];
      }
      throw error;
    }
  },

  async createBooking(data: CreateBookingData): Promise<Booking> {
    try {
      const response = await api.post<Booking>('/bookings', data);
      return response.data;
    } catch (error) {
      // En mode développement, créer le booking avec l'utilisateur connecté
      if (__DEV__) {
        const currentUser = useAuthStore.getState().user;

        if (!currentUser) {
          throw new Error('Utilisateur non connecté');
        }

        const car = await carService.getCarById(data.carId);
        const days = Math.ceil(
          (new Date(data.endDate).getTime() - new Date(data.startDate).getTime()) /
            (1000 * 60 * 60 * 24)
        );
        const totalPrice = car.pricePerDay * days;

        const newBooking: Booking = {
          id: 'booking-' + Date.now(),
          ...data,
          userId: currentUser.id, // Utilise l'ID de l'utilisateur connecté
          totalPrice,
          status: 'pending',
          createdAt: new Date().toISOString(),
          car,
          user: currentUser,
        };

        return newBooking;
      }
      throw error;
    }
  },

  async cancelBooking(id: string): Promise<void> {
    try {
      await api.delete(`/bookings/${id}`);
    } catch (error) {
      if (__DEV__) {
        const index = mockBookings.findIndex(b => b.id === id);
        if (index !== -1) {
          mockBookings[index].status = 'cancelled';
        }
        return;
      }
      throw error;
    }
  },

  async getBookingById(id: string): Promise<Booking> {
    const response = await api.get<Booking>(`/bookings/${id}`);
    return response.data;
  },
};

