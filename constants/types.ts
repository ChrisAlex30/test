import { MD3Theme } from "react-native-paper";

export type ExtendedMD3Colors = MD3Theme["colors"] & {
  success: string;
  onSuccess: string;
  error: string;
  onError: string;
  surfaceDisabled: string;
  onSurfaceDisabled: string;
  outlineVariant: string;
};

export type AppTheme = Omit<MD3Theme, "colors"> & {
  colors: ExtendedMD3Colors;
};
