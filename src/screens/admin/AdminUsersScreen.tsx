import React, { useState, useEffect } from 'react';
import { StyleSheet, View, FlatList, Alert } from 'react-native';
import { Text, Card, Chip, Searchbar, Avatar, Button } from 'react-native-paper';
import { EmptyState, LoadingSpinner } from '../../components';
import { useUserStore } from '../../store/userStore';
import { useFocusEffect } from '@react-navigation/native';

export const AdminUsersScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const users = useUserStore((state) => state.users);
  const blockUser = useUserStore((state) => state.blockUser);
  const unblockUser = useUserStore((state) => state.unblockUser);
  const [isLoading] = useState(false);

  // Rafraîchir les utilisateurs à chaque fois que l'écran devient visible
  useFocusEffect(
    React.useCallback(() => {
      // Force un re-render pour récupérer les dernières données du store
      const currentUsers = useUserStore.getState().users;
      console.log('📊 Utilisateurs actuels:', currentUsers.length);
    }, [])
  );

  const filteredUsers = users.filter(user =>
    searchQuery
      ? user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  const getRoleColor = (role: string) => {
    return role === 'admin' ? '#007AFF' : '#8E8E93';
  };

  const getStatusColor = (blocked?: boolean) => {
    return blocked ? '#FF3B30' : '#34C759';
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  const handleBlockToggle = (userId: string, isBlocked: boolean) => {
    Alert.alert(
      isBlocked ? 'Débloquer l\'utilisateur' : 'Bloquer l\'utilisateur',
      isBlocked
        ? 'Voulez-vous débloquer cet utilisateur ?'
        : 'Voulez-vous bloquer cet utilisateur ?',
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Confirmer',
          style: isBlocked ? 'default' : 'destructive',
          onPress: () => {
            if (isBlocked) {
              unblockUser(userId);
            } else {
              blockUser(userId);
            }
          },
        },
      ]
    );
  };

  const renderUser = ({ item }: { item: typeof users[0] }) => (
    <Card style={styles.card}>
      <Card.Content>
        <View style={styles.header}>
          <View style={styles.userInfo}>
            <Avatar.Text
              size={48}
              label={getInitials(item.name)}
              style={{ backgroundColor: getRoleColor(item.role) }}
            />
            <View style={styles.userDetails}>
              <View style={styles.nameRow}>
                <Text variant="titleMedium" style={styles.userName}>
                  {item.name}
                </Text>
                <Chip
                  mode="flat"
                  compact
                  style={{ backgroundColor: getRoleColor(item.role) + '20' }}
                  textStyle={{ color: getRoleColor(item.role), fontSize: 10 }}
                >
                  {item.role === 'admin' ? 'ADMIN' : 'USER'}
                </Chip>
              </View>
              <Text variant="bodySmall" style={styles.email}>
                {item.email}
              </Text>
              <Text variant="bodySmall" style={styles.phone}>
                📱 {item.phone}
              </Text>
            </View>
          </View>
          <Chip
            mode="flat"
            compact
            style={{ backgroundColor: getStatusColor(item.blocked) + '20' }}
            textStyle={{ color: getStatusColor(item.blocked) }}
          >
            {item.blocked ? 'Bloqué' : 'Actif'}
          </Chip>
        </View>

        <View style={styles.stats}>
          <View style={styles.statItem}>
            <Text variant="bodySmall" style={styles.statLabel}>
              Réservations
            </Text>
            <Text variant="titleMedium" style={styles.statValue}>
              {item.totalBookings || 0}
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text variant="bodySmall" style={styles.statLabel}>
              Membre depuis
            </Text>
            <Text variant="bodyMedium" style={styles.statValue}>
              {item.createdAt
                ? new Date(item.createdAt).toLocaleDateString('fr-FR', {
                    month: 'short',
                    year: 'numeric',
                  })
                : 'N/A'}
            </Text>
          </View>
        </View>

        {item.role !== 'admin' && (
          <View style={styles.actions}>
            <Button
              mode="outlined"
              onPress={() => console.log('Voir détails:', item.id)}
              style={styles.actionButton}
              compact
            >
              Voir Détails
            </Button>
            <Button
              mode="outlined"
              onPress={() => handleBlockToggle(item.id, item.blocked || false)}
              style={styles.actionButton}
              textColor="#FF3B30"
              compact
            >
              {item.blocked ? 'Débloquer' : 'Bloquer'}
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
          placeholder="Rechercher un utilisateur..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
      </View>

      <View style={styles.summary}>
        <Text variant="bodyMedium" style={styles.summaryText}>
          {filteredUsers.length} utilisateur{filteredUsers.length > 1 ? 's' : ''} trouvé
          {filteredUsers.length > 1 ? 's' : ''}
        </Text>
      </View>

      {isLoading ? (
        <LoadingSpinner message="Chargement des utilisateurs..." />
      ) : filteredUsers.length === 0 ? (
        <EmptyState
          icon="👥"
          title="Aucun utilisateur"
          message="Aucun utilisateur ne correspond à vos critères"
        />
      ) : (
        <FlatList
          data={filteredUsers}
          keyExtractor={item => item.id}
          renderItem={renderUser}
          contentContainerStyle={styles.list}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  userInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  userDetails: {
    marginLeft: 12,
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 4,
  },
  userName: {
    fontWeight: 'bold',
  },
  email: {
    color: '#8E8E93',
    marginBottom: 2,
  },
  phone: {
    color: '#8E8E93',
  },
  stats: {
    flexDirection: 'row',
    gap: 24,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#F2F2F7',
  },
  statItem: {
    flex: 1,
  },
  statLabel: {
    color: '#8E8E93',
    marginBottom: 4,
  },
  statValue: {
    fontWeight: 'bold',
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12,
  },
  actionButton: {
    flex: 1,
  },
  list: {
    paddingBottom: 16,
  },
});

