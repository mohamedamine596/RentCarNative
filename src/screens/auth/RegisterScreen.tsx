import React, { useState } from 'react';
import { StyleSheet, View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Text, Button, Surface, Snackbar } from 'react-native-paper';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigation } from '@react-navigation/native';
import { CustomInput } from '../../components';
import { registerSchema, RegisterFormData } from '../../schemas/registerSchema';
import { useAuthStore } from '../../store/authStore';

export const RegisterScreen = () => {
  const navigation = useNavigation();
  const register = useAuthStore((state) => state.register);
  const isLoading = useAuthStore((state) => state.isLoading);
  const [error, setError] = useState('');

  const { control, handleSubmit } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      setError('');
      await register(data);
    } catch (err: any) {
      setError(err.message || 'Une erreur est survenue lors de l\'inscription');
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Surface style={styles.surface} elevation={2}>
          <Text variant="headlineMedium" style={styles.title}>
            🚗 RentCar
          </Text>
          <Text variant="titleMedium" style={styles.subtitle}>
            Inscription
          </Text>

          <View style={styles.form}>
            <CustomInput
              control={control}
              name="name"
              label="Nom complet"
              placeholder="Jean Dupont"
              autoCapitalize="words"
            />

            <CustomInput
              control={control}
              name="email"
              label="Email"
              placeholder="votre@email.com"
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <CustomInput
              control={control}
              name="phone"
              label="Téléphone"
              placeholder="06 12 34 56 78"
              keyboardType="phone-pad"
            />

            <CustomInput
              control={control}
              name="password"
              label="Mot de passe"
              placeholder="Minimum 6 caractères"
              secureTextEntry
            />

            <CustomInput
              control={control}
              name="confirmPassword"
              label="Confirmer le mot de passe"
              placeholder="Retapez votre mot de passe"
              secureTextEntry
            />

            <Button
              mode="contained"
              onPress={handleSubmit(onSubmit)}
              loading={isLoading}
              disabled={isLoading}
              style={styles.button}
            >
              S'inscrire
            </Button>

            <Button
              mode="text"
              onPress={() => navigation.goBack()}
              style={styles.linkButton}
            >
              Déjà un compte ? Se connecter
            </Button>
          </View>
        </Surface>
      </ScrollView>

      <Snackbar
        visible={!!error}
        onDismiss={() => setError('')}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setError(''),
        }}
      >
        {error}
      </Snackbar>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  surface: {
    padding: 24,
    borderRadius: 16,
  },
  title: {
    textAlign: 'center',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    textAlign: 'center',
    color: '#8E8E93',
    marginBottom: 32,
  },
  form: {
    gap: 8,
  },
  button: {
    marginTop: 16,
    paddingVertical: 6,
  },
  linkButton: {
    marginTop: 8,
  },
});

