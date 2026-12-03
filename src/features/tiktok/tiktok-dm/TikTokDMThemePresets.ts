export const getTikTokUserStorageKey = () => {
  try {
    const email = localStorage.getItem('au_user_email');
    if (email && email.trim()) {
      return `au_toolkit_tiktok_saved_custom_themes_${email.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
    }
    const rawUser =
      localStorage.getItem('au_auth_user') ||
      localStorage.getItem('au_account_user') ||
      localStorage.getItem('au_firebase_auth_user');
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.email) {
        return `au_toolkit_tiktok_saved_custom_themes_${parsed.email.toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
      }
      if (parsed?.uid) {
        return `au_toolkit_tiktok_saved_custom_themes_${parsed.uid.replace(/[^a-z0-9_]/g, '_')}`;
      }
    }
  } catch {}
  try {
    const code = localStorage.getItem('au_access_code');
    if (code && code.trim()) {
      return `au_toolkit_tiktok_saved_custom_themes_${code.trim().toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
    }
  } catch {}
  return 'au_toolkit_tiktok_saved_custom_themes_device';
};

export interface TikTokPresetTheme {
  id: string;
  name: string;
  bgGradient: string;
  outgoingBg: string;
  outgoingText: string;
  incomingBg: string;
  incomingText: string;
  headerBg: string;
  headerText: string;
  iconColor: string;
  pillBg: string;
  secondaryTextColor: string;
  themeMode: 'light' | 'dark';
}

export const ALL_TIKTOK_PRESETS: TikTokPresetTheme[] = [
  {
    id: 'lavender-dream',
    name: 'Lavender Dream',
    bgGradient: 'linear-gradient(180deg, #F5F3FF 0%, #EDE9FE 100%)',
    outgoingBg: '#6D48C5',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#2E1065',
    headerBg: '#F5F3FF',
    headerText: '#2E1065',
    iconColor: '#6D48C5',
    pillBg: '#EDE9FE',
    secondaryTextColor: '#6D28D9',
    themeMode: 'light',
  },
  {
    id: 'cotton-pink',
    name: 'Cotton Pink',
    bgGradient: 'linear-gradient(180deg, #FFF1F5 0%, #FFE4EE 100%)',
    outgoingBg: '#C83B72',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#4C0D26',
    headerBg: '#FFF1F5',
    headerText: '#4C0D26',
    iconColor: '#C83B72',
    pillBg: '#FCE7F3',
    secondaryTextColor: '#9D174D',
    themeMode: 'light',
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    bgGradient: 'linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 100%)',
    outgoingBg: '#0369A1',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#0C4A6E',
    headerBg: '#F0F9FF',
    headerText: '#0C4A6E',
    iconColor: '#0369A1',
    pillBg: '#E0F2FE',
    secondaryTextColor: '#0369A1',
    themeMode: 'light',
  },
  {
    id: 'sage-garden',
    name: 'Sage Garden',
    bgGradient: 'linear-gradient(180deg, #F2F7F2 0%, #E3EDE3 100%)',
    outgoingBg: '#3E6B4C',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#1A2E22',
    headerBg: '#F2F7F2',
    headerText: '#1A2E22',
    iconColor: '#3E6B4C',
    pillBg: '#E3EDE3',
    secondaryTextColor: '#4B6B56',
    themeMode: 'light',
  },
  {
    id: 'midnight',
    name: 'Midnight',
    bgGradient: 'linear-gradient(180deg, #090D16 0%, #111827 100%)',
    outgoingBg: '#2563EB',
    outgoingText: '#FFFFFF',
    incomingBg: '#1E293B',
    incomingText: '#F1F5F9',
    headerBg: '#0B1120',
    headerText: '#F8FAFC',
    iconColor: '#60A5FA',
    pillBg: '#1E293B',
    secondaryTextColor: '#94A3B8',
    themeMode: 'dark',
  },
  {
    id: 'vanilla-cream',
    name: 'Vanilla Cream',
    bgGradient: 'linear-gradient(180deg, #FFFDF7 0%, #FEF6E4 100%)',
    outgoingBg: '#E6D4B5',
    outgoingText: '#3B2814',
    incomingBg: '#FFFFFF',
    incomingText: '#3B2814',
    headerBg: '#FFFDF7',
    headerText: '#3B2814',
    iconColor: '#8C6230',
    pillBg: '#F8EDD6',
    secondaryTextColor: '#7A5B36',
    themeMode: 'light',
  },
  {
    id: 'wine',
    name: 'Wine',
    bgGradient: 'linear-gradient(180deg, #1E0B12 0%, #2D101B 100%)',
    outgoingBg: '#8F294B',
    outgoingText: '#FFFFFF',
    incomingBg: '#431B29',
    incomingText: '#FFF1F4',
    headerBg: '#240E17',
    headerText: '#FFF1F4',
    iconColor: '#E89BAE',
    pillBg: '#331521',
    secondaryTextColor: '#D49EB0',
    themeMode: 'dark',
  },
  {
    id: 'midnight-purple',
    name: 'Midnight Purple',
    bgGradient: 'linear-gradient(180deg, #120B24 0%, #1D1138 100%)',
    outgoingBg: '#6D3FC0',
    outgoingText: '#FFFFFF',
    incomingBg: '#2A1C4A',
    incomingText: '#F3EEFF',
    headerBg: '#160E2C',
    headerText: '#F3EEFF',
    iconColor: '#C4A7FF',
    pillBg: '#23173E',
    secondaryTextColor: '#B8A3E8',
    themeMode: 'dark',
  },
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    bgGradient: 'linear-gradient(180deg, #FFF5F7 0%, #FFDCE5 100%)',
    outgoingBg: '#C42050',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#4C0519',
    headerBg: '#FFF5F7',
    headerText: '#4C0519',
    iconColor: '#C42050',
    pillBg: '#FFE4EC',
    secondaryTextColor: '#9F1239',
    themeMode: 'light',
  },
  {
    id: 'ocean-breeze',
    name: 'Ocean Breeze',
    bgGradient: 'linear-gradient(180deg, #ECFEFF 0%, #CCFBF1 100%)',
    outgoingBg: '#0F766E',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#134E4A',
    headerBg: '#ECFEFF',
    headerText: '#134E4A',
    iconColor: '#0F766E',
    pillBg: '#CCFBF1',
    secondaryTextColor: '#115E59',
    themeMode: 'light',
  },
  {
    id: 'sunset-glow',
    name: 'Sunset Glow',
    bgGradient: 'linear-gradient(180deg, #FFF0E5 0%, #FFD6BE 100%)',
    outgoingBg: '#C2512D',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFF8F3',
    incomingText: '#431407',
    headerBg: '#FFF2E8',
    headerText: '#431407',
    iconColor: '#C2512D',
    pillBg: '#FFE4D2',
    secondaryTextColor: '#9A3412',
    themeMode: 'light',
  },
  {
    id: 'mocha-latte',
    name: 'Mocha Latte',
    bgGradient: 'linear-gradient(180deg, #FBF7F4 0%, #EFE5DC 100%)',
    outgoingBg: '#6B4935',
    outgoingText: '#FFFFFF',
    incomingBg: '#FFFFFF',
    incomingText: '#2E1D12',
    headerBg: '#F8F2EC',
    headerText: '#2E1D12',
    iconColor: '#6B4935',
    pillBg: '#EAE0D5',
    secondaryTextColor: '#735744',
    themeMode: 'light',
  },
];

export const TT_MEMBER_PALETTE = [
  '#FE2C55',
  '#0095F6',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#ec4899',
  '#06b6d4',
];

export const getDeterministicMemberColor = (name: string): string => {
  const clean = name.trim();
  if (!clean) return TT_MEMBER_PALETTE[0];
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return TT_MEMBER_PALETTE[hash % TT_MEMBER_PALETTE.length];
};

