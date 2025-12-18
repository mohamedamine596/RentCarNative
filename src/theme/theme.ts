import { MD3LightTheme as DefaultTheme } from 'react-native-paper';

export const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#007AFF',
    secondary: '#5856D6',
    accent: '#FF9500',
    background: '#F2F2F7',
    surface: '#FFFFFF',
    error: '#FF3B30',
    success: '#34C759',
    text: '#000000',
    onSurface: '#000000',
    disabled: '#C7C7CC',
    placeholder: '#8E8E93',
    backdrop: 'rgba(0, 0, 0, 0.5)',
  },
  roundness: 12,
  fonts: {
    ...DefaultTheme.fonts,
    regular: {
      fontFamily: 'System',
      fontWeight: '400' as const,
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500' as const,
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '700' as const,
    },
  },
};

export type AppTheme = typeof theme;

