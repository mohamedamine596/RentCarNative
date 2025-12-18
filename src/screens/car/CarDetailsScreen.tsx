import React, { useEffect } from 'react';
import { StyleSheet, View, ScrollView, Image } from 'react-native';
import { Text, Button, Chip, Divider } from 'react-native-paper';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { LoadingSpinner } from '../../components';
import { useCarStore } from '../../store/carStore';
import { formatCurrency } from '../../utils/helpers';
import { TRANSMISSION_TYPES, FUEL_TYPES } from '../../constants';

type RouteParams = {
  CarDetails: {
    carId: string;
  };
};

export const CarDetailsScreen = () => {
  const route = useRoute<RouteProp<RouteParams, 'CarDetails'>>();
  const navigation = useNavigation();
  const { carId } = route.params;
  const { selectedCar, isLoading, fetchCarById } = useCarStore();

  useEffect(() => {
    fetchCarById(carId);
  }, [carId]);

  if (isLoading || !selectedCar) {
    return <LoadingSpinner message="Chargement des détails..." />;
  }

  return (
    <ScrollView style={styles.container}>
      <Image source={{ uri: selectedCar.image }} style={styles.image} />

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.titleContainer}>
            <Text variant="headlineMedium" style={styles.title}>
              {selectedCar.brand}
            </Text>
            <Text variant="headlineSmall" style={styles.model}>
              {selectedCar.model}
            </Text>
          </View>
          <View style={styles.rating}>
            <Text variant="headlineSmall">⭐</Text>
            <Text variant="titleLarge" style={styles.ratingText}>
              {selectedCar.rating}
            </Text>
          </View>
        </View>

        <View style={styles.priceContainer}>
          <Text variant="displaySmall" style={styles.price}>
            {formatCurrency(selectedCar.pricePerDay)}
          </Text>
          <Text variant="bodyLarge" style={styles.priceLabel}>
            par jour
          </Text>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.specs}>
          <View style={styles.specItem}>
            <Text variant="titleSmall" style={styles.specLabel}>
              Transmission
            </Text>
            <Text variant="bodyLarge">
              {TRANSMISSION_TYPES[selectedCar.transmission]}
            </Text>
          </View>
          <View style={styles.specItem}>
            <Text variant="titleSmall" style={styles.specLabel}>
              Carburant
            </Text>
            <Text variant="bodyLarge">{FUEL_TYPES[selectedCar.fuelType]}</Text>
          </View>
          <View style={styles.specItem}>
            <Text variant="titleSmall" style={styles.specLabel}>
              Places
            </Text>
            <Text variant="bodyLarge">{selectedCar.seats} personnes</Text>
          </View>
          <View style={styles.specItem}>
            <Text variant="titleSmall" style={styles.specLabel}>
              Année
            </Text>
            <Text variant="bodyLarge">{selectedCar.year}</Text>
          </View>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Description
          </Text>
          <Text variant="bodyLarge" style={styles.description}>
            {selectedCar.description || 'Voiture bien entretenue et confortable pour tous vos déplacements.'}
          </Text>
        </View>

        <View style={styles.section}>
          <Text variant="titleLarge" style={styles.sectionTitle}>
            Équipements
          </Text>
          <View style={styles.features}>
            {selectedCar.features.map((feature, index) => (
              <Chip key={index} mode="outlined" style={styles.featureChip}>
                {feature}
              </Chip>
            ))}
          </View>
        </View>

        <Button
          mode="contained"
          onPress={() =>
            navigation.navigate('BookingForm' as never, { carId: selectedCar.id } as never)
          }
          style={styles.bookButton}
          disabled={!selectedCar.available}
        >
          {selectedCar.available ? 'Réserver maintenant' : 'Non disponible'}
        </Button>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  image: {
    width: '100%',
    height: 300,
  },
  content: {
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  titleContainer: {
    flex: 1,
  },
  title: {
    fontWeight: 'bold',
  },
  model: {
    color: '#8E8E93',
  },
  rating: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontWeight: 'bold',
  },
  priceContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  price: {
    fontWeight: 'bold',
    color: '#007AFF',
  },
  priceLabel: {
    color: '#8E8E93',
  },
  divider: {
    marginVertical: 24,
  },
  specs: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  specItem: {
    flex: 1,
    minWidth: '40%',
  },
  specLabel: {
    color: '#8E8E93',
    marginBottom: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 12,
  },
  description: {
    lineHeight: 24,
    color: '#333',
  },
  features: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  featureChip: {
    marginBottom: 4,
  },
  bookButton: {
    marginTop: 16,
    paddingVertical: 6,
  },
});

