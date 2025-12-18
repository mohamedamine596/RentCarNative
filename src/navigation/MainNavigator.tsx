import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { IconButton } from 'react-native-paper';
import { TabNavigator } from './TabNavigator';
import { CarDetailsScreen } from '../screens/car/CarDetailsScreen';
import { BookingFormScreen } from '../screens/booking/BookingFormScreen';
import { ProfileScreen } from '../screens/profile/ProfileScreen';
import { AdminBookingsScreen } from '../screens/admin/AdminBookingsScreen';
import { AdminUsersScreen } from '../screens/admin/AdminUsersScreen';
import { AdminCarsScreen } from '../screens/admin/AdminCarsScreen';

const Stack = createNativeStackNavigator();

export const MainNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: '#007AFF',
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      }}
    >
      <Stack.Screen
        name="Tabs"
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CarDetails"
        component={CarDetailsScreen}
        options={{
          title: 'Détails de la voiture',
          headerBackTitle: 'Retour',
        }}
      />
      <Stack.Screen
        name="BookingForm"
        component={BookingFormScreen}
        options={{
          title: 'Nouvelle réservation',
          headerBackTitle: 'Retour',
        }}
      />
      <Stack.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          title: 'Mon profil',
          headerBackTitle: 'Retour',
        }}
      />
      <Stack.Screen
        name="AdminBookings"
        component={AdminBookingsScreen}
        options={{
          title: 'Gestion des Réservations',
          headerBackTitle: 'Retour',
        }}
      />
      <Stack.Screen
        name="AdminUsers"
        component={AdminUsersScreen}
        options={{
          title: 'Gestion des Utilisateurs',
          headerBackTitle: 'Retour',
        }}
      />
      <Stack.Screen
        name="AdminCars"
        component={AdminCarsScreen}
        options={{
          title: 'Gestion des Voitures',
          headerBackTitle: 'Retour',
        }}
      />
    </Stack.Navigator>
  );
};

