import React, { useEffect } from 'react';
import { StyleSheet, View, ScrollView } from 'react-native';
import { Text, Card, Button, Surface } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import { useBookingStore } from '../../store/bookingStore';
import { useCarStore } from '../../store/carStore';
import { LoadingSpinner } from '../../components';

export const AdminDashboardScreen = () => {
  const navigation = useNavigation();
  const { bookings, isLoading, fetchBookings } = useBookingStore();
  const { cars, fetchCars } = useCarStore();

  useEffect(() => {
    fetchBookings();
    fetchCars();
  }, []);

  if (isLoading) {
    return <LoadingSpinner message="Chargement du tableau de bord..." />;
  }

  // Statistiques
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
  const activeBookings = bookings.filter(b => b.status === 'active').length;
  const totalRevenue = bookings
    .filter(b => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.totalPrice, 0);

  // Données pour les graphiques
  const bookingsByStatus = [
    { x: 'En attente', y: pendingBookings },
    { x: 'Confirmées', y: confirmedBookings },
    { x: 'Actives', y: activeBookings },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text variant="headlineMedium" style={styles.title}>
        Tableau de bord Admin
      </Text>

      {/* Cartes de statistiques */}
      <View style={styles.statsGrid}>
        <Surface style={styles.statCard} elevation={2}>
          <Text variant="titleLarge" style={styles.statNumber}>
            {totalBookings}
          </Text>
          <Text variant="bodyMedium" style={styles.statLabel}>
            Total Réservations
          </Text>
        </Surface>

        <Surface style={styles.statCard} elevation={2}>
          <Text variant="titleLarge" style={[styles.statNumber, { color: '#FF9500' }]}>
            {pendingBookings}
          </Text>
          <Text variant="bodyMedium" style={styles.statLabel}>
            En Attente
          </Text>
        </Surface>

        <Surface style={styles.statCard} elevation={2}>
          <Text variant="titleLarge" style={[styles.statNumber, { color: '#007AFF' }]}>
            {confirmedBookings}
          </Text>
          <Text variant="bodyMedium" style={styles.statLabel}>
            Confirmées
          </Text>
        </Surface>

        <Surface style={styles.statCard} elevation={2}>
          <Text variant="titleLarge" style={[styles.statNumber, { color: '#34C759' }]}>
            {totalRevenue.toFixed(2)} €
          </Text>
          <Text variant="bodyMedium" style={styles.statLabel}>
            Revenu Total
          </Text>
        </Surface>
      </View>

      {/* Statistiques détaillées */}
      <Card style={styles.chartCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.chartTitle}>
            Répartition des Réservations
          </Text>
          <View style={styles.statsDetails}>
            <View style={styles.statRow}>
              <View style={[styles.statIndicator, { backgroundColor: '#FF9500' }]} />
              <Text variant="bodyLarge" style={styles.statRowLabel}>
                En attente
              </Text>
              <Text variant="titleMedium" style={styles.statRowValue}>
                {pendingBookings}
              </Text>
            </View>
            <View style={styles.statRow}>
              <View style={[styles.statIndicator, { backgroundColor: '#007AFF' }]} />
              <Text variant="bodyLarge" style={styles.statRowLabel}>
                Confirmées
              </Text>
              <Text variant="titleMedium" style={styles.statRowValue}>
                {confirmedBookings}
              </Text>
            </View>
            <View style={styles.statRow}>
              <View style={[styles.statIndicator, { backgroundColor: '#34C759' }]} />
              <Text variant="bodyLarge" style={styles.statRowLabel}>
                Actives
              </Text>
              <Text variant="titleMedium" style={styles.statRowValue}>
                {activeBookings}
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Actions rapides */}
      <Card style={styles.actionsCard}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Actions Rapides
          </Text>

          <Button
            mode="contained"
            onPress={() => navigation.navigate('AdminBookings' as never)}
            style={styles.actionButton}
            icon="calendar-check"
          >
            Gérer les Réservations ({pendingBookings} en attente)
          </Button>

          <Button
            mode="contained"
            onPress={() => navigation.navigate('AdminUsers' as never)}
            style={styles.actionButton}
            icon="account-group"
          >
            Gérer les Utilisateurs
          </Button>

          <Button
            mode="contained"
            onPress={() => navigation.navigate('AdminCars' as never)}
            style={styles.actionButton}
            icon="car"
          >
            Gérer les Voitures ({cars.length})
          </Button>
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  title: {
    fontWeight: 'bold',
    padding: 20,
    paddingBottom: 10,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    gap: 10,
  },
  statCard: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
  },
  statNumber: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    color: '#8E8E93',
  },
  chartCard: {
    margin: 16,
    marginTop: 0,
  },
  chartTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  statsDetails: {
    gap: 12,
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
  },
  statIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  statRowLabel: {
    flex: 1,
  },
  statRowValue: {
    fontWeight: 'bold',
  },
  actionsCard: {
    margin: 16,
    marginBottom: 32,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 16,
  },
  actionButton: {
    marginBottom: 12,
    paddingVertical: 4,
  },
});