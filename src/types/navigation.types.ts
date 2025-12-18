import { NavigatorScreenParams } from '@react-navigation/native';

export type RootStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainDrawerParamList>;
};

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

export type MainDrawerParamList = {
  HomeTabs: NavigatorScreenParams<HomeTabsParamList>;
  Profile: undefined;
  Admin: undefined;
};

export type HomeTabsParamList = {
  Home: undefined;
  Bookings: undefined;
  Favorites: undefined;
  Settings: undefined;
};

export type CarStackParamList = {
  CarList: undefined;
  CarDetails: { carId: string };
  BookingForm: { carId: string };
};

export type BookingStackParamList = {
  BookingList: undefined;
  BookingDetails: { bookingId: string };
};

export type ProfileStackParamList = {
  ProfileView: undefined;
  EditProfile: undefined;
};

