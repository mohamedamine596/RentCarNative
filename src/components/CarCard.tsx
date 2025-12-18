import React from 'react';
import { StyleSheet, View, Image, TouchableOpacity } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';
import { Car } from '../types/car.types';
import { formatCurrency } from '../utils/helpers';
import { CAR_CATEGORIES } from '../constants';

interface CarCardProps {
  car: Car;
  onPress: () => void;
}

export const CarCard: React.FC<CarCardProps> = ({ car, onPress }) => {
  return (
    <Card style={styles.card} onPress={onPress}>
      <Card.Cover source={{ uri: car.image }} style={styles.image} />
      <Card.Content style={styles.content}>
        <View style={styles.header}>
          <Text variant="titleMedium" style={styles.title}>
            {car.brand} {car.model}
          </Text>
          <Chip mode="outlined" compact>
            {CAR_CATEGORIES[car.category]}
          </Chip>
        </View>

        <View style={styles.details}>
          <Text variant="bodySmall" style={styles.detail}>
            🚗 {car.transmission === 'automatic' ? 'Automatique' : 'Manuelle'}
          </Text>
          <Text variant="bodySmall" style={styles.detail}>
            ⛽ {car.fuelType}
          </Text>
          <Text variant="bodySmall" style={styles.detail}>
            👥 {car.seats} places
          </Text>
        </View>

        <View style={styles.footer}>
          <View>
            <Text variant="headlineSmall" style={styles.price}>
              {formatCurrency(car.pricePerDay)}
            </Text>
            <Text variant="bodySmall" style={styles.priceLabel}>
              par jour
            </Text>
          </View>

          <View style={styles.rating}>
            <Text variant="bodyMedium">⭐ {car.rating}</Text>
          </View>
        </View>

        {!car.available && (
          <Chip mode="flat" style={styles.unavailable}>
            Non disponible
          </Chip>
        )}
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
  image: {
    height: 180,
  },
  content: {
    paddingTop: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontWeight: 'bold',
    flex: 1,
  },
  details: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 12,
  },
  detail: {
    color: '#666',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  price: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
  priceLabel: {
    color: '#666',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  unavailable: {
    marginTop: 8,
    backgroundColor: '#FFE5E5',
  },
});

