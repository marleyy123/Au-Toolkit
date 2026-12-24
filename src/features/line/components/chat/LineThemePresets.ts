import { LineChatData, LineThemePreset } from '../../../../types';

export interface LineThemePresetConfig {
  id: LineThemePreset;
  name: string;
  chatWallpaperColor: string;
  headerCustomBgColor: string;
  headerTextColor: string;
  senderBubbleColor: string;
  receiverBubbleColor: string;
  senderTextColor: string;
  receiverTextColor: string;
  actionIconsColor: string;
  bottomIconsColor?: string;
  timestampColor?: string;
  bottomBarBgColor?: string;
  inputBgColor?: string;
  inputBorderColor?: string;
  inputTextColor?: string;
}

export const LINE_THEME_PRESETS_FORM: LineThemePresetConfig[] = [
  {
    id: 'classic-sky',
    name: 'Classic Sky',
    chatWallpaperColor: '#82A2C6',
    headerCustomBgColor: '#263147',
    headerTextColor: '#FFFFFF',
    senderBubbleColor: '#06C755',
    receiverBubbleColor: '#FFFFFF',
    senderTextColor: '#1F2937',
    receiverTextColor: '#1F2937',
    actionIconsColor: '#64748B',
    bottomIconsColor: '#64748B',
    timestampColor: '#FFFFFF',
    bottomBarBgColor: '#FFFFFF',
    inputBgColor: '#F3F4F6',
    inputBorderColor: '#E5E7EB',
    inputTextColor: '#1F2937',
  },
  {
    id: 'soft-sage',
    name: 'Soft Sage',
    chatWallpaperColor: '#EDF7F2',
    headerCustomBgColor: '#FFFFFF',
    headerTextColor: '#166534',
    senderBubbleColor: '#20C76A',
    receiverBubbleColor: '#FFFFFF',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#334155',
    actionIconsColor: '#166534',
    bottomIconsColor: '#278653',
    timestampColor: '#78908A',
    bottomBarBgColor: '#E3EEE9',
    inputBgColor: '#FFFFFF',
    inputBorderColor: '#C9D9D2',
    inputTextColor: '#334155',
  },
  {
    id: 'wine',
    name: 'Wine',
    chatWallpaperColor: '#2A0F1A',
    headerCustomBgColor: '#4A1728',
    headerTextColor: '#FFF1F4',
    senderBubbleColor: '#8F294B',
    receiverBubbleColor: '#5A2639',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#FFF4F6',
    actionIconsColor: '#FFD4DF',
    bottomIconsColor: '#F2A9BC',
    timestampColor: '#D9AAB8',
    bottomBarBgColor: '#24141C',
    inputBgColor: '#35212B',
    inputBorderColor: '#70505D',
    inputTextColor: '#FFF1F4',
  },
  {
    id: 'peach-cream',
    name: 'Peach Cream',
    chatWallpaperColor: '#FFF3EC',
    headerCustomBgColor: '#FFF9F5',
    headerTextColor: '#8F4F42',
    senderBubbleColor: '#F29A83',
    receiverBubbleColor: '#FFFFFF',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#5F4A45',
    actionIconsColor: '#A65D4E',
    bottomIconsColor: '#A65D4E',
    timestampColor: '#A98A80',
    bottomBarBgColor: '#F5E5DC',
    inputBgColor: '#FFFFFF',
    inputBorderColor: '#E6CCC2',
    inputTextColor: '#5F4A45',
  },
  {
    id: 'pastel-pink',
    name: 'Pastel Pink',
    chatWallpaperColor: '#FFF0F5',
    headerCustomBgColor: '#FFFFFF',
    headerTextColor: '#DB2777',
    senderBubbleColor: '#FB7185',
    receiverBubbleColor: '#FFFFFF',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#1F2937',
    actionIconsColor: '#DB2777',
    bottomIconsColor: '#DB2777',
    timestampColor: '#94A3B8',
    bottomBarBgColor: '#FFFFFF',
    inputBgColor: '#FFF1F6',
    inputBorderColor: '#F9A8D4',
    inputTextColor: '#1F2937',
  },
  {
    id: 'pastel-purple',
    name: 'Pastel Purple',
    chatWallpaperColor: '#F5F3FF',
    headerCustomBgColor: '#FFFFFF',
    headerTextColor: '#6D28D9',
    senderBubbleColor: '#A78BFA',
    receiverBubbleColor: '#FFFFFF',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#1F2937',
    actionIconsColor: '#7C3AED',
    bottomIconsColor: '#7C3AED',
    timestampColor: '#94A3B8',
    bottomBarBgColor: '#FFFFFF',
    inputBgColor: '#F5F3FF',
    inputBorderColor: '#C4B5FD',
    inputTextColor: '#1F2937',
  },
  {
    id: 'pastel-blue',
    name: 'Pastel Blue',
    chatWallpaperColor: '#F0F9FF',
    headerCustomBgColor: '#FFFFFF',
    headerTextColor: '#0369A1',
    senderBubbleColor: '#38BDF8',
    receiverBubbleColor: '#FFFFFF',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#1F2937',
    actionIconsColor: '#0284C7',
    bottomIconsColor: '#0284C7',
    timestampColor: '#94A3B8',
    bottomBarBgColor: '#FFFFFF',
    inputBgColor: '#F0F9FF',
    inputBorderColor: '#7DD3FC',
    inputTextColor: '#1F2937',
  },
  {
    id: 'blue-gutter',
    name: 'Midnight Blue',
    chatWallpaperColor: '#0F172A',
    headerCustomBgColor: '#263147',
    headerTextColor: '#60A5FA',
    senderBubbleColor: '#2563EB',
    receiverBubbleColor: '#1E293B',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#F8FAFC',
    actionIconsColor: '#60A5FA',
    bottomIconsColor: '#60A5FA',
    timestampColor: '#94A3B8',
    bottomBarBgColor: '#0F172A',
    inputBgColor: 'rgba(255, 255, 255, 0.12)',
    inputBorderColor: '#1E293B',
    inputTextColor: '#F8FAFC',
  },
  {
    id: 'dark',
    name: 'Dark Obsidian',
    chatWallpaperColor: '#18181B',
    headerCustomBgColor: '#27272A',
    headerTextColor: '#E4E4E7',
    senderBubbleColor: '#06C755',
    receiverBubbleColor: '#27272A',
    senderTextColor: '#FFFFFF',
    receiverTextColor: '#F4F4F5',
    actionIconsColor: '#06C755',
    bottomIconsColor: '#06C755',
    timestampColor: '#71717A',
    bottomBarBgColor: '#18181B',
    inputBgColor: '#27272A',
    inputBorderColor: '#3F3F46',
    inputTextColor: '#F4F4F5',
  },
];

