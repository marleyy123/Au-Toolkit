import React from 'react';
import { Upload } from 'lucide-react';
import { getAppleEmojiImageUrl } from '../../utils/emojiUtils';
import {
  ChatAddPayload,
  QUICK_STICKER_EMOJIS,
  QUICK_SYSTEM_PRESETS_EN,
  QUICK_SYSTEM_PRESETS_ID,
} from './ChatAddSheetTypes';

interface StickerSubViewProps {
  isId: boolean;
  isDark: boolean;
  sender: 'incoming' | 'outgoing';
  stickerInputId: string;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const StickerSubView: React.FC<StickerSubViewProps> = ({
  isId,
  isDark,
  sender,
  stickerInputId,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2.5">
    <label
      htmlFor={stickerInputId}
      className={`w-full py-2 rounded-xl border border-dashed text-[12px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
        isDark
          ? 'border-white/25 bg-white/8 hover:bg-white/14 text-white'
          : 'border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-800'
      }`}
    >
      <Upload className="w-3.5 h-3.5" />
      <span>{isId ? 'Unggah Gambar Stiker' : 'Upload Sticker Image'}</span>
    </label>
    <div className="grid grid-cols-8 gap-1.5">
      {QUICK_STICKER_EMOJIS.map((emoji) => (
        <button
          key={emoji}
          type="button"
          onClick={() => {
            onAdd({
              type: 'sticker',
              sender,
              stickerUrl: getAppleEmojiImageUrl(emoji),
              text: emoji,
            });
            onClose();
          }}
          className={`w-9 h-9 rounded-xl flex items-center justify-center cursor-pointer transition-transform hover:scale-115 ${
            isDark ? 'hover:bg-white/10' : 'hover:bg-slate-100'
          }`}
        >
          <img
            src={getAppleEmojiImageUrl(emoji)}
            alt={emoji}
            className="w-7 h-7 object-contain pointer-events-none"
          />
        </button>
      ))}
    </div>
  </div>
);

interface ViewOnceSubViewProps {
  isId: boolean;
  isDark: boolean;
  sender: 'incoming' | 'outgoing';
  viewOnceMedia: 'photo' | 'video';
  setViewOnceMedia: (val: 'photo' | 'video') => void;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const ViewOnceSubView: React.FC<ViewOnceSubViewProps> = ({
  isId,
  isDark,
  sender,
  viewOnceMedia,
  setViewOnceMedia,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2.5">
    <div className="flex items-center justify-between gap-2">
      <span className={`text-[11px] font-semibold ${isDark ? 'text-white/70' : 'text-slate-600'}`}>
        {isId ? 'Tipe media' : 'Media type'}
      </span>
      <div className={`flex items-center p-0.5 rounded-lg text-[11px] font-semibold ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
        <button
          type="button"
          onClick={() => setViewOnceMedia('photo')}
          className={`px-2.5 py-0.5 rounded-md cursor-pointer transition-all ${
            viewOnceMedia === 'photo'
              ? isDark ? 'bg-white text-black' : 'bg-white text-slate-900 shadow-xs'
              : isDark ? 'text-white/65' : 'text-slate-500'
          }`}
        >
          {isId ? 'Foto' : 'Photo'}
        </button>
        <button
          type="button"
          onClick={() => setViewOnceMedia('video')}
          className={`px-2.5 py-0.5 rounded-md cursor-pointer transition-all ${
            viewOnceMedia === 'video'
              ? isDark ? 'bg-white text-black' : 'bg-white text-slate-900 shadow-xs'
              : isDark ? 'text-white/65' : 'text-slate-500'
          }`}
        >
          Video
        </button>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        onClick={() => {
          onAdd({
            type: 'view_once',
            sender,
            viewOnceOpened: false,
            viewOnceMediaType: viewOnceMedia,
            text: viewOnceMedia === 'video' ? 'Video' : (isId ? 'Foto' : 'Photo'),
          });
          onClose();
        }}
        className="py-2.5 px-3 rounded-xl bg-[#00A884] hover:brightness-110 text-white text-[12px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
      >
        <span className="w-4.5 h-4.5 rounded-full border-[1.8px] border-dashed border-white flex items-center justify-center text-[9.5px] font-bold shrink-0">
          1
        </span>
        <span>{isId ? 'Belum dibuka (1x)' : 'Unopened (1x)'}</span>
      </button>

      <button
        type="button"
        onClick={() => {
          onAdd({
            type: 'view_once',
            sender,
            viewOnceOpened: true,
            viewOnceMediaType: viewOnceMedia,
            text: isId ? 'Dibuka' : 'Opened',
          });
          onClose();
        }}
        className={`py-2.5 px-3 rounded-xl text-[12px] font-semibold flex items-center justify-center gap-2 cursor-pointer border ${
          isDark
            ? 'bg-white/10 hover:bg-white/16 border-white/15 text-white'
            : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-800'
        }`}
      >
        <span
          className={`w-4.5 h-4.5 rounded-full border-[1.8px] border-dashed shrink-0 ${
            isDark ? 'border-white/60' : 'border-slate-500'
          }`}
        />
        <span>{isId ? 'Dibuka' : 'Opened'}</span>
      </button>
    </div>
  </div>
);

interface SystemSubViewProps {
  isId: boolean;
  isDark: boolean;
  inputSurfaceClass: string;
  systemText: string;
  setSystemText: (val: string) => void;
  onAdd: (payload: ChatAddPayload) => void;
  onClose: () => void;
}

export const SystemSubView: React.FC<SystemSubViewProps> = ({
  isId,
  isDark,
  inputSurfaceClass,
  systemText,
  setSystemText,
  onAdd,
  onClose,
}) => (
  <div className="px-3.5 pb-3.5 pt-1 flex flex-col gap-2">
    <div className="flex flex-wrap gap-1.5">
      {(isId ? QUICK_SYSTEM_PRESETS_ID : QUICK_SYSTEM_PRESETS_EN).map((preset) => (
        <button
          key={preset}
          type="button"
          onClick={() => setSystemText(preset)}
          className={`px-2.5 py-1 rounded-full text-[10.5px] font-medium cursor-pointer transition-colors ${
            systemText === preset
              ? 'bg-purple-600 text-white'
              : isDark
              ? 'bg-white/10 hover:bg-white/20 text-white/80'
              : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
          }`}
        >
          {preset}
        </button>
      ))}
    </div>
    <div className="flex gap-2">
      <input
        type="text"
        autoFocus
        value={systemText}
        onChange={(e) => setSystemText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && systemText.trim()) {
            onAdd({ type: 'system', sender: 'incoming', text: systemText.trim() });
            onClose();
          }
        }}
        placeholder={isId ? 'Teks sistem atau tanggal...' : 'System or date text...'}
        className={`flex-1 rounded-xl px-3 py-1.5 text-[12px] border outline-none ${inputSurfaceClass}`}
      />
      <button
        type="button"
        onClick={() => {
          onAdd({ type: 'system', sender: 'incoming', text: systemText.trim() || (isId ? 'Hari ini' : 'Today') });
          onClose();
        }}
        className="px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-[12px] font-semibold cursor-pointer"
      >
        {isId ? 'Tambah' : 'Add'}
      </button>
    </div>
  </div>
);
