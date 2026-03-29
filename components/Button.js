import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { Colors, BorderRadius, FontSizes } from '../constants/theme';

export default function Button({
  title,
  onPress,
  variant = 'primary', // primary, secondary, ghost, danger, dark
  size = 'large',       // small, medium, large
  loading = false,
  disabled = false,
  style,
  textStyle,
  icon,
}) {
  const buttonStyles = [
    styles.base,
    styles[variant],
    styles[`size_${size}`],
    disabled && styles.disabled,
    style,
  ];

  const textStyles = [
    styles.text,
    styles[`text_${variant}`],
    styles[`textSize_${size}`],
    disabled && styles.textDisabled,
    textStyle,
  ];

  return (
    <TouchableOpacity
      style={buttonStyles}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={variant === 'primary' ? '#fff' : Colors.primary} />
      ) : (
        <>
          {icon}
          <Text style={textStyles}>{title}</Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },

  // Variants
  primary: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius['2xl'],
  },
  secondary: {
    backgroundColor: Colors.surface3,
    borderRadius: BorderRadius['2xl'],
  },
  ghost: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius['2xl'],
  },
  danger: {
    backgroundColor: Colors.dangerMuted,
    borderRadius: BorderRadius['2xl'],
  },
  dark: {
    backgroundColor: Colors.surface3,
    borderRadius: BorderRadius['2xl'],
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: Colors.primary,
    borderRadius: BorderRadius['2xl'],
  },

  // Sizes
  size_small: {
    paddingVertical: 8,
    paddingHorizontal: 16,
  },
  size_medium: {
    paddingVertical: 12,
    paddingHorizontal: 20,
  },
  size_large: {
    paddingVertical: 16,
    paddingHorizontal: 24,
  },

  // Disabled
  disabled: {
    opacity: 0.5,
  },

  // Text
  text: {
    fontFamily: 'Syne_700Bold',
    letterSpacing: 0.3,
  },
  text_primary: {
    color: '#FFFFFF',
  },
  text_secondary: {
    color: Colors.text,
  },
  text_ghost: {
    color: Colors.textSecondary,
  },
  text_danger: {
    color: Colors.danger,
  },
  text_dark: {
    color: Colors.text,
  },
  text_outline: {
    color: Colors.primary,
  },
  textDisabled: {
    opacity: 0.6,
  },

  // Text sizes
  textSize_small: {
    fontSize: FontSizes.caption,
  },
  textSize_medium: {
    fontSize: FontSizes.body2,
  },
  textSize_large: {
    fontSize: FontSizes.body1,
  },
});
