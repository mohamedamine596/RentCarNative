# 🚗 RentCar - Application de Location de Voitures

Application mobile de location de voitures développée avec React Native (Expo), TypeScript et une architecture moderne.

## 📱 Fonctionnalités

- ✅ **Authentification** : Inscription et connexion sécurisées
- 🚗 **Catalogue de voitures** : Navigation et recherche parmi différentes catégories
- 📋 **Détails des voitures** : Informations complètes avec images et équipements
- 📅 **Réservations** : Système de réservation complet avec calcul automatique du prix
- 👤 **Profil utilisateur** : Gestion des informations personnelles
- 📊 **Historique** : Suivi de toutes vos réservations

## 🛠️ Technologies Utilisées

### Core
- **React Native** (via Expo)
- **TypeScript** pour la sécurité du code
- **React Navigation** (Stack, Bottom Tabs) pour la navigation

### État et données
- **Zustand** pour la gestion d'état globale
- **Axios** pour les appels API
- **AsyncStorage** pour la persistance locale

### UI/UX
- **React Native Paper** pour les composants Material Design
- **React Hook Form** + **Zod** pour la validation des formulaires
- **React Native Reanimated** pour les animations

## 📁 Structure du Projet

```
RentCarApp/
├── src/
│   ├── components/         # Composants réutilisables
│   │   ├── CarCard.tsx
│   │   ├── BookingCard.tsx
│   │   ├── CustomInput.tsx
│   │   ├── LoadingSpinner.tsx
│   │   └── EmptyState.tsx
│   ├── navigation/         # Configuration de navigation
│   │   ├── RootNavigator.tsx
│   │   ├── AuthNavigator.tsx
│   │   ├── MainNavigator.tsx
│   │   └── TabNavigator.tsx
│   ├── screens/            # Écrans de l'application
│   │   ├── auth/           # Authentification
│   │   │   ├── LoginScreen.tsx
│   │   │   └── RegisterScreen.tsx
│   │   ├── home/           # Accueil
│   │   │   └── HomeScreen.tsx
│   │   ├── car/            # Voitures
│   │   │   └── CarDetailsScreen.tsx
│   │   ├── booking/        # Réservations
│   │   │   ├── BookingFormScreen.tsx
│   │   │   └── BookingListScreen.tsx
│   │   └── profile/        # Profil
│   │       └── ProfileScreen.tsx
│   ├── services/           # Services API
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── carService.ts
│   │   └── bookingService.ts
│   ├── store/              # Stores Zustand
│   │   ├── authStore.ts
│   │   ├── carStore.ts
│   │   └── bookingStore.ts
│   ├── types/              # Types TypeScript
│   │   ├── auth.types.ts
│   │   ├── car.types.ts
│   │   ├── booking.types.ts
│   │   └── navigation.types.ts
│   ├── schemas/            # Schémas de validation Zod
│   │   ├── loginSchema.ts
│   │   ├── registerSchema.ts
│   │   └── bookingSchema.ts
│   ├── utils/              # Utilitaires
│   │   ├── storage.ts
│   │   └── helpers.ts
│   ├── constants/          # Constantes
│   │   └── index.ts
│   └── theme/              # Configuration du thème
│       └── theme.ts
├── App.tsx                 # Point d'entrée
└── package.json
```

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v14 ou supérieur)
- npm ou yarn
- Expo CLI
- Application Expo Go sur votre téléphone (pour tester)

### Installation

1. **Cloner le projet** (si applicable)
```bash
cd RentCarApp
```

2. **Installer les dépendances** (déjà fait)
```bash
npm install
```

3. **Lancer l'application**
```bash
npm start
```

### Commandes disponibles

- `npm start` : Démarre le serveur de développement Expo
- `npm run android` : Lance sur Android
- `npm run ios` : Lance sur iOS (macOS uniquement)
- `npm run web` : Lance dans le navigateur

## 📝 Mode Développement

L'application utilise des **données mockées** pour le développement. Les services API retournent des données factices lorsque `__DEV__` est `true`.

### Données de test

**Connexion :**
- Email : n'importe quel email valide
- Mot de passe : n'importe quel mot de passe (6+ caractères)

**Voitures disponibles :**
- 5 voitures pré-configurées de différentes catégories
- Filtres fonctionnels (catégorie, prix, transmission, etc.)

## 🔐 Authentification

L'application utilise un système d'authentification JWT simulé :
1. Les credentials sont validés localement
2. Un token mock est généré
3. Le token et les données utilisateur sont stockés dans AsyncStorage
4. La session est automatiquement restaurée au démarrage

## 🎨 Personnalisation du Thème

Le thème est configuré dans `src/theme/theme.ts` et peut être personnalisé :

```typescript
export const theme = {
  colors: {
    primary: '#007AFF',      // Couleur principale
    secondary: '#5856D6',    // Couleur secondaire
    accent: '#FF9500',       // Couleur d'accent
    // ...
  },
  roundness: 12,             // Bordures arrondies
};
```

## 🔄 Gestion d'État avec Zustand

Trois stores principaux :
- **authStore** : Authentification et utilisateur
- **carStore** : Catalogue de voitures et filtres
- **bookingStore** : Réservations

Exemple d'utilisation :
```typescript
const { cars, fetchCars } = useCarStore();
const { login } = useAuthStore();
```

## 📱 Navigation

Architecture de navigation à 3 niveaux :
1. **Root Navigator** : Gère Auth vs Main
2. **Main Navigator** : Stack principal avec détails et formulaires
3. **Tab Navigator** : Navigation par onglets (Accueil, Réservations, Profil)

## 🔌 API Backend (Production)

Pour connecter à une vraie API :
1. Modifier `API_URL` dans `src/constants/index.ts`
2. Retirer les conditions `if (__DEV__)` des services
3. Implémenter la vraie logique API

## 📦 Dépendances Principales

```json
{
  "@react-navigation/native": "^7.x",
  "@react-navigation/stack": "^7.x",
  "@react-navigation/bottom-tabs": "^7.x",
  "zustand": "^5.x",
  "axios": "^1.x",
  "react-native-paper": "^5.x",
  "react-hook-form": "^7.x",
  "zod": "^4.x",
  "@react-native-async-storage/async-storage": "^2.x"
}
```

## 🐛 Débogage

- Utilisez **React DevTools** pour inspecter les composants
- Les logs API sont affichés dans la console
- Les erreurs de formulaire sont affichées via Snackbar

## 📈 Prochaines Étapes

- [ ] Connexion à une vraie API backend
- [ ] Ajout de paiements (Stripe)
- [ ] Notifications push
- [ ] Mode hors-ligne
- [ ] Tests unitaires et E2E
- [ ] Internationalisation (i18n)
- [ ] Dashboard admin
- [ ] Graphiques avec Victory Native

## 📄 Licence

Projet éducatif - Libre d'utilisation

## 👨‍💻 Auteur

Développé avec ❤️ pour apprendre React Native

---

**Note** : Cette application est actuellement en mode développement avec des données mockées. Pour une utilisation en production, vous devrez connecter une vraie API backend.

