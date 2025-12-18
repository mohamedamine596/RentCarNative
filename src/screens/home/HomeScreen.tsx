import React, { useEffect, useState } from 'react';
import { StyleSheet, View, FlatList } from 'react-native';
import { Searchbar } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { CarCard, LoadingSpinner, EmptyState } from '../../components';
import { useCarStore } from '../../store/carStore';

export const HomeScreen = () => {
  const navigation = useNavigation();
  const { cars, isLoading, fetchCars } = useCarStore();
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    fetchCars();
  }, []);

  const filteredCars = cars.filter((car) =>
    `${car.brand} ${car.model}`.toLowerCase().includes(searchQuery.toLowerCase())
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

      {filteredCars.length === 0 ? (
        <EmptyState
          icon="🚗"
          title="Aucune voiture trouvée"
          message="Essayez de modifier vos critères de recherche"
          actionLabel="Réinitialiser"
          onAction={() => setSearchQuery('')}
        />
      ) : (
        <FlatList
          data={filteredCars}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CarCard
              car={item}
              onPress={() => navigation.navigate('CarDetails' as never, { carId: item.id } as never)}
            />
          )}
          contentContainerStyle={styles.list}
          refreshing={isLoading}
          onRefresh={fetchCars}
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
  list: {
    paddingVertical: 8,
  },
});

