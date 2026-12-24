import React from 'react';
import { Music2 } from 'lucide-react';
import { PushNotificationData } from '../../../../types';
import { renderIosEmojis } from '../../../../utils/emojiUtils';
import { getFontFamilyCss } from '../../../../components/FontSelectorDropdown';
import { InlineEditableText, stopCanvasDrag, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';

interface PushNotificationMusicCardProps {
  data: PushNotificationData;
  language: string;
  musicTitle: string;
  musicArtist: string;
  musicAlbumCoverUrl: string;
  musicCurrentTime: string;
  musicRemainingTime: string;
  musicProgressPercent: number;
  musicIsPlaying: boolean;
  musicShowWaveform: boolean;
  musicWaveformColor: string;
  musicCardTheme: string;
  fontStyle: string;
  customFontName?: string;
  customFontUrl?: string;
  onChange?: (updated: PushNotificationData) => void;
}

export const PushNotificationMusicCard: React.FC<PushNotificationMusicCardProps> = ({
  data,
  language,
  musicTitle,
  musicArtist,
  musicAlbumCoverUrl,
  musicCurrentTime,
  musicRemainingTime,
  musicProgressPercent,
  musicIsPlaying,
  musicShowWaveform,
  musicWaveformColor,
  musicCardTheme,
  fontStyle,
  customFontName,
  customFontUrl,
  onChange,
}) => {
  const isLightCard = musicCardTheme === 'light';
  const safeProgress = Math.max(0, Math.min(100, Number(musicProgressPercent ?? 43)));
  const waveHeights = [7, 13, 21, 16, 11, 6];
  const waveColor = musicWaveformColor || '#D6A84A';

  return (
    <div
      className={`w-full rounded-[30px] px-[18px] py-[16px] select-none transition-all ${
        isLightCard
          ? 'bg-white/95 backdrop-blur-xl text-slate-900 border border-slate-200/80 shadow-xl shadow-slate-400/25'
          : 'bg-[#09090B] text-white border border-white/[0.06] shadow-2xl shadow-black/50'
      }`}
      style={{
        fontFamily: getFontFamilyCss(fontStyle, customFontName, customFontUrl),
      }}
    >
      {/* Top Row: Album Cover + Title & Artist + Right Waveform */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <div
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onMouseDown={onChange ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              triggerImageFilePicker((url) =>
                onChange({ ...data, musicAlbumCoverUrl: url, musicCover: url })
              );
            }}
            title={
              onChange
                ? language === 'id'
                  ? 'Klik untuk upload cover album'
                  : 'Click to upload album cover'
                : undefined
            }
            className={`no-drag w-[46px] h-[46px] rounded-[11px] overflow-hidden shrink-0 flex items-center justify-center ${
              isLightCard ? 'bg-slate-200' : 'bg-neutral-800'
            } ${onChange ? 'cursor-pointer hover:opacity-90 transition-opacity' : ''}`}
          >
            {musicAlbumCoverUrl && typeof musicAlbumCoverUrl === 'string' && musicAlbumCoverUrl.trim() !== '' ? (
              <img
                src={musicAlbumCoverUrl.trim()}
                alt={musicTitle || 'Album Cover'}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-amber-700/70 via-stone-700 to-neutral-900 flex items-center justify-center">
                <Music2 className="w-5 h-5 text-white/80" />
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1 flex flex-col justify-center">
            <div
              className={`text-[15px] font-semibold leading-[1.2] tracking-[-0.01em] truncate ${
                isLightCard ? 'text-slate-900' : 'text-white'
              }`}
            >
              <InlineEditableText
                value={musicTitle}
                emptyDisplay={language === 'id' ? 'Judul Lagu' : 'Song Title'}
                placeholder={language === 'id' ? 'Judul Lagu' : 'Song Title'}
                onSave={onChange ? (val) => onChange({ ...data, musicTitle: val }) : undefined}
                inputClassName="text-[15px] font-semibold"
                renderDisplay={(txt) => renderIosEmojis(txt)}
              />
            </div>
            <div
              className={`text-[13.5px] leading-[1.25] mt-0.5 truncate ${
                isLightCard ? 'text-slate-500' : 'text-[#8E8E93]'
              }`}
            >
              <InlineEditableText
                value={musicArtist}
                emptyDisplay={language === 'id' ? 'Nama Artis' : 'Artist'}
                placeholder={language === 'id' ? 'Nama Artis' : 'Artist'}
                onSave={onChange ? (val) => onChange({ ...data, musicArtist: val }) : undefined}
                inputClassName="text-[13.5px]"
                renderDisplay={(txt) => renderIosEmojis(txt)}
              />
            </div>
          </div>
        </div>

        {musicShowWaveform !== false && (
          <div className="flex items-center gap-[2.5px] h-6 shrink-0 pr-0.5" aria-hidden="true">
            {waveHeights.map((h, i) => (
              <span
                key={i}
                className={`w-[2.5px] rounded-full transition-all ${
                  musicIsPlaying !== false ? (i % 2 === 0 ? 'animate-pulse' : '') : ''
                }`}
                style={{
                  height: `${musicIsPlaying !== false ? h : Math.max(4, Math.round(h * 0.45))}px`,
                  backgroundColor: waveColor,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Middle Row: Elapsed Time + Progress Scrubber + Remaining Time */}
      <div className="mt-3.5 flex items-center gap-2.5">
        <InlineEditableText
          value={musicCurrentTime}
          emptyDisplay="1:52"
          placeholder="1:52"
          onSave={onChange ? (val) => onChange({ ...data, musicCurrentTime: val }) : undefined}
          className={`text-[11px] font-medium tabular-nums shrink-0 ${
            isLightCard ? 'text-slate-500' : 'text-[#8E8E93]'
          }`}
          inputClassName="text-[11px] w-10"
        />

        <div
          onPointerDown={onChange ? stopCanvasDrag : undefined}
          onMouseDown={onChange ? stopCanvasDrag : undefined}
          onClick={(e) => {
            if (!onChange) return;
            e.stopPropagation();
            const rect = e.currentTarget.getBoundingClientRect();
            if (rect.width <= 0) return;
            const pct = Math.max(0, Math.min(100, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
            onChange({ ...data, musicProgressPercent: pct });
          }}
          className={`no-drag relative flex-1 h-[5px] rounded-full overflow-hidden ${
            isLightCard ? 'bg-slate-200' : 'bg-white/20'
          } ${onChange ? 'cursor-pointer' : ''}`}
        >
          <div
            className={`h-full rounded-full transition-all duration-150 ${
              isLightCard ? 'bg-slate-700' : 'bg-white/75'
            }`}
            style={{ width: `${safeProgress}%` }}
          />
        </div>

        <InlineEditableText
          value={musicRemainingTime}
          emptyDisplay="-2:28"
          placeholder="-2:28"
          onSave={onChange ? (val) => onChange({ ...data, musicRemainingTime: val }) : undefined}
          className={`text-[11px] font-medium tabular-nums shrink-0 ${
            isLightCard ? 'text-slate-500' : 'text-[#8E8E93]'
          }`}
          inputClassName="text-[11px] w-11 text-right"
        />
      </div>

      {/* Bottom Row: Centered Playback Controls + AirPlay Icon at Right */}
      <div className="mt-3.5 relative flex items-center justify-center min-h-[26px]">
        <div className="flex items-center justify-center gap-7">
          <button
            type="button"
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onMouseDown={onChange ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              onChange({ ...data, musicProgressPercent: Math.max(0, safeProgress - 10) });
            }}
            className={`no-drag flex items-center justify-center transition-opacity ${
              isLightCard ? 'text-slate-900' : 'text-white'
            } ${onChange ? 'cursor-pointer hover:opacity-75' : 'cursor-default'}`}
            aria-label="Previous"
          >
            <svg viewBox="0 0 24 24" className="w-[24px] h-[24px] fill-current">
              <path d="M11.6 17.3c.65.42 1.4-.04 1.4-.82V7.52c0-.78-.75-1.24-1.4-.82l-7.1 4.48a.97.97 0 0 0 0 1.64l7.1 4.48zm9.6 0c.65.42 1.4-.04 1.4-.82V7.52c0-.78-.75-1.24-1.4-.82l-7.1 4.48a.97.97 0 0 0 0 1.64l7.1 4.48z" />
            </svg>
          </button>

          <button
            type="button"
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onMouseDown={onChange ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              onChange({ ...data, musicIsPlaying: !(musicIsPlaying !== false) });
            }}
            className={`no-drag flex items-center justify-center transition-opacity ${
              isLightCard ? 'text-slate-900' : 'text-white'
            } ${onChange ? 'cursor-pointer hover:opacity-75' : 'cursor-default'}`}
            aria-label={musicIsPlaying !== false ? 'Pause' : 'Play'}
          >
            {musicIsPlaying !== false ? (
              <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] fill-current">
                <rect x="6" y="4.5" width="4.4" height="15" rx="1.4" />
                <rect x="13.6" y="4.5" width="4.4" height="15" rx="1.4" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="w-[26px] h-[26px] fill-current">
                <path d="M7.5 5.2v13.6c0 .88.96 1.42 1.72.96l10.6-6.8a1.13 1.13 0 0 0 0-1.92L9.22 4.24A1.13 1.13 0 0 0 7.5 5.2z" />
              </svg>
            )}
          </button>

          <button
            type="button"
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onMouseDown={onChange ? stopCanvasDrag : undefined}
            onClick={(e) => {
              if (!onChange) return;
              e.stopPropagation();
              onChange({ ...data, musicProgressPercent: Math.min(100, safeProgress + 10) });
            }}
            className={`no-drag flex items-center justify-center transition-opacity ${
              isLightCard ? 'text-slate-900' : 'text-white'
            } ${onChange ? 'cursor-pointer hover:opacity-75' : 'cursor-default'}`}
            aria-label="Next"
          >
            <svg viewBox="0 0 24 24" className="w-[24px] h-[24px] fill-current">
              <path d="M12.4 17.3c-.65.42-1.4-.04-1.4-.82V7.52c0-.78.75-1.24 1.4-.82l7.1 4.48a.97.97 0 0 1 0 1.64l-7.1 4.48zm-9.6 0c-.65.42-1.4-.04-1.4-.82V7.52c0-.78.75-1.24 1.4-.82l7.1 4.48a.97.97 0 0 1 0 1.64l-7.1 4.48z" />
            </svg>
          </button>
        </div>

        <div
          className={`absolute right-0.5 top-1/2 -translate-y-1/2 flex items-center justify-center ${
            isLightCard ? 'text-slate-500' : 'text-[#8E8E93]'
          }`}
          aria-hidden="true"
        >
          <svg viewBox="0 0 24 24" className="w-[20px] h-[20px]" fill="none">
            <path d="M12 13.8l4.4 5.4H7.6l4.4-5.4z" fill="currentColor" />
            <path d="M8.5 14.5a5 5 0 1 1 7 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <path d="M5.7 16.9a8.6 8.6 0 1 1 12.6 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
            <circle cx="12" cy="11" r="1.4" fill="currentColor" />
          </svg>
        </div>
      </div>
    </div>
  );
};
