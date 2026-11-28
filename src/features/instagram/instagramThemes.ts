import { InstagramTheme } from '../../types';

export interface InstagramThemeStyle {
  id: InstagramTheme;
  label: string;
  bgClass: string;
  bgStyle?: React.CSSProperties;
  textClass: string;
  subtextClass: string;
  borderClass: string;
  cardClass: string;
  accentHex: string;
}

export const INSTAGRAM_THEMES: Record<InstagramTheme, InstagramThemeStyle> = {
  light: {
    id: 'light',
    label: 'Light',
    bgClass: 'bg-white',
    textClass: 'text-neutral-950',
    subtextClass: 'text-neutral-500',
    borderClass: 'border-neutral-200',
    cardClass: 'bg-neutral-50',
    accentHex: '#0095f6',
  },
  dark: {
    id: 'dark',
    label: 'Dark',
    bgClass: 'bg-black',
    textClass: 'text-white',
    subtextClass: 'text-neutral-400',
    borderClass: 'border-neutral-800',
    cardClass: 'bg-neutral-900',
    accentHex: '#0095f6',
  },
  'sunset-glow': {
    id: 'sunset-glow',
    label: 'Sunset Glow',
    bgClass: 'bg-gradient-to-br from-[#2b102f] via-[#511845] to-[#900c3f]',
    textClass: 'text-amber-50',
    subtextClass: 'text-rose-200/80',
    borderClass: 'border-rose-300/20',
    cardClass: 'bg-white/10',
    accentHex: '#ff6f61',
  },
  'matcha-latte': {
    id: 'matcha-latte',
    label: 'Matcha Latte',
    bgClass: 'bg-gradient-to-br from-[#f1f6ec] via-[#e4eedc] to-[#d5e5c8]',
    textClass: 'text-[#1e3320]',
    subtextClass: 'text-[#4f6d51]',
    borderClass: 'border-[#b9cfa8]',
    cardClass: 'bg-white/70',
    accentHex: '#4f7942',
  },
  'berry-rush': {
    id: 'berry-rush',
    label: 'Berry Rush',
    bgClass: 'bg-gradient-to-br from-[#1b0b2e] via-[#3b0f54] to-[#7a165a]',
    textClass: 'text-pink-50',
    subtextClass: 'text-fuchsia-200/80',
    borderClass: 'border-fuchsia-300/20',
    cardClass: 'bg-white/10',
    accentHex: '#e1306c',
  },
};

export const getInstagramThemeStyle = (theme?: InstagramTheme): InstagramThemeStyle =>
  INSTAGRAM_THEMES[theme || 'light'] || INSTAGRAM_THEMES.light;
