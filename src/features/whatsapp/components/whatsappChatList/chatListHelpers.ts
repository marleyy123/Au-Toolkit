import { WhatsAppChatListData } from '../../../../types';

export interface ChatListPlaceholder {
  name: string;
  lastSenderName?: string;
  lastMessage: string;
  timestamp: string;
}

export interface ChatListPalette {
  isLight: boolean;
  canvasBg: string;
  headerBg: string;
  bottomNavBg: string;
  surfaceBg: string;
  searchBg: string;
  primaryText: string;
  secondaryText: string;
  senderPrefixText: string;
  timestampText: string;
  accentColor: string;
  plusBtnBg: string;
  plusBtnIcon: string;
  badgeText: string;
  activeFilterBg: string;
  activeFilterText: string;
  dividerColor: string;
  hoverBg: string;
}

export const getWaUserStorageKey = (): string => {
  try {
    const email = localStorage.getItem('au_user_email');
    if (email && email.trim()) {
      return `au_toolkit_wa_saved_custom_themes_${email.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
    }
    const rawUser =
      localStorage.getItem('au_auth_user') ||
      localStorage.getItem('au_account_user') ||
      localStorage.getItem('au_firebase_auth_user');
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.email) {
        return `au_toolkit_wa_saved_custom_themes_${parsed.email.toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
      }
      if (parsed?.uid) {
        return `au_toolkit_wa_saved_custom_themes_${parsed.uid.replace(/[^a-z0-9_]/g, '_')}`;
      }
    }
  } catch {}
  try {
    const code = localStorage.getItem('au_access_code');
    if (code && code.trim()) {
      return `au_toolkit_wa_saved_custom_themes_${code.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
    }
  } catch {}
  return 'au_toolkit_wa_saved_custom_themes_device';
};

export const getPersonalPlaceholders = (isId: boolean): ChatListPlaceholder[] =>
  isId
    ? [
        {
          name: 'Kontak 1 🌙',
          lastMessage: 'Jangan lupa nanti jam 8 kita ketemu di depan stasiun ya',
          timestamp: '21.45',
        },
        {
          name: 'Kontak 2 ✨',
          lastMessage: 'Udah nyampe rumah kok, makasih ya tadi udah nganterin',
          timestamp: '20.04',
        },
        {
          name: 'Kontak 3',
          lastMessage: 'File revisinya udah aku kirim ke email ya',
          timestamp: 'Kemarin',
        },
        {
          name: 'Keluarga ❤️',
          lastMessage: 'Hati-hati di jalan, kalau udah sampe kabarin',
          timestamp: 'Kemarin',
        },
        {
          name: 'Kontak Baru',
          lastMessage: 'Halo, ini pesan terbaru...',
          timestamp: '19.30',
        },
      ]
    : [
        {
          name: 'Contact 1 🌙',
          lastMessage: "Don't forget we're meeting in front of the station at 8 tonight",
          timestamp: '21:45',
        },
        {
          name: 'Contact 2 ✨',
          lastMessage: 'Got home safely, thanks for dropping me off earlier',
          timestamp: '20:04',
        },
        {
          name: 'Contact 3',
          lastMessage: 'I already sent the revised file to your email',
          timestamp: 'Yesterday',
        },
        {
          name: 'Family ❤️',
          lastMessage: 'Drive safe, text me when you get there',
          timestamp: 'Yesterday',
        },
        {
          name: 'New Contact',
          lastMessage: 'Hey, just checking in...',
          timestamp: '19:30',
        },
      ];

export const getGroupPlaceholders = (isId: boolean): ChatListPlaceholder[] =>
  isId
    ? [
        {
          name: 'Grup Tongkrongan 🏡',
          lastSenderName: 'Anggota 1',
          lastMessage: 'Yang bawa kamera besok siapa nih? Jangan sampai telat!',
          timestamp: '21.12',
        },
        {
          name: 'Grup Keluarga 🏠',
          lastSenderName: 'Anggota 2',
          lastMessage: 'Jangan lupa minggu depan kumpul makan malam bareng ya',
          timestamp: '20.15',
        },
        {
          name: 'Tim Proyek 🚀',
          lastSenderName: 'Anggota 3',
          lastMessage: 'Slide presentasi sudah di-update semua ya',
          timestamp: 'Kemarin',
        },
        {
          name: 'Circle Grup ✨',
          lastSenderName: 'Anggota 4',
          lastMessage: 'Jadi nongkrong jam berapa nih guys?',
          timestamp: 'Kemarin',
        },
      ]
    : [
        {
          name: 'Squad Group 🏡',
          lastSenderName: 'Member 1',
          lastMessage: 'Who is bringing the camera tomorrow? Do not be late!',
          timestamp: '21:12',
        },
        {
          name: 'Family Group 🏠',
          lastSenderName: 'Member 2',
          lastMessage: "Don't forget family dinner next weekend",
          timestamp: '20:15',
        },
        {
          name: 'Project Team 🚀',
          lastSenderName: 'Member 3',
          lastMessage: 'All presentation slides have been updated',
          timestamp: 'Yesterday',
        },
        {
          name: 'Circle Group ✨',
          lastSenderName: 'Member 4',
          lastMessage: 'What time are we meeting up guys?',
          timestamp: 'Yesterday',
        },
      ];

export const getSlotPlaceholder = (
  index: number,
  isGroup: boolean | undefined,
  isId: boolean
): ChatListPlaceholder => {
  if (isGroup) {
    const groups = getGroupPlaceholders(isId);
    const groupIdx = Math.max(0, index - 1) % groups.length;
    return groups[groupIdx] || groups[0];
  }
  const personals = getPersonalPlaceholders(isId);
  return personals[index % personals.length] || personals[0];
};

export const readImageAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const hexWithAlpha = (hex: string, alpha: number): string => {
  const clean = hex.trim().replace('#', '');
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) {
      return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
  }
  return `rgba(37, 211, 102, ${alpha})`;
};

export const isColorLight = (hex?: string): boolean => {
  if (!hex) return false;
  const clean = hex.trim().replace('#', '');
  let full = clean;
  if (clean.length === 3) {
    full = clean
      .split('')
      .map((c) => c + c)
      .join('');
  }
  if (full.length !== 6) return false;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if ([r, g, b].some((n) => Number.isNaN(n))) return false;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55;
};

export const computeChatListPalette = (safeData: WhatsAppChatListData): ChatListPalette => {
  const useCustom = Boolean(safeData.useCustomColors);
  if (!useCustom) {
    const isLight = (safeData.theme || 'light') === 'light';
    if (isLight) {
      return {
        isLight: true,
        canvasBg: '#FFFFFF',
        headerBg: '#FFFFFF',
        bottomNavBg: '#FFFFFF',
        surfaceBg: '#F0F2F5',
        searchBg: '#F0F2F5',
        primaryText: '#111B21',
        secondaryText: '#667781',
        senderPrefixText: '#3B4A54',
        timestampText: '#667781',
        accentColor: '#1DAB61',
        plusBtnBg: '#1DAB61',
        plusBtnIcon: '#FFFFFF',
        badgeText: '#FFFFFF',
        activeFilterBg: '#D9FDD3',
        activeFilterText: '#0A5838',
        dividerColor: '#E9EDEF',
        hoverBg: 'rgba(0, 0, 0, 0.03)',
      };
    }
    return {
      isLight: false,
      canvasBg: '#0B0B0B',
      headerBg: '#0B0B0B',
      bottomNavBg: '#0B0B0B',
      surfaceBg: '#202020',
      searchBg: '#242424',
      primaryText: '#FFFFFF',
      secondaryText: '#8696A0',
      senderPrefixText: '#D1D7DB',
      timestampText: '#8696A0',
      accentColor: '#25D366',
      plusBtnBg: '#25D366',
      plusBtnIcon: '#0B0B0B',
      badgeText: '#0B0B0B',
      activeFilterBg: '#103629',
      activeFilterText: '#25D366',
      dividerColor: '#1E1E1E',
      hoverBg: 'rgba(255, 255, 255, 0.04)',
    };
  }

  const defaultLight = (safeData.theme || 'light') === 'light';
  const canvasBg =
    safeData.chatBgColor?.trim() || (defaultLight ? '#efeae2' : '#0b141a');
  const inferredLight = safeData.chatBgColor?.trim()
    ? isColorLight(safeData.chatBgColor)
    : defaultLight;
  const headerBg = safeData.headerBgColor?.trim() || canvasBg;
  const inputSurface =
    safeData.inputBgColor?.trim() || (inferredLight ? '#F0F2F5' : '#1F2428');
  const accent =
    safeData.iconColor?.trim() ||
    safeData.cameraBgColor?.trim() ||
    (inferredLight ? '#008069' : '#25D366');
  const plusBtnBg = safeData.cameraBgColor?.trim() || accent;
  const plusBtnIcon =
    safeData.cameraIconColor?.trim() ||
    (isColorLight(plusBtnBg) ? '#0B0B0B' : '#FFFFFF');
  const primaryText =
    safeData.headerTextColor?.trim() ||
    safeData.mainTextColor?.trim() ||
    (inferredLight ? '#111B21' : '#FFFFFF');
  const secondaryText =
    safeData.secondaryTextColor?.trim() || (inferredLight ? '#667781' : '#8696A0');
  const timestampText = safeData.timestampColor?.trim() || secondaryText;
  const badgeText = isColorLight(accent) ? '#0B0B0B' : '#FFFFFF';

  return {
    isLight: inferredLight,
    canvasBg,
    headerBg,
    bottomNavBg: headerBg,
    surfaceBg: inputSurface,
    searchBg: inputSurface,
    primaryText,
    secondaryText,
    senderPrefixText: primaryText,
    timestampText,
    accentColor: accent,
    plusBtnBg,
    plusBtnIcon,
    badgeText,
    activeFilterBg: hexWithAlpha(accent, inferredLight ? 0.2 : 0.22),
    activeFilterText: inferredLight ? primaryText : accent,
    dividerColor: inferredLight
      ? 'rgba(0, 0, 0, 0.08)'
      : 'rgba(255, 255, 255, 0.08)',
    hoverBg: inferredLight
      ? 'rgba(0, 0, 0, 0.04)'
      : 'rgba(255, 255, 255, 0.05)',
  };
};
