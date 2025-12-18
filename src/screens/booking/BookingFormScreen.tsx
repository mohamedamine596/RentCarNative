import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Button, Surface, Snackbar } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { CustomInput } from '../../components';
import { bookingSchema, BookingFormData } from '../../schemas/bookingSchema';
import { useBookingStore } from '../../store/bookingStore';
import { useCarStore } from '../../store/carStore';
import { LOCATIONS } from '../../constants';
import { calculateTotalPrice, formatCurrency } from '../../utils/helpers';

type RouteParams = {
  BookingForm: {
    carId: string;
  };
};

export const BookingFormScreen = () => {
  const route = useRoute<RouteProp<RouteParams, 'BookingForm'>>();
  const navigation = useNavigation();
  const { carId } = route.params;
  const { selectedCar } = useCarStore();
  const { createBooking, isLoading } = useBookingStore();
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const { control, handleSubmit, watch } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      carId,
      startDate: '',
      endDate: '',
      pickupLocation: LOCATIONS[0],
      dropoffLocation: LOCATIONS[0],
      notes: '',
    },
  });

  const startDate = watch('startDate');
  const endDate = watch('endDate');

  const totalPrice =
    selectedCar && startDate && endDate
      ? calculateTotalPrice(selectedCar.pricePerDay, startDate, endDate)
      : 0;

  const onSubmit = async (data: BookingFormData) => {
    try {
      setError('');
      await createBooking(data);
      setSuccess(true);
      setTimeout(() => {
        navigation.goBack();
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de la réservation');
    }
  };

  if (!selectedCar) {
    return null;
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Surface style={styles.carInfo} elevation={1}>
          <Text variant="titleLarge" style={styles.carTitle}>
            {selectedCar.brand} {selectedCar.model}
          </Text>
          <Text variant="bodyLarge" style={styles.carPrice}>
            {formatCurrency(selectedCar.pricePerDay)} / jour
          </Text>
        </Surface>

        <Surface style={styles.form} elevation={2}>
          <Text variant="titleMedium" style={styles.formTitle}>
            Détails de la réservation
          </Text>

          <CustomInput
            control={control}
            name="startDate"
            label="Date de début"
            placeholder="YYYY-MM-DD"
          />

          <CustomInput
            control={control}
            name="endDate"
            label="Date de fin"
            placeholder="YYYY-MM-DD"
          />

          <CustomInput
            control={control}
            name="pickupLocation"
            label="Lieu de prise en charge"
            placeholder="Sélectionnez un lieu"
          />

          <CustomInput
            control={control}
            name="dropoffLocation"
            label="Lieu de restitution"
            placeholder="Sélectionnez un lieu"
          />

          <CustomInput
            control={control}
            name="notes"
            label="Notes (optionnel)"
            placeholder="Informations supplémentaires..."
            multiline
            numberOfLines={3}
          />

          {totalPrice > 0 && (
            <Surface style={styles.totalContainer} elevation={0}>
              <Text variant="titleMedium">Total estimé</Text>
              <Text variant="displaySmall" style={styles.total}>
                {formatCurrency(totalPrice)}
              </Text>
            </Surface>
          )}

          <Button
            mode="contained"
            onPress={handleSubmit(onSubmit)}
            loading={isLoading}
            disabled={isLoading}
            style={styles.button}
          >
            Confirmer la réservation
          </Button>
        </Surface>
      </ScrollView>

      <Snackbar
        visible={!!error}
        onDismiss={() => setError('')}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setError(''),
        }}
      >
        {error}
      </Snackbar>

      <Snackbar
        visible={success}
        onDismiss={() => setSuccess(false)}
        duration={2000}
        style={{ backgroundColor: '#34C759' }}
      >
        ✅ Réservation confirmée !
      </Snackbar>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollContent: {
    padding: 16,
  },
  carInfo: {
    padding: 16,
    marginBottom: 16,
    borderRadius: 12,
    backgroundColor: '#007AFF',
  },
  carTitle: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  carPrice: {
    color: '#FFFFFF',
  },
  form: {
    padding: 20,
    borderRadius: 12,
  },
  formTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  totalContainer: {
    padding: 16,
    marginTop: 16,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    alignItems: 'center',
  },
  total: {
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
  button: {
    marginTop: 24,
    paddingVertical: 6,
  },
});

