import React from 'react';
import { StyleSheet, View, ScrollView, Alert } from 'react-native';
import { Avatar, Text, Button, List, Divider, Surface } from 'react-native-paper';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuthStore } from '../../store/authStore';
import { formatPhoneNumber } from '../../utils/helpers';

export const ProfileScreen = () => {
  const { user, logout } = useAuthStore();

  const handleResetData = () => {
    Alert.alert(
      '⚠️ Réinitialiser les données',
      'Cela va supprimer TOUTES les données (utilisateurs, réservations, session). Continuer ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Réinitialiser',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.clear();
              Alert.alert(
                'Succès',
                'Toutes les données ont été effacées. L\'app va redémarrer.',
                [
                  {
                    text: 'OK',
                    onPress: () => {
                      // Force l'app à recharger
                      logout();
                    },
                  },
                ]
              );
            } catch (error) {
              Alert.alert('Erreur', 'Impossible de réinitialiser les données');
            }
          },
        },
      ]
    );
  };

  const handleDebugData = async () => {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const items = await AsyncStorage.multiGet(keys);

      let debugInfo = '📊 Données AsyncStorage:\n\n';

      for (const [key, value] of items) {
        if (key.includes('rentcar')) {
          debugInfo += `🔑 ${key}:\n`;
          if (value) {
            const parsed = JSON.parse(value);
            if (key.includes('users')) {
              debugInfo += `  👥 ${parsed.state?.users?.length || 0} utilisateurs\n`;
              parsed.state?.users?.forEach((u: any) => {
                debugInfo += `    - ${u.name} (${u.email})\n`;
              });
            } else if (key.includes('bookings')) {
              debugInfo += `  📅 ${parsed.state?.bookings?.length || 0} réservations\n`;
              parsed.state?.bookings?.forEach((b: any) => {
                debugInfo += `    - ${b.id} (userId: ${b.userId})\n`;
              });
            } else if (key.includes('auth')) {
              debugInfo += `  🔐 User: ${parsed.state?.user?.name || 'None'}\n`;
            }
          }
          debugInfo += '\n';
        }
      }

      Alert.alert('🐛 Debug Info', debugInfo, [
        { text: 'OK' },
        {
          text: 'Copier',
          onPress: () => console.log(debugInfo),
        },
      ]);
    } catch (error) {
      Alert.alert('Erreur', 'Impossible de lire les données');
    }
  };

  if (!user) {
    return null;
  }

  const initials = user.name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase();

  return (
    <ScrollView style={styles.container}>
      <Surface style={styles.header} elevation={2}>
        <Avatar.Text size={80} label={initials} style={styles.avatar} />
        <Text variant="headlineSmall" style={styles.name}>
          {user.name}
        </Text>
        <Text variant="bodyLarge" style={styles.email}>
          {user.email}
        </Text>
      </Surface>

      <Surface style={styles.section} elevation={1}>
        <List.Section>
          <List.Subheader>Informations personnelles</List.Subheader>
          <List.Item
            title="Email"
            description={user.email}
            left={(props) => <List.Icon {...props} icon="email" />}
          />
          <Divider />
          <List.Item
            title="Téléphone"
            description={formatPhoneNumber(user.phone)}
            left={(props) => <List.Icon {...props} icon="phone" />}
          />
          <Divider />
          <List.Item
            title="Rôle"
            description={user.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
            left={(props) => <List.Icon {...props} icon="account" />}
          />
        </List.Section>
      </Surface>

      <Surface style={styles.section} elevation={1}>
        <List.Section>
          <List.Subheader>Paramètres</List.Subheader>
          <List.Item
            title="Modifier le profil"
            left={(props) => <List.Icon {...props} icon="pencil" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="Mes réservations"
            left={(props) => <List.Icon {...props} icon="calendar" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="Notifications"
            left={(props) => <List.Icon {...props} icon="bell" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
          <Divider />
          <List.Item
            title="Aide et support"
            left={(props) => <List.Icon {...props} icon="help-circle" />}
            right={(props) => <List.Icon {...props} icon="chevron-right" />}
            onPress={() => {}}
          />
        </List.Section>
      </Surface>

      {user.role === 'admin' && (
        <Surface style={styles.section} elevation={1}>
          <List.Section>
            <List.Subheader>Administration</List.Subheader>
            <List.Item
              title="🐛 Voir les données (Debug)"
              description="Afficher le contenu d'AsyncStorage"
              left={(props) => <List.Icon {...props} icon="bug" color="#007AFF" />}
              onPress={handleDebugData}
              titleStyle={{ color: '#007AFF' }}
            />
            <Divider />
            <List.Item
              title="🗑️ Réinitialiser les données"
              description="Effacer toutes les données (users, réservations)"
              left={(props) => <List.Icon {...props} icon="delete-forever" color="#FF3B30" />}
              onPress={handleResetData}
              titleStyle={{ color: '#FF3B30' }}
            />
          </List.Section>
        </Surface>
      )}

      <View style={styles.logoutContainer}>
        <Button
          mode="contained"
          onPress={logout}
          buttonColor="#FF3B30"
          style={styles.logoutButton}
        >
          Se déconnecter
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
  header: {
    alignItems: 'center',
    padding: 32,
    backgroundColor: '#FFFFFF',
  },
  avatar: {
    backgroundColor: '#007AFF',
    marginBottom: 16,
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  email: {
    color: '#8E8E93',
  },
  section: {
    marginTop: 16,
    backgroundColor: '#FFFFFF',
  },
  logoutContainer: {
    padding: 16,
    marginTop: 32,
    marginBottom: 32,
  },
  logoutButton: {
    paddingVertical: 6,
  },
});

