import { api } from './api';
import { Car, CarFilters } from '../types/car.types';

// Données mock pour le développement
const mockCars: Car[] = [
  {
    id: '1',
    brand: 'Peugeot',
    model: '208',
    year: 2023,
    category: 'compact',
    pricePerDay: 35,
    transmission: 'manual',
    fuelType: 'essence',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=400',
    available: true,
    rating: 4.5,
    features: ['Climatisation', 'Bluetooth', 'GPS'],
    description: 'Voiture compacte idéale pour la ville',
  },
  {
    id: '2',
    brand: 'Renault',
    model: 'Clio',
    year: 2023,
    category: 'economy',
    pricePerDay: 30,
    transmission: 'manual',
    fuelType: 'diesel',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400',
    available: true,
    rating: 4.3,
    features: ['Climatisation', 'Radio'],
    description: 'Économique et fiable',
  },
  {
    id: '3',
    brand: 'BMW',
    model: 'X5',
    year: 2024,
    category: 'suv',
    pricePerDay: 120,
    transmission: 'automatic',
    fuelType: 'hybrid',
    seats: 7,
    image: 'https://images.unsplash.com/photo-1619682817104-b47f5a97582f?w=400',
    available: true,
    rating: 4.8,
    features: ['Climatisation', 'GPS', 'Cuir', 'Toit ouvrant', 'Camera de recul'],
    description: 'SUV premium avec tout le confort',
  },
  {
    id: '4',
    brand: 'Mercedes',
    model: 'Classe C',
    year: 2024,
    category: 'luxury',
    pricePerDay: 150,
    transmission: 'automatic',
    fuelType: 'hybrid',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400',
    available: true,
    rating: 4.9,
    features: ['Climatisation', 'GPS', 'Cuir', 'Sièges chauffants', 'Système audio premium'],
    description: 'Luxe et performance allemande',
  },
  {
    id: '5',
    brand: 'Tesla',
    model: 'Model 3',
    year: 2024,
    category: 'sports',
    pricePerDay: 180,
    transmission: 'automatic',
    fuelType: 'electric',
    seats: 5,
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400',
    available: true,
    rating: 4.9,
    features: ['Autopilot', 'Écran tactile', 'Recharge rapide', 'Son premium'],
    description: 'Voiture électrique haute performance',
  },
];

export const carService = {
  async getCars(filters?: CarFilters): Promise<Car[]> {
    try {
      const response = await api.get<Car[]>('/cars', { params: filters });
      return response.data;
    } catch (error) {
      // En mode développement, retourner des données mock
      if (__DEV__) {
        let filteredCars = [...mockCars];

        if (filters) {
          if (filters.category) {
            filteredCars = filteredCars.filter(car => car.category === filters.category);
          }
          if (filters.minPrice) {
            filteredCars = filteredCars.filter(car => car.pricePerDay >= filters.minPrice!);
          }
          if (filters.maxPrice) {
            filteredCars = filteredCars.filter(car => car.pricePerDay <= filters.maxPrice!);
          }
          if (filters.transmission) {
            filteredCars = filteredCars.filter(car => car.transmission === filters.transmission);
          }
          if (filters.seats) {
            filteredCars = filteredCars.filter(car => car.seats >= filters.seats!);
          }
          if (filters.available !== undefined) {
            filteredCars = filteredCars.filter(car => car.available === filters.available);
          }
        }

        return filteredCars;
      }
      throw error;
    }
  },

  async getCarById(id: string): Promise<Car> {
    try {
      const response = await api.get<Car>(`/cars/${id}`);
      return response.data;
    } catch (error) {
      // En mode développement, retourner des données mock
      if (__DEV__) {
        const car = mockCars.find(c => c.id === id);
        if (!car) throw new Error('Car not found');
        return car;
      }
      throw error;
    }
  },
};

