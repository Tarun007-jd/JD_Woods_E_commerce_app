import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

export const COLORS = {
  // Core dark theme
  background: '#0D0D0D',
  surface: '#1A1A2E',
  surfaceLight: '#16213E',
  surfaceElevated: '#1F2544',
  
  // Gold accent system
  accent: '#C9A84C',
  accentLight: '#E8D5A3',
  accentDark: '#9A7B2F',
  accentGlow: 'rgba(201, 168, 76, 0.25)',
  
  // Text hierarchy
  text: '#F5F5F5',
  textSecondary: '#A0A0B0',
  textMuted: '#6B6B7B',
  textDark: '#333333',
  
  // Semantic colors
  success: '#4CAF50',
  successLight: 'rgba(76, 175, 80, 0.15)',
  danger: '#FF6B6B',
  dangerLight: 'rgba(255, 107, 107, 0.15)',
  warning: '#FFB74D',
  info: '#64B5F6',
  
  // Glass effects
  glass: 'rgba(255, 255, 255, 0.06)',
  glassBorder: 'rgba(255, 255, 255, 0.1)',
  glassLight: 'rgba(255, 255, 255, 0.12)',
  
  // Gradients
  gradientStart: '#1A1A2E',
  gradientMid: '#16213E',
  gradientEnd: '#0F3460',
  
  // Shadows
  shadow: '#000000',
  shadowGold: 'rgba(201, 168, 76, 0.3)',
  
  // Misc
  white: '#FFFFFF',
  black: '#000000',
  star: '#FFD700',
  heart: '#FF6B6B',
  transparent: 'transparent',
  overlay: 'rgba(0, 0, 0, 0.6)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

export const SIZES = {
  // Screen
  width,
  height,
  
  // Spacing
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 48,
  
  // Border radius
  radiusSm: 8,
  radius: 12,
  radiusMd: 16,
  radiusLg: 20,
  radiusXl: 25,
  radiusFull: 50,
  
  // Font sizes
  fontXs: 10,
  fontSm: 12,
  fontMd: 14,
  fontBase: 16,
  fontLg: 18,
  fontXl: 20,
  fontXxl: 24,
  fontHero: 28,
  fontDisplay: 32,
  
  // Icon sizes
  iconSm: 16,
  iconMd: 20,
  iconBase: 24,
  iconLg: 28,
  iconXl: 32,
  
  // Card dimensions
  cardWidth: (width - 48) / 2,
  trendingCardWidth: 170,
  productImageHeight: 300,
};

export const FONTS = {
  h1: {
    fontSize: SIZES.fontDisplay,
    fontWeight: '800',
    color: COLORS.text,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: SIZES.fontHero,
    fontWeight: '700',
    color: COLORS.text,
  },
  h3: {
    fontSize: SIZES.fontXl,
    fontWeight: '700',
    color: COLORS.text,
  },
  h4: {
    fontSize: SIZES.fontLg,
    fontWeight: '600',
    color: COLORS.text,
  },
  body: {
    fontSize: SIZES.fontBase,
    fontWeight: '400',
    color: COLORS.textSecondary,
    lineHeight: 24,
  },
  bodyBold: {
    fontSize: SIZES.fontBase,
    fontWeight: '600',
    color: COLORS.text,
  },
  caption: {
    fontSize: SIZES.fontSm,
    fontWeight: '400',
    color: COLORS.textMuted,
  },
  price: {
    fontSize: SIZES.fontXl,
    fontWeight: '800',
    color: COLORS.accent,
  },
  priceSmall: {
    fontSize: SIZES.fontBase,
    fontWeight: '700',
    color: COLORS.accent,
  },
  button: {
    fontSize: SIZES.fontBase,
    fontWeight: '700',
    color: COLORS.white,
    letterSpacing: 0.5,
  },
};

export const SHADOWS = {
  card: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  cardGold: {
    shadowColor: COLORS.shadowGold,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 10,
  },
  soft: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 3,
  },
  elevated: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
};

export const GLASS = {
  card: {
    backgroundColor: COLORS.glass,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: SIZES.radiusMd,
  },
  cardLight: {
    backgroundColor: COLORS.glassLight,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: SIZES.radiusMd,
  },
  button: {
    backgroundColor: COLORS.glass,
    borderWidth: 1,
    borderColor: COLORS.glassBorder,
    borderRadius: SIZES.radiusFull,
  },
};
