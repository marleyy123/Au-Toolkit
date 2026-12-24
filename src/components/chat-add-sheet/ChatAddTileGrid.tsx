import React from 'react';
import {
  Ban,
  BarChart3,
  FileText,
  Image as ImageIcon,
  Info,
  MapPin,
  Mic,
  MoreHorizontal,
  SmilePlus,
  UserRound,
} from 'lucide-react';
import { ChatAddItemType } from './ChatAddSheetTypes';
import { ChatAddTileItem, renderSheetTileIcon } from './ChatAddSheetIcons';

interface ChatAddTileGridProps {
  isId: boolean;
  isDark: boolean;
  enableWhatsAppExtras: boolean;
  hasDirectPhotoPicker: boolean;
  photoInputId: string;
  onTileClick: (id: ChatAddItemType) => void;
}

export const ChatAddTileGrid: React.FC<ChatAddTileGridProps> = ({
  isId,
  isDark,
  enableWhatsAppExtras,
  hasDirectPhotoPicker,
  photoInputId,
  onTileClick,
}) => {
  const topCallItems: ChatAddTileItem[] = [
    { id: 'voice_note', label: isId ? 'Pesan suara' : 'Voice note', bg: '#25D366', Icon: Mic },
    { id: 'call', label: isId ? 'Panggilan' : 'Voice call', bg: '#5856D6', Icon: Mic },
    { id: 'video_call', label: isId ? 'Video call' : 'Video call', bg: '#AF52DE', Icon: Mic },
    { id: 'missed_call', label: isId ? 'Tak terjawab' : 'Missed call', bg: '#FF3B30', Icon: Mic },
    { id: 'missed_video_call', label: isId ? 'Video luput' : 'Missed video', bg: '#E11D48', Icon: Mic },
  ];

  const middleMediaItems: ChatAddTileItem[] = [
    { id: 'photo', label: isId ? 'Foto' : 'Photo', bg: '#007AFF', Icon: ImageIcon },
    { id: 'view_once', label: isId ? 'Sekali lihat' : 'View once', bg: '#00A884', Icon: ImageIcon },
    { id: 'document', label: isId ? 'Dokumen' : 'Document', bg: '#6366F1', Icon: FileText },
    { id: 'location', label: isId ? 'Lokasi' : 'Location', bg: '#34C759', Icon: MapPin },
  ];

  const bottomOtherItems: ChatAddTileItem[] = [
    { id: 'sticker', label: isId ? 'Stiker' : 'Sticker', bg: '#FF9500', Icon: SmilePlus },
    ...(enableWhatsAppExtras
      ? [
          { id: 'poll' as ChatAddItemType, label: isId ? 'Polling' : 'Poll', bg: '#10B981', Icon: BarChart3 },
          { id: 'contact' as ChatAddItemType, label: isId ? 'Kontak' : 'Contact', bg: '#0EA5E9', Icon: UserRound },
        ]
      : []),
    { id: 'typing', label: isId ? 'Mengetik...' : 'Typing...', bg: '#5AC8FA', Icon: MoreHorizontal },
    { id: 'deleted', label: isId ? 'Dihapus' : 'Deleted', bg: '#8E8E93', Icon: Ban },
    { id: 'system', label: isId ? 'Sistem' : 'System', bg: '#636366', Icon: Info },
  ];

  const renderTileButton = (item: ChatAddTileItem) => {
    const { id, label, bg, Icon } = item;
    const inner = (
      <>
        <div
          style={{ backgroundColor: bg }}
          className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-xs group-hover:brightness-110 transition-all shrink-0"
        >
          {renderSheetTileIcon(id, bg, Icon)}
        </div>
        <span
          className={`text-[10px] font-medium tracking-tight leading-tight text-center truncate w-full ${
            isDark ? 'text-white/85' : 'text-slate-700'
          }`}
        >
          {label}
        </span>
      </>
    );

    if (id === 'photo' && !hasDirectPhotoPicker) {
      return (
        <label
          key={id}
          htmlFor={photoInputId}
          className="flex flex-col items-center gap-1 group cursor-pointer active:scale-95 transition-transform min-w-0"
        >
          {inner}
        </label>
      );
    }

    return (
      <button
        key={id}
        type="button"
        onClick={() => onTileClick(id)}
        className="flex flex-col items-center gap-1 group cursor-pointer active:scale-95 transition-transform min-w-0"
      >
        {inner}
      </button>
    );
  };

  return (
    <div className="px-3 pb-3.5 pt-1 flex flex-col gap-2.5">
      <div className="grid grid-cols-5 gap-x-1">
        {topCallItems.map(renderTileButton)}
      </div>

      <div className={`h-px w-full ${isDark ? 'bg-white/10' : 'bg-slate-200/80'}`} />

      <div className="grid grid-cols-4 gap-x-1.5">
        {middleMediaItems.map(renderTileButton)}
      </div>

      <div className={`h-px w-full ${isDark ? 'bg-white/10' : 'bg-slate-200/80'}`} />

      <div
        className={`grid ${
          enableWhatsAppExtras ? 'grid-cols-3 gap-y-2.5 gap-x-2' : 'grid-cols-4 gap-x-1.5'
        }`}
      >
        {bottomOtherItems.map(renderTileButton)}
      </div>
    </div>
  );
};
