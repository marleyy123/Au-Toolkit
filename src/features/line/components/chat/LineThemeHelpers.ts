import React from 'react';
import { LineChatData } from '../../../../types';
import { formatChatTime } from '../../../../utils/chatTimeUtils';

export const formatLineTimestamp = (rawTime?: string): string => {
  return formatChatTime(rawTime, '12.00');
};

export const getLineCurrentTime = (): string => {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  return `${hours}.${minutes}`;
};

export const getLineAspectClass = (aspectRatio?: LineChatData['aspectRatio']): string => {
  switch (aspectRatio) {
    case '1:1':
      return 'aspect-square';
    case '4:5':
      return 'aspect-[4/5]';
    case '9:16':
    default:
      return 'aspect-[9/16]';
  }
};

export interface LineResolvedThemeStyles {
  activeThemePreset: string;
  wallpaperStyle: React.CSSProperties;
  headerStyle: React.CSSProperties;
  outerInputBarStyle: React.CSSProperties;
  inputBoxStyle: React.CSSProperties;
  inputTextColor: string;
  activeSenderBg: string;
  activeReceiverBg: string;
  activeSenderText: string;
  activeReceiverText: string;
  isDarkCanvas: boolean;
  effectiveTimestampColor: string;
  effectiveReadStatusColor: string;
  unifiedBottomIconColor: string;
  effectiveHeaderTextColor: string;
  effectiveHeaderActionColor: string;
}

