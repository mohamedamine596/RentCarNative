import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Chip, Button } from 'react-native-paper';
import { Booking } from '../types/booking.types';
import { formatDate, formatCurrency } from '../utils/helpers';
import { BOOKING_STATUS } from '../constants';

interface BookingCardProps {
  booking: Booking;
  onPress: () => void;
  onCancel?: (id: string) => void;
}

export const BookingCard: React.FC<BookingCardProps> = ({ booking, onPress, onCancel }) => {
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

  const canCancel = booking.status === 'pending' || booking.status === 'confirmed';

  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Content>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.title}>
            {booking.car?.brand} {booking.car?.model}
          </Text>
          <Chip
            mode="flat"
            style={[styles.statusChip, { backgroundColor: getStatusColor(booking.status) + '20' }]}
            textStyle={{ color: getStatusColor(booking.status) }}
          >
            {BOOKING_STATUS[booking.status]}
          </Chip>
        </View>

        <View style={styles.dates}>
          <View style={styles.dateItem}>
            <Text variant="bodySmall" style={styles.label}>
              Début
            </Text>
            <Text variant="bodyMedium">{formatDate(booking.startDate)}</Text>
          </View>
          <Text variant="headlineSmall" style={styles.arrow}>
            →
          </Text>
          <View style={styles.dateItem}>
            <Text variant="bodySmall" style={styles.label}>
              Fin
            </Text>
            <Text variant="bodyMedium">{formatDate(booking.endDate)}</Text>
          </View>
        </View>

        <View style={styles.location}>
          <Text variant="bodySmall" style={styles.label}>
            📍 Prise en charge
          </Text>
          <Text variant="bodyMedium">{booking.pickupLocation}</Text>
        </View>

        <View style={styles.footer}>
          <View>
            <Text variant="bodySmall" style={styles.label}>
              Total
            </Text>
            <Text variant="headlineSmall" style={styles.price}>
              {formatCurrency(booking.totalPrice)}
            </Text>
          </View>

          {canCancel && onCancel && (
            <Button
              mode="outlined"
              onPress={() => onCancel(booking.id)}
              textColor="#FF3B30"
              style={styles.cancelButton}
            >
              Annuler
            </Button>
          )}
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontWeight: 'bold',
    flex: 1,
  },
  statusChip: {
    height: 28,
  },
  dates: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
  },
  dateItem: {
    flex: 1,
  },
  arrow: {
    marginHorizontal: 8,
    color: '#8E8E93',
  },
  location: {
    marginBottom: 16,
  },
  label: {
    color: '#8E8E93',
    marginBottom: 4,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E5EA',
    paddingTop: 16,
  },
  price: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
  cancelButton: {
    borderColor: '#FF3B30',
  },
});

