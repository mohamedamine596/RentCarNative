import React, { useEffect } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { BookingCard, LoadingSpinner, EmptyState } from '../../components';
import { useBookingStore } from '../../store/bookingStore';
import { useNavigation } from '@react-navigation/native';

export const BookingListScreen = () => {
  const navigation = useNavigation();
  const { bookings, isLoading, fetchBookings, cancelBooking } = useBookingStore();

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleCancel = async (id: string) => {
    try {
      await cancelBooking(id);
    } catch (error) {
      console.error('Error cancelling booking:', error);
    }
  };

  if (isLoading && bookings.length === 0) {
    return <LoadingSpinner message="Chargement des réservations..." />;
  }

  if (bookings.length === 0) {
    return (
      <EmptyState
        icon="📅"
        title="Aucune réservation"
        message="Vous n'avez pas encore de réservation"
        actionLabel="Voir les voitures"
        onAction={() => navigation.navigate('Home' as never)}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <BookingCard
            booking={item}
            onPress={() => {}}
            onCancel={handleCancel}
          />
        )}
        contentContainerStyle={styles.list}
        refreshing={isLoading}
        onRefresh={fetchBookings}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  list: {
    paddingVertical: 8,
  },
});

