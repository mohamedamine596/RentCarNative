export const formatDate = (date: string | Date): string => {
  const d = new Date(date);
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
};

export const calculateDaysBetween = (start: string, end: string): number => {
  const startDate = new Date(start);
  const endDate = new Date(end);
  const diff = endDate.getTime() - startDate.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
};

export const calculateTotalPrice = (pricePerDay: number, startDate: string, endDate: string): number => {
  const days = calculateDaysBetween(startDate, endDate);
  return pricePerDay * days;
};

export const isDateValid = (date: string): boolean => {
  const d = new Date(date);
  return d instanceof Date && !isNaN(d.getTime());
};

export const isStartDateBeforeEndDate = (startDate: string, endDate: string): boolean => {
  return new Date(startDate) < new Date(endDate);
};

export const formatPhoneNumber = (phone: string): string => {
  // Format: 06 12 34 56 78
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})$/);
  if (match) {
    return match.slice(1).join(' ');
  }
  return phone;
};

