import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList, Alert } from 'react-native';
import { Text, Card, Button, Chip, Searchbar, Divider } from 'react-native-paper';
import { useBookingStore } from '../../store/bookingStore';
import { LoadingSpinner, EmptyState } from '../../components';
import { formatDate, formatCurrency } from '../../utils/helpers';
import { BOOKING_STATUS } from '../../constants';
import { Booking } from '../../types/booking.types';

export const AdminBookingsScreen = () => {
  const { bookings, isLoading, fetchBookings } = useBookingStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed'>('pending');

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleConfirm = async (booking: Booking) => {
    Alert.alert(
      'Confirmer la réservation',
      `Voulez-vous confirmer la réservation de ${booking.car?.brand} ${booking.car?.model} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: async () => {
            // TODO: Implémenter la confirmation
            console.log('Confirmer réservation:', booking.id);
          },
        },
      ]
    );
  };

  const handleReject = async (booking: Booking) => {
    Alert.alert(
      'Annuler la réservation',
      `Voulez-vous annuler la réservation de ${booking.car?.brand} ${booking.car?.model} ?`,
      [
        { text: 'Non', style: 'cancel' },
        {
          text: 'Oui, annuler',
          style: 'destructive',
          onPress: async () => {
            // TODO: Implémenter l'annulation
            console.log('Annuler réservation:', booking.id);
          },
        },
      ]
    );
  };

  const getStatusColor = (status: Booking['status']) => {
    switch (status) {
      case 'pending':
        return '#FF9500';
      case 'confirmed':
        return '#007AFF';
      case 'active':
        return '#34C759';
      case 'completed':
        return '#8E8E93';
      case 'cancelled':
        return '#FF3B30';
      default:
        return '#8E8E93';
    }
  };

  const filteredBookings = bookings
    .filter(booking => {
      if (filter === 'all') return true;
      return booking.status === filter;
    })
    .filter(booking =>
      searchQuery
        ? booking.car?.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
          booking.car?.model.toLowerCase().includes(searchQuery.toLowerCase())
        : true
    );

  if (isLoading && bookings.length === 0) {
    return <LoadingSpinner message="Chargement des réservations..." />;
  }

  const renderBooking = ({ item }: { item: Booking }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text variant="titleMedium" style={styles.carName}>
              {item.car?.brand} {item.car?.model}
            </Text>
            <Text variant="bodySmall" style={styles.bookingId}>
              ID: {item.id.substring(0, 8)}
            </Text>
          </View>
          <Chip
            mode="flat"
            style={{ backgroundColor: getStatusColor(item.status) + '20' }}
            textStyle={{ color: getStatusColor(item.status) }}
          >
            {BOOKING_STATUS[item.status]}
          </Chip>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Client :
            </Text>
            <Text variant="bodyMedium">{item.user?.name || 'Utilisateur Test'}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Dates :
            </Text>
            <Text variant="bodyMedium">
              {formatDate(item.startDate)} - {formatDate(item.endDate)}
            </Text>
          </View>

          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Lieu :
            </Text>
            <Text variant="bodyMedium">{item.pickupLocation}</Text>
          </View>

          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Total :
            </Text>
            <Text variant="titleMedium" style={styles.price}>
              {formatCurrency(item.totalPrice)}
            </Text>
          </View>
        </View>

        {item.status === 'pending' && (
          <View style={styles.actions}>
            <Button
              mode="contained"
              onPress={() => handleConfirm(item)}
              style={[styles.actionButton, styles.confirmButton]}
              buttonColor="#34C759"
            >
              Confirmer
            </Button>
            <Button
              mode="outlined"
              onPress={() => handleReject(item)}
              style={styles.actionButton}
              textColor="#FF3B30"
            >
              Refuser
            </Button>
          </View>
        )}
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Rechercher une réservation..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <View style={styles.filterContainer}>
        <Chip
          selected={filter === 'pending'}
          onPress={() => setFilter('pending')}
          style={styles.filterChip}
        >
          En attente ({bookings.filter(b => b.status === 'pending').length})
        </Chip>
        <Chip
          selected={filter === 'confirmed'}
          onPress={() => setFilter('confirmed')}
          style={styles.filterChip}
        >
          Confirmées ({bookings.filter(b => b.status === 'confirmed').length})
        </Chip>
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={styles.filterChip}
        >
          Toutes ({bookings.length})
        </Chip>
      </View>

      {filteredBookings.length === 0 ? (
        <EmptyState
          icon="📋"
          title="Aucune réservation"
          message="Aucune réservation ne correspond à vos critères"
        />
      ) : (
        <FlatList
          data={filteredBookings}
          keyExtractor={item => item.id}
          renderItem={renderBooking}
          contentContainerStyle={styles.list}
          refreshing={isLoading}
          onRefresh={fetchBookings}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  searchContainer: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    elevation: 2,
  },
  searchbar: {
    elevation: 0,
  },
  filterContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 8,
  },
  filterChip: {
    marginRight: 8,
  },
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  headerLeft: {
    flex: 1,
  },
  carName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  bookingId: {
    color: '#8E8E93',
  },
  divider: {
    marginVertical: 12,
  },
  details: {
    gap: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#8E8E93',
  },
  price: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
  },
  actionButton: {
    flex: 1,
  },
  confirmButton: {
    backgroundColor: '#34C759',
  },
  list: {
    paddingBottom: 16,
  },
});

