import React from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { BeRealMusicIconType, BeRealSavedPost } from '../../types';
import { MusicPillIcon } from './BeRealIcons';

interface BeRealSubmittedSheetProps {
  activePosted: BeRealSavedPost;
  isDark: boolean;
  isId: boolean;
  logoText: string;
  pipRadius: number;
  pipBorderWidth: number;
  selfiePositionStyle: React.CSSProperties;
  musicIconType: BeRealMusicIconType;
  useLightPill: boolean;
  onClose: () => void;
}

export const BeRealSubmittedSheet: React.FC<BeRealSubmittedSheetProps> = ({
  activePosted,
  isDark,
  isId,
  logoText,
  pipRadius,
  pipBorderWidth,
  selfiePositionStyle,
  musicIconType,
  useLightPill,
  onClose,
}) => (
  <div
    data-html2canvas-ignore="true"
    className={`absolute inset-0 z-50 flex flex-col p-4 overflow-y-auto ${isDark ? 'bg-black' : 'bg-white'}`}
  >
    <div className="flex items-center justify-between pb-3">
      <button
        type="button"
        onClick={onClose}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer ${
          isDark ? 'bg-white/10 hover:bg-white/20 text-white' : 'bg-black/10 hover:bg-black/15 text-[#111111]'
        }`}
      >
        <ChevronDown className="w-4 h-4" />
        <span>{isId ? 'Kembali ke Editor' : 'Back to Editor'}</span>
      </button>
      <span className="text-[11px] font-semibold text-emerald-500 flex items-center gap-1">
        <Check className="w-3.5 h-3.5" />
        <span>{isId ? 'Tersimpan di Akun' : 'Saved'}</span>
      </span>
    </div>

    <div className="text-center pb-3">
      <h2 className={`text-[22px] font-black tracking-tight ${isDark ? 'text-white' : 'text-[#111111]'}`}>
        {logoText}
      </h2>
      <p className={`text-xs mt-0.5 ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
        {isId ? 'Terkirim' : 'Posted'} · {activePosted.createdAt} ·{' '}
        {activePosted.audienceLabel}
      </p>
    </div>

    <div className={`relative w-full aspect-[3/4] rounded-[22px] overflow-hidden mx-auto ${isDark ? 'bg-[#141416]' : 'bg-[#F4F4F5]'}`}>
      <img
        src={activePosted.primaryImage}
        alt="Submitted Main"
        className="w-full h-full object-cover"
      />
      {activePosted.secondaryImage && (
        <div
          style={{
            borderRadius: `${pipRadius}px`,
            borderWidth: `${pipBorderWidth}px`,
            borderStyle: 'solid',
            borderColor: isDark ? '#000000' : '#FFFFFF',
            ...selfiePositionStyle,
          }}
          className="absolute aspect-[3/4] overflow-hidden"
        >
          <img
            src={activePosted.secondaryImage}
            alt="Submitted Selfie"
            className="w-full h-full object-cover"
          />
        </div>
      )}
      {(activePosted.musicSong || activePosted.musicArtist) && (
        <div className="absolute bottom-3 left-3 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-white text-[11.5px] font-semibold flex items-center gap-1.5">
          <MusicPillIcon musicIconType={musicIconType} useLightPill={useLightPill} />
          <span className="truncate max-w-[200px]">
            {activePosted.musicSong}
            {activePosted.musicArtist
              ? ` • ${activePosted.musicArtist}`
              : ''}
          </span>
        </div>
      )}
    </div>

    <div
      className={`mt-4 grid grid-cols-2 gap-2 text-[11.5px] rounded-xl p-3 border ${
        isDark
          ? 'text-neutral-300 bg-[#141416] border-white/10'
          : 'text-neutral-700 bg-[#F4F4F5] border-neutral-200'
      }`}
    >
      <div>
        <span className="text-neutral-500 block text-[10px]">
          {isId ? 'Audiens' : 'Audience'}
        </span>
        <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#111111]'}`}>
          {activePosted.audienceLabel}
        </span>
      </div>
      <div>
        <span className="text-neutral-500 block text-[10px]">
          Flash / Timer
        </span>
        <span className={`font-semibold ${isDark ? 'text-white' : 'text-[#111111]'}`}>
          {activePosted.flashEnabled ? 'On' : 'Off'} ·{' '}
          {activePosted.timerText}
        </span>
      </div>
    </div>

    <button
      type="button"
      onClick={onClose}
      className={`mt-4 w-full py-2.5 rounded-xl text-xs font-bold cursor-pointer ${
        isDark ? 'bg-white text-black hover:bg-neutral-200' : 'bg-[#111111] text-white hover:bg-neutral-800'
      }`}
    >
      {isId ? 'Edit Postingan Lagi' : 'Edit Post Again'}
    </button>
  </div>
);
