import React, { useId } from 'react';
import { TikTokDMData } from '../../../types';
import { normalizeColor } from '../../../utils/colorUtils';

export const QUICK_EMOJIS = [
  '😭',
  '❤️',
  '😂',
  '🥺',
  '✨',
  '🔥',
  '👍',
  '🙏',
  '💀',
  '🤍',
  '🫶',
  '😮',
];

export const BUILTIN_STICKER_PACK = [
  { id: 'st-love', emoji: '🫶', label: 'LOVE U' },
  { id: 'st-cry', emoji: '😭😭', label: 'HUHU' },
  { id: 'st-slay', emoji: '✨🔥', label: 'SLAY' },
  { id: 'st-pls', emoji: '🥺👉👈', label: 'PLS' },
  { id: 'st-lol', emoji: '💀💀', label: 'LMAO' },
  { id: 'st-hug', emoji: '🫂🤍', label: 'HUG' },
];

export const TikTokShareArrow = ({ isDark }: { isDark: boolean }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={`w-4 h-4 ${isDark ? 'text-neutral-100' : 'text-neutral-800'}`}
  >
    <path d="M14 5V1.5L22 9L14 16.5V13C7 13 3 17 1 22C2 15 6 7 14 5Z" />
  </svg>
);

export const TikTokGalleryIcon = ({
  className = 'w-[22px] h-[22px]',
}: {
  className?: string;
}) => {
  const maskId = useId();
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <rect x="2" y="2" width="16" height="15.5" rx="3.5" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <rect
          x="6"
          y="6"
          width="14.5"
          height="14"
          rx="2.5"
          transform="rotate(10 13 13)"
          opacity="0.85"
        />
      </g>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.5 3A2.5 2.5 0 0 0 2 5.5v11A2.5 2.5 0 0 0 4.5 19h11a2.5 2.5 0 0 0 2.5-2.5v-11A2.5 2.5 0 0 0 15.5 3h-11zm9.5 3.2a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zm-10 10.8l4.8-6.2 5.2 6.2H4z"
      />
    </svg>
  );
};

export const TikTokStickerIcon = ({
  className = 'w-[22px] h-[22px]',
}: {
  className?: string;
}) => {
  const maskId = useId();
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <path d="M 12.6 22.5 Q 13.5 13.5 22.5 12.6 L 24 24 Z" fill="black" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-3.2 8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zm6.4 0a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z"
        />
      </g>
      <path d="M 14.6 21.3 Q 15.3 15.3 21.3 14.6 Q 19.6 19.6 14.6 21.3 Z" />
    </svg>
  );
};

export const TikTokPlusCircleIcon = ({
  className = 'w-[20px] h-[20px]',
}: {
  className?: string;
}) => {
  const maskId = useId();
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <line
            x1="12"
            y1="7.4"
            x2="12"
            y2="16.6"
            stroke="black"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="7.4"
            y1="12"
            x2="16.6"
            y2="12"
            stroke="black"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </mask>
      </defs>
      <circle cx="12" cy="12" r="9.8" mask={`url(#${maskId})`} />
    </svg>
  );
};

export const TikTokCameraIcon = ({
  className = 'w-[22px] h-[22px]',
}: {
  className?: string;
}) => {
  const maskId = useId();
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <defs>
        <mask id={maskId}>
          <rect width="24" height="24" fill="white" />
          <circle cx="12" cy="13.3" r="4.6" fill="black" />
        </mask>
      </defs>
      <path
        mask={`url(#${maskId})`}
        d="M9.1 3.8a1.9 1.9 0 0 0-1.55.8L6.4 6.2H4.2A2.7 2.7 0 0 0 1.5 8.9v9.8A2.7 2.7 0 0 0 4.2 21.4h15.6a2.7 2.7 0 0 0 2.7-2.7V8.9a2.7 2.7 0 0 0-2.7-2.7h-2.2l-1.15-1.6a1.9 1.9 0 0 0-1.55-.8H9.1z"
      />
      <circle cx="12" cy="13.3" r="2.8" />
    </svg>
  );
};

export const TikTokSendFilledIcon = ({
  className = 'w-3.5 h-3.5',
}: {
  className?: string;
}) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M21.6 2.4a1.1 1.1 0 0 0-1.15-.26L2.95 8.58a1.1 1.1 0 0 0-.08 2.04l6.26 2.86 5.95-5.95a.75.75 0 1 1 1.06 1.06l-5.95 5.95 2.86 6.26a1.1 1.1 0 0 0 2.04-.08l6.44-17.5a1.1 1.1 0 0 0-.23-1.12z" />
  </svg>
);

export const TikTokMicIcon = ({
  className = 'w-[22px] h-[22px]',
}: {
  className?: string;
}) => (
  <svg viewBox="0 0 24 24" className={className}>
    <rect x="8.6" y="2" width="6.8" height="13.2" rx="3.4" fill="currentColor" />
    <path
      d="M5.2 8.5v3.8a6.8 6.8 0 0 0 13.6 0V8.5"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 19.1v2.9"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  </svg>
);

export const getHexLuminance = (col?: string): number | null => {
  if (!col) return null;
  const s = col.trim();
  const hexMatch = s.match(/^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/);
  if (!hexMatch) return null;
  let hex = hexMatch[1];
  if (hex.length === 3) {
    hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
  }
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return (0.299 * r + 0.587 * g + 0.114 * b) / 255;
};

