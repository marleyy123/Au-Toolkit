import React from 'react';
import { ArrowLeft, Clock, ImagePlus, UserRound, X } from 'lucide-react';
import { getAppleEmojiImageUrl } from '../../../utils/emojiUtils';

export type ImSubView = 'main' | 'sticker' | 'translate' | 'more' | 'time' | 'sender';

export const QUICK_STICKERS = ['🩷', '✨', '🫶', '😂', '😭', '🥺', '🔥', '💀', '👀', '🎉', '🫂', '💌'];

interface ImMenuRowProps {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
  divider?: 'thin' | 'grouped' | 'none';
  isDark: boolean;
  rowHeight: number;
  menuFontSize: number;
  dividerThin: string;
  dividerGrouped: string;
}

export const ImMenuRow: React.FC<ImMenuRowProps> = ({
  label,
  icon,
  onClick,
  divider = 'thin',
  isDark,
  rowHeight,
  menuFontSize,
  dividerThin,
  dividerGrouped,
}) => (
  <button
    type="button"
    onClick={(e) => {
      e.stopPropagation();
      onClick();
    }}
    style={{
      height: `${rowHeight}px`,
      fontSize: `${menuFontSize}px`,
    }}
    className={`w-full px-4 flex items-center justify-between font-normal tracking-[-0.015em] transition-colors text-left select-none cursor-pointer ${
      isDark
        ? 'text-white/95 hover:bg-white/10 active:bg-white/15'
        : 'text-[#111111] hover:bg-black/[0.05] active:bg-black/[0.09]'
    } ${divider === 'grouped' ? dividerGrouped : divider === 'thin' ? dividerThin : ''}`}
  >
    <span className="truncate pr-3">{label}</span>
    <span className="shrink-0 flex items-center justify-center opacity-95">{icon}</span>
  </button>
);

interface ImContextSubViewsProps {
  subView: Exclude<ImSubView, 'main'>;
  setSubView: (view: ImSubView) => void;
  isDark: boolean;
  isId: boolean;
  isOutgoing: boolean;
  isGroupChat: boolean;
  hasAnyReaction: boolean;
  activeStickerPeek?: string;
  translateDraft: string;
  setTranslateDraft: (val: string) => void;
  timeInput: string;
  setTimeInput: (val: string) => void;
  senderInput: string;
  setSenderInput: (val: string) => void;
  availableBelow: number;
  menuRadius: number;
  rowHeight: number;
  menuFontSize: number;
  glassCardClass: string;
  dividerThin: string;
  dividerGrouped: string;
  subHeaderBtnHover: string;
  inputSurfaceClass: string;
  extraActions?: React.ReactNode;
  onPickStickerFile: () => void;
  onAttachSticker?: (stickerUrlOrEmoji: string) => void;
  onSelectReaction: (emoji: string) => void;
  onUpdateText?: (newText: string) => void;
  onSaveTime?: (newTime: string) => void;
  onChangeSenderName?: (name: string) => void;
  onClearAllReactions: () => void;
  onClose: () => void;
}

