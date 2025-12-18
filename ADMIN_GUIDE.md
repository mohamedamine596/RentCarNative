# 🔐 Guide d'Accès Administrateur - RentCar

## 📋 Credentials Admin

Pour accéder au panel d'administration, utilisez :

```
Email: admin@rentcar.com
Password: n'importe quel mot de passe (6+ caractères)
```

Par exemple : `Admin123`

---

## 🎯 Fonctionnalités Admin

### 1️⃣ Tableau de Bord Admin

Lorsque vous vous connectez avec le compte admin, vous verrez un onglet supplémentaire **⚙️ Admin** dans la barre de navigation.

**Statistiques affichées :**
- ✅ Total des réservations
- ⏳ Réservations en attente
- ✅ Réservations confirmées
- 💰 Revenu total

**Graphiques :**
- 📊 Répartition des réservations par statut (diagramme circulaire)

**Actions Rapides :**
- 📅 Gérer les Réservations
- 👥 Gérer les Utilisateurs (à venir)
- 🚗 Gérer les Voitures (à venir)

---

### 2️⃣ Gestion des Réservations

Accédez à cet écran depuis le bouton "Gérer les Réservations" sur le dashboard.

**Fonctionnalités :**
- 🔍 **Recherche** : Recherchez par marque ou modèle de voiture
- 🏷️ **Filtres** :
  - En attente (réservations qui nécessitent votre action)
  - Confirmées
  - Toutes

**Actions disponibles sur chaque réservation :**
- ✅ **Confirmer** : Valider la réservation (bouton vert)
- ❌ **Refuser** : Annuler la réservation (bouton rouge)

**Informations affichées :**
- Voiture réservée
- Client
- Dates de location
- Lieu de prise en charge
- Prix total
- Statut actuel

---

## 🚀 Comment Tester

### Étape 1 : Créer une Réservation (User)

1. Déconnectez-vous si vous êtes connecté
2. Connectez-vous avec : `test@test.com` / `Test123`
3. Allez dans l'onglet **Accueil**
4. Choisissez une voiture et cliquez dessus
5. Cliquez sur **"Réserver maintenant"**
6. Remplissez le formulaire :
   - Date début : `2025-12-20`
   - Date fin : `2025-12-25`
   - Lieu : `Paris Aéroport CDG`
7. Confirmez la réservation
8. Déconnectez-vous

### Étape 2 : Gérer la Réservation (Admin)

1. Connectez-vous avec : `admin@rentcar.com` / `Admin123`
2. Vous verrez un nouvel onglet **⚙️ Admin** apparaître
3. Cliquez sur l'onglet Admin
4. Vous verrez le tableau de bord avec 1 réservation en attente
5. Cliquez sur **"Gérer les Réservations"**
6. Vous verrez la réservation créée précédemment
7. Vous pouvez :
   - ✅ **Confirmer** la réservation
   - ❌ **Refuser** la réservation

---

## 💡 Différences User vs Admin

| Fonctionnalité | User | Admin |
|----------------|------|-------|
| **Voir les voitures** | ✅ | ✅ |
| **Faire des réservations** | ✅ | ✅ |
| **Voir ses réservations** | ✅ (seulement les siennes) | ✅ (toutes) |
| **Confirmer/Refuser réservations** | ❌ | ✅ |
| **Tableau de bord statistiques** | ❌ | ✅ |
| **Onglet Admin** | ❌ | ✅ |

---

## 🔄 Workflow Complet

```
1. User crée réservation → Statut: "En attente" 🟡

2. Admin voit notification (1 en attente)

3. Admin ouvre "Gestion des Réservations"

4. Admin clique "Confirmer" → Statut: "Confirmée" 🔵
   OU
   Admin clique "Refuser" → Statut: "Annulée" 🔴

5. User voit le statut mis à jour dans "Mes Réservations"
```

---

## 🎨 Codes Couleur des Statuts

- 🟡 **En attente** : Orange (#FF9500)
- 🔵 **Confirmée** : Bleu (#007AFF)
- 🟢 **Active** : Vert (#34C759)
- ⚫ **Terminée** : Gris (#8E8E93)
- 🔴 **Annulée** : Rouge (#FF3B30)

---

## 🔜 Fonctionnalités à Venir

### Gestion des Utilisateurs
- 👥 Liste de tous les utilisateurs
- 🔒 Bloquer/Débloquer un utilisateur
- 📊 Historique des réservations par utilisateur

### Gestion des Voitures
- 🚗 Ajouter/Modifier/Supprimer des voitures
- 📸 Upload de photos
- 💰 Modifier les prix
- ✅ Marquer disponible/indisponible

### Rapports & Analytics
- 📈 Graphiques de revenus
- 📊 Statistiques par période
- 🏆 Voitures les plus louées
- 💰 Exportation des données

---

## ✅ Vérification de l'Installation

Votre système admin est maintenant installé si vous voyez :

1. ✅ L'onglet **⚙️ Admin** apparaît quand vous êtes connecté comme admin
2. ✅ Le tableau de bord affiche les statistiques
3. ✅ Vous pouvez accéder à "Gestion des Réservations"
4. ✅ Les boutons Confirmer/Refuser fonctionnent (avec alertes de confirmation)

---

**Profitez de votre panel d'administration ! 🎉**

