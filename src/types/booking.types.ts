import { Car } from './car.types';
import { User } from './auth.types';

export interface Booking {
  id: string;
  carId: string;
  userId: string;
  car?: Car;
  user?: User;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: BookingStatus;
  pickupLocation: string;
  dropoffLocation: string;
  notes?: string;
  createdAt: string;
}

export type BookingStatus = 'pending' | 'confirmed' | 'active' | 'completed' | 'cancelled';

export interface CreateBookingData {
  carId: string;
  startDate: string;
  endDate: string;
  pickupLocation: string;
  dropoffLocation: string;
  notes?: string;
}

export interface BookingState {
  bookings: Booking[];
  currentBooking: Booking | null;
  isLoading: boolean;
  fetchBookings: () => Promise<void>;
  createBooking: (data: CreateBookingData) => Promise<void>;
  cancelBooking: (id: string) => Promise<void>;
}

