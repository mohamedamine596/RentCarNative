export interface Car {
  id: string;
  brand: string;
  model: string;
  year: number;
  category: CarCategory;
  pricePerDay: number;
  transmission: 'manual' | 'automatic';
  fuelType: 'essence' | 'diesel' | 'electric' | 'hybrid';
  seats: number;
  image: string;
  images?: string[];
  available: boolean;
  rating: number;
  features: string[];
  description?: string;
}

export type CarCategory = 'economy' | 'compact' | 'suv' | 'luxury' | 'sports';

export interface CarFilters {
  category?: CarCategory;
  minPrice?: number;
  maxPrice?: number;
  transmission?: 'manual' | 'automatic';
  seats?: number;
  available?: boolean;
}

export interface CarState {
  cars: Car[];
  selectedCar: Car | null;
  filters: CarFilters;
  isLoading: boolean;
  fetchCars: () => Promise<void>;
  fetchCarById: (id: string) => Promise<void>;
  setFilters: (filters: CarFilters) => void;
  clearFilters: () => void;
}

