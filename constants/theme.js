// FuelForm Design System — from prototype CSS variables
export const Colors = {
  primary: '#F97316',
  primaryDark: '#EA580C',
  primaryLight: '#FED7AA',
  primaryGlow: 'rgba(249,115,22,0.25)',
  primaryMuted: 'rgba(249,115,22,0.12)',
  primaryBorder: 'rgba(249,115,22,0.3)',

  bg: '#0A0A0F',
  bgDeep: '#07070D',
  surface: '#13131A',
  surface2: '#1C1C27',
  surface3: '#242433',

  text: '#F5F5F7',
  textSecondary: '#9B9BAD',
  textTertiary: '#5A5A72',

  success: '#22C55E',
  successMuted: 'rgba(34,197,94,0.12)',
  successBorder: 'rgba(34,197,94,0.3)',

  danger: '#EF4444',
  dangerMuted: 'rgba(239,68,68,0.12)',
  dangerBorder: 'rgba(239,68,68,0.3)',

  info: '#60A5FA',
  warning: '#FACC15',

  border: 'rgba(255,255,255,0.07)',
  borderLight: 'rgba(255,255,255,0.1)',
  glass: 'rgba(19,19,26,0.85)',

  // Light mode (for onboarding screens)
  white: '#FFFFFF',
  lightBg: '#FFFFFF',
  lightSurface: '#F8F8F8',
  lightText: '#111111',
  lightTextSecondary: '#666666',
  lightTextTertiary: '#999999',
  lightBorder: '#EEEEEE',
  amber50: '#FFF7ED',
  amber100: '#FED7AA',
  amber800: '#92400E',
  green50: '#F0FDF4',
  green200: '#BBF7D0',
  green800: '#166534',
  blue50: '#EFF6FF',
  blue200: '#BFDBFE',
  blue800: '#1E40AF',
};

export const Fonts = {
  syne: {
    regular: 'Syne_400Regular',
    medium: 'Syne_500Medium',
    semiBold: 'Syne_600SemiBold',
    bold: 'Syne_700Bold',
    extraBold: 'Syne_800ExtraBold',
  },
  dm: {
    light: 'DMSans_300Light',
    regular: 'DMSans_400Regular',
    medium: 'DMSans_500Medium',
  },
};

export const FontSizes = {
  xs: 10,
  sm: 11,
  caption: 12,
  body2: 13,
  body: 14,
  body1: 15,
  h4: 16,
  h3: 18,
  h2: 20,
  h1: 22,
  display2: 26,
  display1: 28,
  display: 32,
  hero: 36,
  mega: 40,
  giga: 48,
};

export const Spacing = {
  xs: 4,
  sm: 6,
  md: 8,
  lg: 10,
  xl: 12,
  '2xl': 14,
  '3xl': 16,
  '4xl': 20,
  '5xl': 24,
  '6xl': 28,
  '7xl': 32,
  '8xl': 40,
  '9xl': 48,
  '10xl': 64,
};

export const BorderRadius = {
  xs: 6,
  sm: 8,
  md: 10,
  lg: 12,
  xl: 14,
  '2xl': 16,
  '3xl': 20,
  '4xl': 24,
  '5xl': 44,
  pill: 9999,
};

export const Shadows = {
  card: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  glow: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 12,
  },
  phone: {
    shadowColor: '#F97316',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.1,
    shadowRadius: 40,
    elevation: 16,
  },
};
