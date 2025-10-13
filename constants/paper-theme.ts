// theme.ts
import { MD3DarkTheme, MD3Theme } from 'react-native-paper';

export const appTheme: MD3Theme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    background: '#0A0A0A',
    surface: '#0A0A0A',
    onSurface: 'rgba(255,255,255,0.92)',
    onSurfaceVariant: 'rgba(255,255,255,0.60)',
    outline: 'rgba(255,255,255,0.20)',
    primary: '#9BE28B',       // focus/brand if you want
    error: '#FF524F',
  },
};
