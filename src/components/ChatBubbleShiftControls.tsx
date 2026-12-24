import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Pencil, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface Props {
  isOutgoing: boolean;
  canMoveUp: boolean;
  canMoveDown?: boolean;
  onMoveUp: () => void;
  onMoveDown?: () => void;
  onToggleSide: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
  isPinned?: boolean;
  onTogglePin?: () => void;
  position?: 'top' | 'bottom' | string;
  extraActions?: React.ReactNode;
  isSelected?: boolean;
  showDragHandle?: boolean;
  theme?: 'dark' | 'light';
  language?: string;
  platform?: 'whatsapp' | 'instagram' | 'tiktok' | 'line' | 'imessage';
}

export const ChatBubbleShiftControls: React.FC<Props> = ({
  isOutgoing,
  canMoveUp,
  canMoveDown = false,
  onMoveUp,
  onMoveDown,
  onToggleSide,
  onEdit,
  onDelete,
  isPinned = false,
  onTogglePin,
  position,
  extraActions,
  isSelected,
  theme = 'light',
  language,
}) => {
  const { language: ctxLanguage } = useLanguage();
  // When `isSelected` is explicitly controlled (e.g. tap-to-select bubbles), render when true;
  // when `isSelected` is undefined (legacy group-hover wrappers), render with group-hover visibility.
  if (isSelected === false) {
    return null;
  }

  const isHoverMode = isSelected === undefined;
  const placeBelow = position === 'bottom' || !canMoveUp;
  const isDark = theme === 'dark';
  const isId = (language ?? ctxLanguage) === 'id';

  const btnBase =
    'w-6 h-6 rounded-full flex items-center justify-center transition-all shrink-0';
  const activeBtn = isDark
    ? 'text-white/90 hover:bg-white/15 active:bg-white/25 cursor-pointer'
    : 'text-slate-700 hover:bg-slate-100 active:bg-slate-200 cursor-pointer';
  const disabledBtn = isDark
    ? 'text-white/25 cursor-not-allowed'
    : 'text-slate-300 cursor-not-allowed';

  return (
    <div
      data-html2canvas-ignore="true"
      data-export-ignore="true"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
      }}
      onDoubleClick={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      className={`chat-shift-controls absolute z-40 flex items-center gap-0.5 px-1.5 py-0.5 rounded-full shadow-lg border backdrop-blur-md print:hidden select-none ${
        isHoverMode
          ? 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 pointer-events-auto transition-opacity duration-150'
          : ''
      } ${
        placeBelow ? 'top-full mt-1' : 'bottom-full mb-1'
      } ${isOutgoing ? 'right-0' : 'left-0'} ${
        isDark
          ? 'bg-[#222427]/95 border-white/15 text-white'
          : 'bg-white/95 border-slate-200/90 text-slate-800'
      }`}
    >
      <button
        type="button"
        disabled={!canMoveUp}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (canMoveUp) onMoveUp();
        }}
        className={`${btnBase} ${canMoveUp ? activeBtn : disabledBtn}`}
        title={isId ? 'Pindah ke atas' : 'Move up'}
      >
        <ArrowUp className="w-3.5 h-3.5 stroke-[2]" />
      </button>

      {onMoveDown && (
        <button
          type="button"
          disabled={!canMoveDown}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (canMoveDown) onMoveDown();
          }}
          className={`${btnBase} ${canMoveDown ? activeBtn : disabledBtn}`}
          title={isId ? 'Pindah ke bawah' : 'Move down'}
        >
          <ArrowDown className="w-3.5 h-3.5 stroke-[2]" />
        </button>
      )}

      <button
        type="button"
        disabled={!isOutgoing}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (isOutgoing) onToggleSide();
        }}
        className={`${btnBase} ${isOutgoing ? activeBtn : disabledBtn}`}
        title={isId ? 'Pindah ke kiri (Kamu)' : 'Move to left (You)'}
      >
        <ArrowLeft className="w-3.5 h-3.5 stroke-[2]" />
      </button>

      <button
        type="button"
        disabled={isOutgoing}
        onClick={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!isOutgoing) onToggleSide();
        }}
        className={`${btnBase} ${!isOutgoing ? activeBtn : disabledBtn}`}
        title={isId ? 'Pindah ke kanan (Saya)' : 'Move to right (Me)'}
      >
        <ArrowRight className="w-3.5 h-3.5 stroke-[2]" />
      </button>

      {(onTogglePin || onEdit || onDelete) && (
        <div
          className={`w-px h-3.5 mx-0.5 shrink-0 ${
            isDark ? 'bg-white/15' : 'bg-slate-200'
          }`}
        />
      )}

      {onTogglePin && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onTogglePin();
          }}
          className={`${btnBase} cursor-pointer ${
            isPinned
              ? 'text-[#00A884] bg-[#00A884]/15 hover:bg-[#00A884]/25'
              : activeBtn
          }`}
          title={isPinned ? (isId ? 'Lepas sematan' : 'Unpin message') : (isId ? 'Sematkan pesan' : 'Pin message')}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-3 h-3 shrink-0"
            fill={isPinned ? 'currentColor' : 'none'}
            stroke={isPinned ? 'none' : 'currentColor'}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7.5 3.5C7.5 2.95 7.95 2.5 8.5 2.5H15.5C16.05 2.5 16.5 2.95 16.5 3.5V4.5C16.5 5.05 16.05 5.5 15.5 5.5H14.8V11.2L17.4 13.8C17.78 14.18 18 14.7 18 15.24V15.5C18 16.05 17.55 16.5 17 16.5H13V21.5L12 23L11 21.5V16.5H7C6.45 16.5 6 16.05 6 15.5V15.24C6 14.7 6.22 14.18 6.6 13.8L9.2 11.2V5.5H8.5C7.95 5.5 7.5 5.05 7.5 4.5V3.5Z" />
          </svg>
        </button>
      )}

      {onEdit && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onEdit();
          }}
          className={`${btnBase} ${activeBtn}`}
          title={isId ? 'Edit teks' : 'Edit text'}
        >
          <Pencil className="w-3 h-3 stroke-[2]" />
        </button>
      )}

      {onDelete && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete();
          }}
          className={`${btnBase} text-rose-500 hover:bg-rose-500/15 active:bg-rose-500/25 cursor-pointer`}
          title={isId ? 'Hapus pesan' : 'Delete message'}
        >
          <Trash2 className="w-3 h-3 stroke-[2]" />
        </button>
      )}

      {extraActions}
    </div>
  );
};
