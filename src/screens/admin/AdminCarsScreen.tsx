import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList, Alert } from 'react-native';
import { Text, Card, Chip, Searchbar, Button, FAB } from 'react-native-paper';
import { useCarStore } from '../../store/carStore';
import { LoadingSpinner, EmptyState } from '../../components';
import { formatCurrency } from '../../utils/helpers';
import { CAR_CATEGORIES } from '../../constants';
import { Car } from '../../types/car.types';

export const AdminCarsScreen = () => {
  const { cars, isLoading, fetchCars } = useCarStore();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const filteredCars = cars.filter(car =>
    searchQuery
      ? car.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        car.model.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  const handleToggleAvailability = (car: Car) => {
    Alert.alert(
      car.available ? 'Marquer comme indisponible' : 'Marquer comme disponible',
      `Voulez-vous marquer ${car.brand} ${car.model} comme ${
        car.available ? 'indisponible' : 'disponible'
      } ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          onPress: () => {
            console.log('Toggle availability:', car.id);
          },
        },
      ]
    );
  };

  const handleEdit = (car: Car) => {
    console.log('Éditer voiture:', car.id);
  };

  const handleDelete = (car: Car) => {
    Alert.alert(
      'Supprimer la voiture',
      `Êtes-vous sûr de vouloir supprimer ${car.brand} ${car.model} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Supprimer',
          style: 'destructive',
          onPress: () => {
            console.log('Supprimer voiture:', car.id);
          },
        },
      ]
    );
  };

  const renderCar = ({ item }: { item: Car }) => (
    <Card style={styles.card}>
      <Card.Cover source={{ uri: item.image }} style={styles.image} />
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <Text variant="titleMedium" style={styles.carName}>
              {item.brand} {item.model}
            </Text>
            <Text variant="bodySmall" style={styles.carYear}>
              {item.year}
            </Text>
          </View>
          <Chip
            mode="flat"
            style={{
              backgroundColor: item.available ? '#34C759' : '#FF3B30',
            }}
            textStyle={{ color: '#FFFFFF' }}
          >
            {item.available ? 'Disponible' : 'Indisponible'}
          </Chip>
        </View>

        <View style={styles.details}>
          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Catégorie :
            </Text>
            <Text variant="bodyMedium">{CAR_CATEGORIES[item.category]}</Text>
          </View>
          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Prix/jour :
            </Text>
            <Text variant="titleMedium" style={styles.price}>
              {formatCurrency(item.pricePerDay)}
            </Text>
          </View>
          <View style={styles.detailRow}>
            <Text variant="bodySmall" style={styles.label}>
              Note :
            </Text>
            <Text variant="bodyMedium">⭐ {item.rating}</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <Button
            mode="outlined"
            onPress={() => handleEdit(item)}
            style={styles.actionButton}
            compact
          >
            Modifier
          </Button>
          <Button
            mode="outlined"
            onPress={() => handleToggleAvailability(item)}
            style={styles.actionButton}
            textColor={item.available ? '#FF9500' : '#34C759'}
            compact
          >
            {item.available ? 'Désactiver' : 'Activer'}
          </Button>
          <Button
            mode="outlined"
            onPress={() => handleDelete(item)}
            style={styles.actionButton}
            textColor="#FF3B30"
            compact
          >
            Supprimer
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  if (isLoading && cars.length === 0) {
    return <LoadingSpinner message="Chargement des voitures..." />;
  }

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Rechercher une voiture..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <View style={styles.summary}>
        <Text variant="bodyMedium" style={styles.summaryText}>
          {filteredCars.length} voiture{filteredCars.length > 1 ? 's' : ''} •{' '}
          {cars.filter(c => c.available).length} disponible
          {cars.filter(c => c.available).length > 1 ? 's' : ''}
        </Text>
      </View>

      {filteredCars.length === 0 ? (
        <EmptyState
          icon="🚗"
          title="Aucune voiture"
          message="Aucune voiture ne correspond à vos critères"
        />
      ) : (
        <FlatList
          data={filteredCars}
          keyExtractor={item => item.id}
          renderItem={renderCar}
          contentContainerStyle={styles.list}
          refreshing={isLoading}
          onRefresh={fetchCars}
        />
      )}

      <FAB
        icon="plus"
        label="Ajouter"
        style={styles.fab}
        onPress={() => console.log('Ajouter une voiture')}
      />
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
  summary: {
    padding: 16,
    paddingTop: 8,
  },
  summaryText: {
    color: '#8E8E93',
  },
  card: {
    marginHorizontal: 16,
    marginVertical: 8,
    elevation: 2,
  },
  image: {
    height: 180,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: 12,
    marginBottom: 12,
  },
  headerLeft: {
    flex: 1,
  },
  carName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  carYear: {
    color: '#8E8E93',
  },
  details: {
    gap: 8,
    marginBottom: 12,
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
  },
  actionButton: {
    flex: 1,
  },
  list: {
    paddingBottom: 80,
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
    backgroundColor: '#007AFF',
  },
});