export const ImContextSubViews: React.FC<ImContextSubViewsProps> = ({
  subView,
  setSubView,
  isDark,
  isId,
  isOutgoing,
  isGroupChat,
  hasAnyReaction,
  activeStickerPeek,
  translateDraft,
  setTranslateDraft,
  timeInput,
  setTimeInput,
  senderInput,
  setSenderInput,
  availableBelow,
  menuRadius,
  rowHeight,
  menuFontSize,
  glassCardClass,
  dividerThin,
  dividerGrouped,
  subHeaderBtnHover,
  inputSurfaceClass,
  extraActions,
  onPickStickerFile,
  onAttachSticker,
  onSelectReaction,
  onUpdateText,
  onSaveTime,
  onChangeSenderName,
  onClearAllReactions,
  onClose,
}) => {
  if (subView === 'sticker') {
    return (
      <div
        style={{ maxHeight: `${availableBelow}px`, borderRadius: `${menuRadius}px` }}
        className={`overflow-y-auto no-scrollbar ${glassCardClass}`}
      >
        <div className={`px-3.5 py-2 ${dividerThin} flex items-center justify-between gap-2`}>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSubView('main')}
              className={`p-1 -ml-1 rounded-full cursor-pointer ${subHeaderBtnHover}`}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <span className="text-[12.5px] font-semibold">
              {isId ? 'Lampirkan Stiker' : 'Attach Sticker'}
            </span>
          </div>
          {activeStickerPeek && onAttachSticker && (
            <button
              type="button"
              onClick={() => {
                onAttachSticker('');
                onClose();
              }}
              className="text-[11px] font-medium text-rose-400 hover:text-rose-300 cursor-pointer"
            >
              {isId ? 'Hapus' : 'Remove'}
            </button>
          )}
        </div>
        <div className="p-2.5 space-y-2">
          <div className="grid grid-cols-6 gap-1">
            {QUICK_STICKERS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => {
                  if (onAttachSticker) {
                    onAttachSticker(emoji);
                  } else {
                    onSelectReaction(emoji);
                  }
                  onClose();
                }}
                className={`h-8 rounded-lg flex items-center justify-center cursor-pointer transition-transform hover:scale-115 ${subHeaderBtnHover}`}
              >
                <img
                  src={getAppleEmojiImageUrl(emoji)}
                  alt={emoji}
                  className="w-5 h-5 object-contain pointer-events-none"
                />
              </button>
            ))}
          </div>
          {onAttachSticker && (
            <button
              type="button"
              onClick={onPickStickerFile}
              className="w-full py-1.5 px-3 rounded-xl bg-[#007AFF] hover:bg-[#006AE0] text-white text-[12px] font-medium flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <ImagePlus className="w-3.5 h-3.5" />
              <span>{isId ? 'Unggah Gambar Stiker' : 'Upload Sticker Image'}</span>
            </button>
          )}
        </div>
      </div>
    );
  }

  if (subView === 'translate') {
    return (
      <div
        style={{ maxHeight: `${availableBelow}px`, borderRadius: `${menuRadius}px` }}
        className={`overflow-y-auto no-scrollbar ${glassCardClass}`}
      >
        <div className={`px-3.5 py-2 ${dividerThin} flex items-center gap-2`}>
          <button
            type="button"
            onClick={() => setSubView('main')}
            className={`p-1 -ml-1 rounded-full cursor-pointer ${subHeaderBtnHover}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[12.5px] font-semibold">
            {isId ? 'Terjemahkan / Edit' : 'Translate / Edit'}
          </span>
        </div>
        <div className="p-2.5 space-y-2">
          <textarea
            rows={3}
            value={translateDraft}
            onChange={(e) => setTranslateDraft(e.target.value)}
            placeholder={isId ? 'Ketik pesan terjemahan...' : 'Type translated message...'}
            className={`w-full rounded-xl px-2.5 py-1.5 text-[12.5px] outline-none resize-none ${inputSurfaceClass}`}
          />
          <div className="flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={() => setSubView('main')}
              className={`px-2.5 py-1 rounded-lg text-[11.5px] cursor-pointer ${subHeaderBtnHover}`}
            >
              {isId ? 'Batal' : 'Cancel'}
            </button>
            <button
              type="button"
              onClick={() => {
                if (onUpdateText) onUpdateText(translateDraft);
                onClose();
              }}
              className="px-3 py-1 rounded-lg bg-[#007AFF] hover:bg-[#006AE0] text-white text-[11.5px] font-semibold cursor-pointer"
            >
              {isId ? 'Terapkan' : 'Apply'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (subView === 'more') {
    return (
      <div
        style={{ maxHeight: `${availableBelow}px`, borderRadius: `${menuRadius}px` }}
        className={`overflow-y-auto no-scrollbar ${glassCardClass}`}
      >
        <div className={`px-3.5 py-2 ${dividerThin} flex items-center gap-2`}>
          <button
            type="button"
            onClick={() => setSubView('main')}
            className={`p-1 -ml-1 rounded-full cursor-pointer ${subHeaderBtnHover}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[12.5px] font-semibold">
            {isId ? 'Tindakan Lainnya' : 'More Actions'}
          </span>
        </div>
        {isGroupChat &&
          !isOutgoing &&
          onChangeSenderName && (
            <ImMenuRow
              label={isId ? 'Nama Pengirim' : 'Sender Name'}
              icon={<UserRound className="w-4 h-4 opacity-85" />}
              onClick={() => setSubView('sender')}
              divider={onSaveTime || extraActions || hasAnyReaction ? 'thin' : 'none'}
              isDark={isDark}
              rowHeight={rowHeight}
              menuFontSize={menuFontSize}
              dividerThin={dividerThin}
              dividerGrouped={dividerGrouped}
            />
          )}
        {onSaveTime && (
          <ImMenuRow
            label={isId ? 'Edit Tanggal / Jam' : 'Edit Date / Time'}
            icon={<Clock className="w-4 h-4 opacity-85" />}
            onClick={() => setSubView('time')}
            divider={extraActions || hasAnyReaction ? 'thin' : 'none'}
            isDark={isDark}
            rowHeight={rowHeight}
            menuFontSize={menuFontSize}
            dividerThin={dividerThin}
            dividerGrouped={dividerGrouped}
          />
        )}
        {extraActions && (
          <div className={`px-3 py-2 ${hasAnyReaction ? dividerThin : ''}`}>{extraActions}</div>
        )}
        {hasAnyReaction && (
          <ImMenuRow
            label={isId ? 'Hapus Reaksi' : 'Remove Reaction'}
            icon={<X className="w-4 h-4 opacity-85" />}
            onClick={onClearAllReactions}
            divider="none"
            isDark={isDark}
            rowHeight={rowHeight}
            menuFontSize={menuFontSize}
            dividerThin={dividerThin}
            dividerGrouped={dividerGrouped}
          />
        )}
      </div>
    );
  }

  if (subView === 'time' && onSaveTime) {
    return (
      <div
        style={{ maxHeight: `${availableBelow}px`, borderRadius: `${menuRadius}px` }}
        className={`overflow-y-auto no-scrollbar ${glassCardClass}`}
      >
        <div className={`px-3.5 py-2 ${dividerThin} flex items-center gap-2`}>
          <button
            type="button"
            onClick={() => setSubView('more')}
            className={`p-1 -ml-1 rounded-full cursor-pointer ${subHeaderBtnHover}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[12.5px] font-semibold">
            {isId ? 'Tanggal / Waktu' : 'Date / Timestamp'}
          </span>
        </div>
        <div className="p-2.5 space-y-2">
          <input
            type="text"
            autoFocus
            value={timeInput}
            onChange={(e) => setTimeInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onSaveTime(timeInput);
                onClose();
              }
            }}
            placeholder={isId ? 'Hari ini 11:24' : 'Today 11:24 AM'}
            className={`w-full rounded-xl px-2.5 py-1.5 text-[12.5px] outline-none ${inputSurfaceClass}`}
          />
          <button
            type="button"
            onClick={() => {
              onSaveTime(timeInput);
              onClose();
            }}
            className="w-full py-1.5 rounded-xl bg-[#007AFF] hover:bg-[#006AE0] text-white text-[12px] font-semibold cursor-pointer"
          >
            {isId ? 'Simpan Waktu' : 'Save Timestamp'}
          </button>
        </div>
      </div>
    );
  }

  if (subView === 'sender' && onChangeSenderName) {
    return (
      <div
        style={{ maxHeight: `${availableBelow}px`, borderRadius: `${menuRadius}px` }}
        className={`overflow-y-auto no-scrollbar ${glassCardClass}`}
      >
        <div className={`px-3.5 py-2 ${dividerThin} flex items-center gap-2`}>
          <button
            type="button"
            onClick={() => setSubView('more')}
            className={`p-1 -ml-1 rounded-full cursor-pointer ${subHeaderBtnHover}`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <span className="text-[12.5px] font-semibold">
            {isId ? 'Nama Pengirim' : 'Sender Name'}
          </span>
        </div>
        <div className="p-2.5 space-y-2">
          <input
            type="text"
            autoFocus
            value={senderInput}
            onChange={(e) => setSenderInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                onChangeSenderName(senderInput);
                onClose();
              }
            }}
            placeholder={isId ? 'Nama pengirim...' : 'Sender name...'}
            className={`w-full rounded-xl px-2.5 py-1.5 text-[12.5px] outline-none ${inputSurfaceClass}`}
          />
          <button
            type="button"
            onClick={() => {
              onChangeSenderName(senderInput);
              onClose();
            }}
            className="w-full py-1.5 rounded-xl bg-[#007AFF] hover:bg-[#006AE0] text-white text-[12px] font-semibold cursor-pointer"
          >
            {isId ? 'Simpan Nama' : 'Save Name'}
          </button>
        </div>
      </div>
    );
  }

  return null;
};
