export const API_URL = __DEV__
  ? 'http://localhost:3000/api'
  : 'https://api.rentcar.com';

export const STORAGE_KEYS = {
  AUTH_TOKEN: '@rentcar_token',
  USER_DATA: '@rentcar_user',
} as const;

export const CAR_CATEGORIES = {
  economy: 'Économique',
  compact: 'Compacte',
  suv: 'SUV',
  luxury: 'Luxe',
  sports: 'Sport',
} as const;

export const BOOKING_STATUS = {
  pending: 'En attente',
  confirmed: 'Confirmée',
  active: 'En cours',
  completed: 'Terminée',
  cancelled: 'Annulée',
} as const;

export const TRANSMISSION_TYPES = {
  manual: 'Manuelle',
  automatic: 'Automatique',
} as const;

export const FUEL_TYPES = {
  essence: 'Essence',
  diesel: 'Diesel',
  electric: 'Électrique',
  hybrid: 'Hybride',
} as const;

export const LOCATIONS = [
  'Paris Aéroport CDG',
  'Paris Aéroport Orly',
  'Paris Centre',
  'Lyon Part-Dieu',
  'Marseille Aéroport',
  'Nice Aéroport',
  'Toulouse Blagnac',
  'Bordeaux Mérignac',
] as const;

