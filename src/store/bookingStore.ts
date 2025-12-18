import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { BookingState } from '../types/booking.types';
import { bookingService } from '../services/bookingService';
import { carService } from '../services/carService';
import { useUserStore } from './userStore';

export const useBookingStore = create<BookingState>()(
  persist(
    (set, get) => ({
      bookings: [],
      currentBooking: null,
      isLoading: false,

      fetchBookings: async () => {
        set({ isLoading: true });
        try {
          // Récupérer les bookings bruts depuis le store persistant
          const rawBookings = get().bookings;

          // Enrichir avec les données des voitures et utilisateurs
          const enrichedBookings = await Promise.all(
            rawBookings.map(async (booking) => {
              try {
                const car = await carService.getCarById(booking.carId);
                const user = useUserStore.getState().users.find(u => u.id === booking.userId);

                return {
                  ...booking,
                  car,
                  user: user || {
                    id: booking.userId,
                    name: 'Utilisateur inconnu',
                    email: 'unknown@example.com',
                    phone: '0000000000',
                    role: 'user' as const,
                  },
                };
              } catch (err) {
                return booking;
              }
            })
          );

          set({ bookings: enrichedBookings, isLoading: false });
        } catch (error) {
          console.error('Error fetching bookings:', error);
          set({ isLoading: false });
          throw error;
        }
      },

      createBooking: async (data) => {
        set({ isLoading: true });
        try {
          const booking = await bookingService.createBooking(data);
          set((state) => ({
            bookings: [...state.bookings, booking],
            currentBooking: booking,
            isLoading: false,
          }));
        } catch (error) {
          console.error('Error creating booking:', error);
          set({ isLoading: false });
          throw error;
        }
      },

      cancelBooking: async (id) => {
        set({ isLoading: true });
        try {
          await bookingService.cancelBooking(id);
          set((state) => ({
            bookings: state.bookings.map((b) =>
              b.id === id ? { ...b, status: 'cancelled' as const } : b
            ),
            isLoading: false,
          }));
        } catch (error) {
          console.error('Error cancelling booking:', error);
          set({ isLoading: false });
          throw error;
        }
      },
    }),
    {
      name: 'rentcar-bookings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);

