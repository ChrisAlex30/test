// Home.tsx
import AppTextInput from '@/components/app-text-input';
import * as React from 'react';
import { View } from 'react-native';
import { useTheme } from 'react-native-paper';

export default function Home() {
  const theme = useTheme();
  const [v1, setV1] = React.useState('Input');
  const [v2, setV2] = React.useState('Input');
  const [v3, setV3] = React.useState('Input');
  const [v4, setV4] = React.useState('Input');

  return (
    <View
      style={{
        flex: 1,
        paddingTop: 80,     // ✅ pushes everything down
        paddingHorizontal: 24,
        gap: 24,            // ✅ space between inputs
        backgroundColor: theme.colors.background,

      }}
    >
      {/* Default */}
      <AppTextInput
        label="Label"
        value={v1}
        onChangeText={setV1}
        supportingText="Supporting text"
        clearable
      />

      {/* Success / active (green underline + green helper + icons) */}
      <AppTextInput
        label="Label"
        value={v2}
        onChangeText={setV2}
        supportingText="Supporting text"
        status="success"
        clearable
      />

      {/* Focused look (white/primary underline) */}
      <AppTextInput
        label="Label"
        value={v3}
        onChangeText={setV3}
        supportingText="Supporting text"
        status="default"
        clearable
      />

      {/* Error (red underline + error icon + red helper) */}
      <AppTextInput
        label="Label"
        value={v4}
        onChangeText={setV4}
        supportingText="Supporting text"
        status="error"
      />

      {/* Disabled */}
      <AppTextInput
        label="Label"
        value=""
        supportingText="Supporting text"
        status="disabled"
        disabled
      />
    </View>
  );
}
