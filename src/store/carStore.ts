import { create } from 'zustand';
import { CarState } from '../types/car.types';
import { carService } from '../services/carService';

export const useCarStore = create<CarState>((set, get) => ({
  cars: [],
  selectedCar: null,
  filters: {},
  isLoading: false,

  fetchCars: async () => {
    set({ isLoading: true });
    try {
      const filters = get().filters;
      const cars = await carService.getCars(filters);
      set({ cars, isLoading: false });
    } catch (error) {
      console.error('Error fetching cars:', error);
      set({ isLoading: false });
      throw error;
    }
  },

  fetchCarById: async (id) => {
    set({ isLoading: true });
    try {
      const car = await carService.getCarById(id);
      set({ selectedCar: car, isLoading: false });
    } catch (error) {
      console.error('Error fetching car:', error);
      set({ isLoading: false });
      throw error;
    }
  },

  setFilters: (filters) => {
    set({ filters });
  },

  clearFilters: () => {
    set({ filters: {} });
  },
}));

