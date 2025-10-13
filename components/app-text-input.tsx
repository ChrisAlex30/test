import * as React from 'react';
import { View } from 'react-native';
import { HelperText, Text, TextInput, useTheme } from 'react-native-paper';

type Status = 'default' | 'success' | 'error' | 'disabled';

type Props = {
  label: string;
  value: string;
  onChangeText?: (t: string) => void;
  supportingText?: string;
  status?: Status;
  clearable?: boolean;
  leftIcon?: string;
  style?: any;
  disabled?: boolean;
  screenWidth?:number
};

export default function AppTextInput({
  label,
  value,
  onChangeText,
  supportingText,
  status = 'default',
  clearable,
  //leftIcon = 'close-circle-outline',
  style,
  disabled,
  screenWidth=220
}: Props) {
  const theme = useTheme();

  const palette = {
    default: {
      underline: theme.colors.outline,
      active: theme.colors.onSurface,
      text: theme.colors.onSurface,
      helper: theme.colors.onSurfaceVariant,
      icon: theme.colors.onSurfaceVariant,
      supportingText:theme.colors.onSurfaceVariant
    },
    success: {
      underline: theme.colors.primary,
      active: theme.colors.primary,
      text: theme.colors.onSurface,
      helper: theme.colors.primary,
      icon: theme.colors.primary,
      supportingText:theme.colors.onSurface
    },
    error: {
      underline: theme.colors.error,
      active: theme.colors.error,
      text: theme.colors.onSurface,
      helper: theme.colors.error,
      icon: theme.colors.error,
      supportingText:theme.colors.onSurfaceVariant
    },
    disabled: {
      underline: theme.colors.surfaceDisabled,
      active: theme.colors.surfaceDisabled,
      text: theme.colors.onSurfaceDisabled,
      helper: theme.colors.onSurfaceDisabled,
      icon: theme.colors.onSurfaceDisabled,
      supportingText:theme.colors.onSurfaceVariant
    },
  } as const;

  const c = palette[disabled ? 'disabled' : status];

  return (
    <View style={{ width: screenWidth }}>
      {/* Small top-left label like the Figma shot */}
      <Text variant="labelSmall" style={{ color: c.helper, marginBottom: 4, marginLeft:16 }}>
        {label}
      </Text>

      <TextInput
        mode="flat"                            // underline style
        value={value}
        onChangeText={onChangeText}
        placeholder="Input"
        editable={!disabled}
        underlineColor={c.underline}           // idle underline
        activeUnderlineColor={c.active}        // focused / success / error underline
        textColor={c.text}
        selectionColor={c.active}
        style={[{ backgroundColor: 'transparent' }, style]}
        // left={
        //   <TextInput.Icon icon={leftIcon} color={c.icon} />
        // }
        right={
          status === 'error'
            ? <TextInput.Icon icon="alert-circle" color={c.icon} />
            : clearable
              ? <TextInput.Icon icon="close-circle-outline" color={c.icon} onPress={() => onChangeText?.('')} />
              : undefined
        }
        // ensures the floating internal label (if you use it) picks the active color
        theme={{ colors: { primary: c.active } }}
      />

      {supportingText ? (
        <HelperText
          type={status === 'error' ? 'error' : 'info'}
          style={{ color: c.supportingText, marginTop: 2 }}
          visible
        >
          {supportingText}
        </HelperText>
      ) : null}
    </View>
  );
}