export const LINE_MEMBER_PALETTE = ['#06C755', '#3b82f6', '#ec4899', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4'];

export const getDeterministicMemberColor = (name: string): string => {
  const clean = name.trim();
  if (!clean) return LINE_MEMBER_PALETTE[0];
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash * 31 + clean.charCodeAt(i)) >>> 0;
  }
  return LINE_MEMBER_PALETTE[hash % LINE_MEMBER_PALETTE.length];
};

export const getLineColorPickers = (data: LineChatData, isId: boolean) => [
  {
    label: isId ? 'Kanvas / Latar Belakang' : 'Canvas / Background',
    value: data.chatWallpaperColor || '#82A2C6',
    fallback: '#82A2C6',
    key: 'chatWallpaperColor' as const,
    placeholder: '#82A2C6',
  },
  {
    label: isId ? 'Latar Header' : 'Header Background',
    value: data.headerCustomBgColor || '#F3F4F6',
    fallback: '#F3F4F6',
    key: 'headerCustomBgColor' as const,
    placeholder: '#F3F4F6',
  },
  {
    label: isId ? 'Warna Teks Header' : 'Header Text Color',
    value: data.headerTextColor || '#0F172A',
    fallback: '#0F172A',
    key: 'headerTextColor' as const,
    placeholder: '#0F172A',
  },
  {
    label: isId ? 'Balon Kirim - SAYA (KANAN)' : 'Send Bubble - ME (RIGHT)',
    value: data.senderBubbleColor || '#20C76A',
    fallback: '#20C76A',
    key: 'senderBubbleColor' as const,
    placeholder: '#20C76A',
  },
  {
    label: isId ? 'Warna Teks Kirim (SAYA)' : 'Sent Text Color (ME)',
    value: data.senderTextColor || '',
    fallback: '#FFFFFF',
    key: 'senderTextColor' as const,
    placeholder: '#FFFFFF',
  },
  {
    label: isId ? 'Balon Terima - KAMU (KIRI)' : 'Receive Bubble - YOU (LEFT)',
    value: data.receiverBubbleColor || '#FFFFFF',
    fallback: '#FFFFFF',
    key: 'receiverBubbleColor' as const,
    placeholder: '#FFFFFF',
  },
  {
    label: isId ? 'Warna Teks Terima (KAMU)' : 'Receive Text Color (YOU)',
    value: data.receiverTextColor || '',
    fallback: '#334155',
    key: 'receiverTextColor' as const,
    placeholder: '#334155',
  },
  {
    label: isId ? 'Ikon Aksi Header' : 'Header Action Icons',
    value: data.actionIconsColor || '',
    fallback: '#166534',
    key: 'actionIconsColor' as const,
    placeholder: '#166534',
  },
  {
    label: isId ? 'Ikon Bilah Bawah' : 'Bottom Bar Icons',
    value: data.plusButtonColor || '',
    fallback: data.actionIconsColor || '#278653',
    key: 'plusButtonColor' as const,
    placeholder: '#278653',
  },
  {
    label: isId ? 'Warna Waktu & Dibaca' : 'Timestamp & Read Color',
    value: data.timestampColor || '',
    fallback: '#78908A',
    key: 'timestampColor' as const,
    placeholder: '#78908A',
  },
  {
    label: isId ? 'Latar Bilah Bawah' : 'Bottom Bar Background',
    value: data.bottomBarBgColor || '',
    fallback: '#E3EEE9',
    key: 'bottomBarBgColor' as const,
    placeholder: '#E3EEE9',
  },
  {
    label: isId ? 'Latar Kotak Ketik' : 'Message Input Background',
    value: data.inputBgColor || '',
    fallback: '#FFFFFF',
    key: 'inputBgColor' as const,
    placeholder: '#FFFFFF',
  },
  {
    label: isId ? 'Garis Tepi Kotak Ketik' : 'Input Border Color',
    value: data.inputBorderColor || '',
    fallback: '#C9D9D2',
    key: 'inputBorderColor' as const,
    placeholder: '#C9D9D2',
  },
  {
    label: isId ? 'Warna Teks Ketik' : 'Input Message Text Color',
    value: data.inputTextColor || '',
    fallback: '#334155',
    key: 'inputTextColor' as const,
    placeholder: '#334155',
  },
];
