export type ChatAddItemType =
  | 'photo'
  | 'sticker'
  | 'voice_note'
  | 'call'
  | 'video_call'
  | 'missed_call'
  | 'missed_video_call'
  | 'deleted'
  | 'view_once'
  | 'document'
  | 'location'
  | 'typing'
  | 'system'
  | 'poll'
  | 'contact';

export type ChatAddSubMode =
  | 'grid'
  | 'sticker'
  | 'location'
  | 'system'
  | 'view_once'
  | 'document'
  | 'poll'
  | 'contact';

export interface ChatAddPollOptionPayload {
  id: string;
  text: string;
  votes: number;
  isVoted?: boolean;
}

export interface ChatAddPayload {
  type: ChatAddItemType;
  sender: 'incoming' | 'outgoing';
  text?: string;
  imageUrl?: string;
  imageUrls?: string[];
  extraPhotosText?: string;
  stickerUrl?: string;
  voiceDuration?: string;
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  viewOnceOpened?: boolean;
  viewOnceMediaType?: 'photo' | 'video';
  fileName?: string;
  fileSize?: string;
  filePageCount?: string;
  fileExtension?: string;
  pollQuestion?: string;
  pollAllowMultiple?: boolean;
  pollOptions?: ChatAddPollOptionPayload[];
  sharedContactName?: string;
  sharedContactPhone?: string;
  sharedContactAvatar?: string;
  sharedContactType?: 'registered' | 'unregistered';
}

export interface ChatAddBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (payload: ChatAddPayload) => void;
  onPickPhotoDirectly?: (sender: 'incoming' | 'outgoing') => void;
  theme?: 'light' | 'dark';
  defaultSender?: 'incoming' | 'outgoing';
  leftLabel?: string;
  rightLabel?: string;
  enableWhatsAppExtras?: boolean;
}

export const QUICK_STICKER_EMOJIS = [
  '😂', '❤️', '🥹', '😭', '😍', '🔥', '👍', '🙏',
  '💀', '😮', '🫶', '✨', '🤭', '😎', '🥳', '💔',
];

export const QUICK_SYSTEM_PRESETS_EN = ['Today', 'Today 09.00', '09.00', 'Yesterday', 'Just now', 'Messages are end-to-end encrypted'];
export const QUICK_SYSTEM_PRESETS_ID = ['Hari ini', 'Hari ini 09.00', '09.00', 'Kemarin', 'Baru saja', 'Pesan terenkripsi ujung ke ujung'];

export const formatReadableFileSize = (bytes: number): string => {
  if (!bytes || bytes <= 0) return '120 KB';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

export const extractExtensionFromName = (name: string): string => {
  const parts = name.trim().split('.');
  if (parts.length > 1) {
    const ext = parts[parts.length - 1].toUpperCase().slice(0, 5);
    if (ext) return ext;
  }
  return 'PDF';
};
