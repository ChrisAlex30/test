// src/hooks/use-app-theme.ts
import type { AppTheme } from "@/constants/types";
import { useTheme as usePaperTheme } from "react-native-paper";

export const useAppTheme = () => usePaperTheme<AppTheme>();