export const ensureReadableBubbleText = (bg: string, preferredText: string): string => {
  const bgLum = getHexLuminance(bg);
  const txtLum = getHexLuminance(preferredText);
  if (bgLum === null || txtLum === null) return preferredText;
  if (bgLum > 0.62 && txtLum > 0.58) return '#161823';
  if (bgLum < 0.36 && txtLum < 0.42) return '#FFFFFF';
  return preferredText;
};

export const parseDurationSeconds = (dur?: string): number => {
  if (!dur) return 12;
  const parts = dur.split(':').map((n) => parseInt(n, 10));
  if (parts.length === 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
    return Math.max(1, parts[0] * 60 + parts[1]);
  }
  const num = parseInt(dur, 10);
  return isNaN(num) ? 12 : Math.max(1, num);
};

export const getTikTokAspectClass = (aspectRatio?: TikTokDMData['aspectRatio']) => {
  switch (aspectRatio) {
    case '1:1':
      return 'aspect-square';
    case '9:16':
      return 'aspect-[9/16]';
    case '4:5':
    default:
      return 'aspect-[4/5]';
  }
};

export interface ResolvedTikTokDMTheme {
  isDark: boolean;
  useCustom: boolean;
  outgoingBg: string;
  outgoingText: string;
  incomingBg: string;
  incomingText: string;
  customCanvasBg: string | undefined;
  customHdrBg: string | undefined;
  customHdrText: string | undefined;
  customIcnColor: string | undefined;
  customPillBgVal: string | undefined;
  customSecTextColor: string | undefined;
  hasWallpaper: boolean;
  surfaceBg: string;
  borderHairline: string;
  mutedText: string;
  pillSurface: string;
}

export const resolveTikTokDMTheme = (safeData: TikTokDMData): ResolvedTikTokDMTheme => {
  const {
    themeMode = 'light',
    themePreset = 'tiktok_blue',
    backgroundColor = '',
    backgroundImage = '',
    customHeaderBg = '',
    customHeaderTextColor = '',
    customIconColor = '',
    customPillBg = '',
    customSecondaryTextColor = '',
    chatBubbleThemColor = '',
    chatBubbleThemTextColor = '',
    chatBubbleMeColor = '',
    chatBubbleMeTextColor = '',
  } = safeData;

  const isDark = themeMode === 'dark' || themePreset === 'dark';
  const useCustom = Boolean(safeData.useCustomColors);
  const outgoingBg =
    useCustom && chatBubbleMeColor ? normalizeColor(chatBubbleMeColor) || '#0095F6' : '#0095F6';
  const rawOutgoingText =
    useCustom && chatBubbleMeTextColor ? normalizeColor(chatBubbleMeTextColor) || '#FFFFFF' : '#FFFFFF';
  const outgoingText = ensureReadableBubbleText(outgoingBg, rawOutgoingText);

  const incomingBg =
    useCustom && chatBubbleThemColor
      ? normalizeColor(chatBubbleThemColor) || (isDark ? '#262629' : '#F1F1F2')
      : isDark
      ? '#262629'
      : '#F1F1F2';
  const rawIncomingText =
    useCustom && chatBubbleThemTextColor
      ? normalizeColor(chatBubbleThemTextColor) || (isDark ? '#FFFFFF' : '#161823')
      : isDark
      ? '#FFFFFF'
      : '#161823';
  const incomingText = ensureReadableBubbleText(incomingBg, rawIncomingText);

  const customCanvasBg = useCustom && backgroundColor ? normalizeColor(backgroundColor) : undefined;
  const customHdrBg = useCustom && customHeaderBg ? normalizeColor(customHeaderBg) : undefined;
  const customHdrText = useCustom && customHeaderTextColor ? normalizeColor(customHeaderTextColor) : undefined;
  const customIcnColor = useCustom && customIconColor ? normalizeColor(customIconColor) : undefined;
  const customPillBgVal = useCustom && customPillBg ? normalizeColor(customPillBg) : undefined;
  const customSecTextColor =
    useCustom && customSecondaryTextColor ? normalizeColor(customSecondaryTextColor) : undefined;
  const hasWallpaper = Boolean(backgroundImage && backgroundImage.trim() !== '');

  const surfaceBg = isDark ? 'bg-[#0E0E10] text-white' : 'bg-white text-[#161823]';
  const borderHairline = isDark ? 'border-[#232327]' : 'border-[#EBECEF]';
  const mutedText = isDark ? 'text-neutral-400' : 'text-[#6E717C]';
  const pillSurface = isDark
    ? 'bg-[#1F1F23] text-white border-[#2B2B30]'
    : 'bg-[#F1F1F2] text-[#161823] border-[#E4E5E9]';

  return {
    isDark,
    useCustom,
    outgoingBg,
    outgoingText,
    incomingBg,
    incomingText,
    customCanvasBg,
    customHdrBg,
    customHdrText,
    customIcnColor,
    customPillBgVal,
    customSecTextColor,
    hasWallpaper,
    surfaceBg,
    borderHairline,
    mutedText,
    pillSurface,
  };
};