export const resolveLineThemeStyles = (data: LineChatData): LineResolvedThemeStyles => {
  const {
    headerBgStyle = 'light-gray',
    headerCustomBgColor = '#F3F4F6',
    headerTextColor,
    themePreset = 'classic-sky',
    chatWallpaperType = 'default-sky',
    chatWallpaperColor = '#82A2C6',
    chatWallpaperUrl,
    useCustomColors = false,
    senderBubbleColor = '#06C755',
    receiverBubbleColor = '#FFFFFF',
    senderTextColor = '#000000',
    receiverTextColor = '#000000',
    actionIconsColor = '#06C755',
    plusButtonColor = '#06C755',
  } = data || {};

  const activeThemePreset = useCustomColors
    ? themePreset || 'classic-sky'
    : themePreset === 'dark'
    ? 'dark'
    : 'classic-sky';

  const wallpaperStyle: React.CSSProperties = (() => {
    if (chatWallpaperType === 'custom-image' && chatWallpaperUrl) {
      return {
        backgroundImage: `url("${chatWallpaperUrl.replace(/"/g, '\\"')}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      };
    }
    if (activeThemePreset === 'dark') {
      return { backgroundColor: (useCustomColors ? chatWallpaperColor : undefined) || '#18181B' };
    }
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') {
      return { backgroundColor: (useCustomColors ? chatWallpaperColor : undefined) || '#EDF7F2' };
    }
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') {
      return { backgroundColor: (useCustomColors ? chatWallpaperColor : undefined) || '#2A0F1A' };
    }
    if (activeThemePreset === 'peach-cream') {
      return { backgroundColor: (useCustomColors ? chatWallpaperColor : undefined) || '#FFF3EC' };
    }
    if (useCustomColors && chatWallpaperColor) {
      return { backgroundColor: chatWallpaperColor };
    }
    return {
      background: 'linear-gradient(180deg, #82A2C6 0%, #9EB8D6 100%)',
    };
  })();

  const activeSenderBg =
    useCustomColors && senderBubbleColor
      ? senderBubbleColor
      : activeThemePreset === 'dark'
      ? '#06C755'
      : activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green'
      ? '#20C76A'
      : activeThemePreset === 'wine' || activeThemePreset === 'soft-red'
      ? '#8F294B'
      : activeThemePreset === 'peach-cream'
      ? '#F29A83'
      : '#06C755';

  const activeReceiverBg =
    useCustomColors && receiverBubbleColor
      ? receiverBubbleColor
      : activeThemePreset === 'dark'
      ? '#27272A'
      : activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green'
      ? '#FFFFFF'
      : activeThemePreset === 'wine' || activeThemePreset === 'soft-red'
      ? '#5A2639'
      : activeThemePreset === 'peach-cream'
      ? '#FFFFFF'
      : '#FFFFFF';

  const activeSenderText =
    useCustomColors && senderTextColor
      ? senderTextColor
      : activeThemePreset === 'dark'
      ? '#FFFFFF'
      : activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green'
      ? '#FFFFFF'
      : activeThemePreset === 'wine' || activeThemePreset === 'soft-red'
      ? '#FFFFFF'
      : activeThemePreset === 'peach-cream'
      ? '#FFFFFF'
      : '#1F2937';

  const activeReceiverText =
    useCustomColors && receiverTextColor
      ? receiverTextColor
      : activeThemePreset === 'dark'
      ? '#F4F4F5'
      : activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green'
      ? '#334155'
      : activeThemePreset === 'wine' || activeThemePreset === 'soft-red'
      ? '#FFF4F6'
      : activeThemePreset === 'peach-cream'
      ? '#5F4A45'
      : '#1F2937';

  const isDarkCanvas =
    activeThemePreset === 'dark' ||
    activeThemePreset === 'blue-gutter' ||
    activeThemePreset === 'cyber-neon' ||
    activeThemePreset === 'wine' ||
    activeThemePreset === 'soft-red';

  const effectiveTimestampColor = (() => {
    if (useCustomColors && data.timestampColor && data.timestampColor.trim() !== '') return data.timestampColor;
    if (activeThemePreset === 'classic-sky' || (!activeThemePreset && !chatWallpaperColor)) return '#FFFFFF';
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') return '#166534';
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') return '#FFD4DF';
    if (activeThemePreset === 'peach-cream') return '#8F4F42';
    if (activeThemePreset === 'pastel-pink') return '#DB2777';
    if (activeThemePreset === 'pastel-purple') return '#6D28D9';
    if (activeThemePreset === 'pastel-blue') return '#0369A1';
    if (isDarkCanvas) return '#FFFFFF';
    return '#334155';
  })();

  const effectiveReadStatusColor = effectiveTimestampColor;

  const unifiedBottomIconColor = (() => {
    if (useCustomColors && plusButtonColor) return plusButtonColor;
    if (useCustomColors && actionIconsColor) return actionIconsColor;
    if (activeThemePreset === 'classic-sky') return '#64748B';
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') return '#278653';
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') return '#F2A9BC';
    if (activeThemePreset === 'peach-cream') return '#A65D4E';
    if (activeThemePreset === 'pastel-pink') return '#DB2777';
    if (activeThemePreset === 'pastel-purple') return '#7C3AED';
    if (activeThemePreset === 'pastel-blue') return '#0284C7';
    if (activeThemePreset === 'blue-gutter') return '#60A5FA';
    if (activeThemePreset === 'dark') return '#06C755';
    return (useCustomColors ? actionIconsColor : undefined) || (isDarkCanvas ? 'rgba(255, 255, 255, 0.8)' : '#64748B');
  })();

  const effectiveHeaderTextColor = (() => {
    if (useCustomColors && headerTextColor) return headerTextColor;
    if (activeThemePreset === 'classic-sky') return '#FFFFFF';
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') return '#166534';
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') return '#FFF1F4';
    if (activeThemePreset === 'peach-cream') return '#8F4F42';
    if (activeThemePreset === 'pastel-pink') return '#DB2777';
    if (activeThemePreset === 'pastel-purple') return '#6D28D9';
    if (activeThemePreset === 'pastel-blue') return '#0369A1';
    if (activeThemePreset === 'blue-gutter') return '#60A5FA';
    if (activeThemePreset === 'dark') return '#F4F4F5';
    return (useCustomColors ? headerTextColor : undefined) || '#1F2937';
  })();

  const effectiveHeaderActionColor = (() => {
    if (useCustomColors && actionIconsColor) return actionIconsColor;
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') return '#166534';
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') return '#FFD4DF';
    if (activeThemePreset === 'peach-cream') return '#A65D4E';
    return effectiveHeaderTextColor;
  })();

  const headerStyle: React.CSSProperties = (() => {
    if (headerBgStyle === 'wallpaper') {
      return { backgroundColor: 'transparent', borderBottom: '1px solid transparent' };
    }
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') {
      return { backgroundColor: (useCustomColors ? headerCustomBgColor : undefined) || '#FFFFFF', borderBottom: '1px solid #C9D9D2' };
    }
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') {
      return { backgroundColor: (useCustomColors ? headerCustomBgColor : undefined) || '#4A1728', borderBottom: '1px solid #5A1E32' };
    }
    if (activeThemePreset === 'peach-cream') {
      return { backgroundColor: (useCustomColors ? headerCustomBgColor : undefined) || '#FFF9F5', borderBottom: '1px solid #F5E5DC' };
    }
    if (useCustomColors && headerBgStyle === 'custom' && headerCustomBgColor) {
      return { backgroundColor: headerCustomBgColor };
    }
    if (useCustomColors && headerCustomBgColor) {
      return { backgroundColor: headerCustomBgColor };
    }
    if (activeThemePreset === 'classic-sky') return { backgroundColor: '#263147' };
    if (activeThemePreset === 'pastel-pink') return { backgroundColor: '#FFFFFF', borderBottom: '1px solid #FCE7F3' };
    if (activeThemePreset === 'pastel-purple') return { backgroundColor: '#FFFFFF', borderBottom: '1px solid #EDE9FE' };
    if (activeThemePreset === 'pastel-blue') return { backgroundColor: '#FFFFFF', borderBottom: '1px solid #E0F2FE' };
    if (activeThemePreset === 'blue-gutter') return { backgroundColor: '#0F172A' };
    if (activeThemePreset === 'dark') return { backgroundColor: '#18181B' };
    return { backgroundColor: '#F3F4F6' };
  })();

  const outerInputBarStyle: React.CSSProperties = (() => {
    const customBottomBg = useCustomColors ? data.bottomBarBgColor : undefined;
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') {
      return { backgroundColor: customBottomBg || '#E3EEE9', borderTop: '1px solid #C9D9D2', boxShadow: 'none' };
    }
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') {
      return { backgroundColor: customBottomBg || '#24141C', borderTop: '1px solid #3E1B29', boxShadow: 'none' };
    }
    if (activeThemePreset === 'peach-cream') {
      return { backgroundColor: customBottomBg || '#F5E5DC', borderTop: '1px solid #E6CCC2', boxShadow: 'none' };
    }
    if (customBottomBg) {
      return { backgroundColor: customBottomBg, borderTop: isDarkCanvas ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(0, 0, 0, 0.08)' };
    }
    if (activeThemePreset === 'classic-sky') {
      return { backgroundColor: 'rgba(255, 255, 255, 0.96)', borderTop: '1px solid rgba(0, 0, 0, 0.06)' };
    }
    if (activeThemePreset === 'blue-gutter') {
      return { backgroundColor: '#0F172A', borderTop: '1px solid #1E293B' };
    }
    if (activeThemePreset === 'dark') {
      return { backgroundColor: '#18181B', borderTop: '1px solid #27272A' };
    }
    if (isDarkCanvas) {
      return { backgroundColor: 'rgba(15, 23, 42, 0.95)', borderTop: '1px solid rgba(255, 255, 255, 0.1)' };
    }
    if (activeThemePreset === 'pastel-pink') {
      return { backgroundColor: '#FFFFFF', borderTop: '1px solid #FBCFE8', boxShadow: 'none' };
    }
    if (activeThemePreset === 'pastel-purple') {
      return { backgroundColor: '#FFFFFF', borderTop: '1px solid #DDD6FE', boxShadow: 'none' };
    }
    if (activeThemePreset === 'pastel-blue') {
      return { backgroundColor: '#FFFFFF', borderTop: '1px solid #BAE6FD', boxShadow: 'none' };
    }
    return { backgroundColor: 'rgba(255, 255, 255, 0.95)', borderTop: '1px solid rgba(0, 0, 0, 0.08)' };
  })();

  const inputBoxStyle: React.CSSProperties = (() => {
    const customInputBg = useCustomColors ? data.inputBgColor : undefined;
    const customInputBorder = useCustomColors ? data.inputBorderColor : undefined;
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') {
      return { backgroundColor: customInputBg || '#FFFFFF', borderColor: customInputBorder || '#C9D9D2' };
    }
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') {
      return { backgroundColor: customInputBg || '#35212B', borderColor: customInputBorder || '#70505D' };
    }
    if (activeThemePreset === 'peach-cream') {
      return { backgroundColor: customInputBg || '#FFFFFF', borderColor: customInputBorder || '#E6CCC2' };
    }
    if (customInputBg || customInputBorder) {
      return { backgroundColor: customInputBg || '#FFFFFF', borderColor: customInputBorder || '#E2E8F0' };
    }
    if (activeThemePreset === 'dark') {
      return { backgroundColor: '#27272A', borderColor: '#3F3F46' };
    }
    if (isDarkCanvas) {
      return { backgroundColor: 'rgba(255, 255, 255, 0.12)', borderColor: 'rgba(255, 255, 255, 0.18)' };
    }
    if (activeThemePreset === 'classic-sky') {
      return { backgroundColor: 'rgba(243, 244, 246, 0.95)', borderColor: 'rgba(229, 231, 235, 0.9)' };
    }
    if (activeThemePreset === 'pastel-pink') {
      return { backgroundColor: '#FFF1F6', borderColor: '#F9A8D4' };
    }
    if (activeThemePreset === 'pastel-purple') {
      return { backgroundColor: '#F5F3FF', borderColor: '#C4B5FD' };
    }
    if (activeThemePreset === 'pastel-blue') {
      return { backgroundColor: '#F0F9FF', borderColor: '#7DD3FC' };
    }
    return { backgroundColor: 'rgba(243, 244, 246, 0.9)', borderColor: 'rgba(229, 231, 235, 0.9)' };
  })();

  const inputTextColor = (() => {
    if (useCustomColors && data.inputTextColor) return data.inputTextColor;
    if (activeThemePreset === 'soft-sage' || activeThemePreset === 'yellow-green') return '#334155';
    if (activeThemePreset === 'wine' || activeThemePreset === 'soft-red') return '#FFF1F4';
    if (activeThemePreset === 'peach-cream') return '#5F4A45';
    return isDarkCanvas ? '#FFFFFF' : '#1F2937';
  })();

  return {
    activeThemePreset,
    wallpaperStyle,
    headerStyle,
    outerInputBarStyle,
    inputBoxStyle,
    inputTextColor,
    activeSenderBg,
    activeReceiverBg,
    activeSenderText,
    activeReceiverText,
    isDarkCanvas,
    effectiveTimestampColor,
    effectiveReadStatusColor,
    unifiedBottomIconColor,
    effectiveHeaderTextColor,
    effectiveHeaderActionColor,
  };
};
