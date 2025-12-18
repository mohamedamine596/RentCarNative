import { z } from 'zod';

export const bookingSchema = z.object({
  carId: z.string().min(1, 'La voiture est requise'),
  startDate: z.string().min(1, 'La date de début est requise'),
  endDate: z.string().min(1, 'La date de fin est requise'),
  pickupLocation: z.string().min(1, 'Le lieu de prise en charge est requis'),
  dropoffLocation: z.string().min(1, 'Le lieu de restitution est requis'),
  notes: z.string().optional(),
}).refine((data) => {
  const start = new Date(data.startDate);
  const end = new Date(data.endDate);
  return start < end;
}, {
  message: 'La date de fin doit être après la date de début',
  path: ['endDate'],
}).refine((data) => {
  const start = new Date(data.startDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return start >= today;
}, {
  message: 'La date de début ne peut pas être dans le passé',
  path: ['startDate'],
});

export type BookingFormData = z.infer<typeof bookingSchema>;

