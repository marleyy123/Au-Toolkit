import React from 'react';
import { YouTubeWatchData } from '../../../types';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import {
  AutoplayToggleIcon,
  CaptionsIcon,
  CastIcon,
  FullscreenDiagonalIcon,
  MinimizeChevronIcon,
  NextTrackIcon,
  PauseSolidIcon,
  PlaySolidIcon,
  PrevTrackIcon,
  SettingsGearIcon,
} from './YouTubeWatchIcons';
import { formatSecondsToTime, parseTimeToSeconds, stopCanvasPan } from './youtubeWatchHelpers';

interface YouTubeWatchPlayerProps {
  data: YouTubeWatchData;
  isId: boolean;
  thumbnailUrl: string;
  videoTitle: string;
  showPlayerControls: boolean;
  autoplayEnabled: boolean;
  isCaptionsOn: boolean;
  isPlaying: boolean;
  hasTimestamp: boolean;
  currentTime: string;
  duration: string;
  computedProgress: number;
  bufferedPercent: number;
  onChange?: (updated: YouTubeWatchData) => void;
}

export const YouTubeWatchPlayer: React.FC<YouTubeWatchPlayerProps> = ({
  data,
  isId,
  thumbnailUrl,
  videoTitle,
  showPlayerControls,
  autoplayEnabled,
  isCaptionsOn,
  isPlaying,
  hasTimestamp,
  currentTime,
  duration,
  computedProgress,
  bufferedPercent,
  onChange,
}) => {
  const progressBarRef = React.useRef<HTMLDivElement | null>(null);
  const isDraggingProgressRef = React.useRef(false);

  const updateProgressFromClientX = (clientX: number) => {
    if (!onChange || !progressBarRef.current) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    if (!rect.width) return;
    const pct = Math.min(100, Math.max(0, Math.round(((clientX - rect.left) / rect.width) * 100)));
    const durSec = parseTimeToSeconds(duration);
    if (durSec !== null && durSec > 0) {
      const nextCurrentTime = formatSecondsToTime((pct / 100) * durSec);
      onChange({ ...data, progressPercent: pct, currentTime: nextCurrentTime });
    } else {
      onChange({ ...data, progressPercent: pct });
    }
  };

  const handleProgressPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.stopPropagation();
    isDraggingProgressRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    updateProgressFromClientX(e.clientX);
  };

  const handleProgressPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingProgressRef.current) return;
    e.stopPropagation();
    updateProgressFromClientX(e.clientX);
  };

  const handleProgressPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingProgressRef.current) return;
    e.stopPropagation();
    isDraggingProgressRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {}
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.stopPropagation();
    updateProgressFromClientX(e.clientX);
  };

  return (
    <div className="relative w-full aspect-video bg-[#161616] shrink-0 flex items-center justify-center">
      {/* Video Frame Layer (Click to upload thumbnail directly) */}
      <div
        onPointerDown={onChange ? stopCanvasPan : undefined}
        onMouseDown={onChange ? stopCanvasPan : undefined}
        onClick={() => {
          if (!onChange) return;
          triggerImageFilePicker((img) => onChange({ ...data, thumbnailUrl: img }));
        }}
        title={onChange ? (isId ? 'Klik untuk upload thumbnail video' : 'Click to upload video thumbnail') : undefined}
        className={`absolute inset-0 overflow-hidden flex items-center justify-center bg-[#161616] ${onChange ? 'no-drag cursor-pointer' : ''}`}
      >
        {thumbnailUrl && thumbnailUrl.trim() !== '' ? (
          <img
            src={thumbnailUrl.trim()}
            alt={videoTitle || (isId ? 'Thumbnail Video' : 'Video Thumbnail')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-[#181818] flex items-center justify-center">
            <span className="text-[11.5px] font-medium text-white/30 tracking-wide">
              {isId ? 'Thumbnail Video' : 'Video Thumbnail'}
            </span>
          </div>
        )}

        {showPlayerControls && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/55 pointer-events-none" />
        )}
      </div>

      {/* Optional Player Overlay Controls (OFF by default) */}
      {showPlayerControls && (
        <>
          <div className="absolute top-0 left-0 right-0 px-3 pt-2.5 flex items-center justify-between text-white z-10">
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) onChange({ ...data, showPlayerControls: false });
              }}
              className="no-drag w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
              title={isId ? 'Perkecil' : 'Minimize'}
            >
              <MinimizeChevronIcon />
            </button>

            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                onClick={() => {
                  if (onChange) onChange({ ...data, autoplayEnabled: !autoplayEnabled });
                }}
                className="no-drag flex items-center justify-center cursor-pointer"
                title={
                  autoplayEnabled
                    ? isId ? 'Putar Otomatis Aktif' : 'Autoplay On'
                    : isId ? 'Putar Otomatis Mati' : 'Autoplay Off'
                }
              >
                <AutoplayToggleIcon enabled={autoplayEnabled} />
              </button>
              <button
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                className="no-drag w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                title={isId ? 'Hubungkan ke TV' : 'Cast'}
              >
                <CastIcon />
              </button>
              <button
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                onClick={() => {
                  if (onChange) onChange({ ...data, isCaptionsOn: !isCaptionsOn });
                }}
                className={`no-drag w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer ${
                  isCaptionsOn ? 'text-white' : 'text-white/90'
                }`}
                title={isId ? 'Teks / Subtitle' : 'Captions'}
              >
                <CaptionsIcon active={isCaptionsOn} />
              </button>
              <button
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                className="no-drag w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer"
                title={isId ? 'Pengaturan' : 'Settings'}
              >
                <SettingsGearIcon />
              </button>
            </div>
          </div>

          <div className="absolute inset-0 flex items-center justify-center gap-10 text-white z-10 pointer-events-none">
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) onChange({ ...data, progressPercent: Math.max(0, computedProgress - 10) });
              }}
              className="no-drag w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white/90 pointer-events-auto cursor-pointer transition-colors"
              title={isId ? 'Sebelumnya' : 'Previous'}
            >
              <PrevTrackIcon />
            </button>

            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) onChange({ ...data, isPlaying: !isPlaying });
              }}
              className="no-drag w-12 h-12 rounded-full bg-black/45 hover:bg-black/65 flex items-center justify-center text-white pointer-events-auto cursor-pointer transition-transform active:scale-95"
              title={isPlaying ? (isId ? 'Jeda' : 'Pause') : (isId ? 'Putar' : 'Play')}
            >
              {isPlaying ? <PauseSolidIcon /> : <PlaySolidIcon />}
            </button>

            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) onChange({ ...data, progressPercent: Math.min(100, computedProgress + 10) });
              }}
              className="no-drag w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 flex items-center justify-center text-white/90 pointer-events-auto cursor-pointer transition-colors"
              title={isId ? 'Berikutnya' : 'Next'}
            >
              <NextTrackIcon />
            </button>
          </div>
        </>
      )}

      {/* Bottom Timestamp & Optional Fullscreen Row */}
      {(showPlayerControls || hasTimestamp) && (
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white z-10 pointer-events-none">
          <div className="pointer-events-auto text-[12px] font-medium tabular-nums tracking-tight drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] bg-black/35 px-1.5 py-0.5 rounded flex items-center">
            <span className="text-white">
              <InlineEditableText
                value={currentTime}
                placeholder="0:00"
                onSave={onChange ? (val) => onChange({ ...data, currentTime: val }) : undefined}
              />
            </span>
            <span className="text-white/65 mx-1">/</span>
            <span className="text-white/75">
              <InlineEditableText
                value={duration}
                placeholder="0:00"
                onSave={onChange ? (val) => onChange({ ...data, duration: val }) : undefined}
              />
            </span>
          </div>

          {showPlayerControls && (
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              className="no-drag w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 transition-colors cursor-pointer pointer-events-auto"
              title={isId ? 'Layar Penuh' : 'Fullscreen'}
            >
              <FullscreenDiagonalIcon />
            </button>
          )}
        </div>
      )}

      {/* Interactive Progress Bar pinned cleanly at bottom seam of video player */}
      <div
        ref={progressBarRef}
        role="slider"
        tabIndex={0}
        aria-label={isId ? 'Progress bar video' : 'Video progress'}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={computedProgress}
        onPointerDown={handleProgressPointerDown}
        onPointerMove={handleProgressPointerMove}
        onPointerUp={handleProgressPointerUp}
        onPointerCancel={handleProgressPointerUp}
        onMouseDown={stopCanvasPan}
        onClick={handleProgressClick}
        className="no-drag group/progress absolute -bottom-[7px] left-0 right-0 h-[18px] flex items-end pb-[7px] z-20 cursor-pointer touch-none"
        title={isId ? 'Klik atau geser untuk atur progress video' : 'Click or drag to adjust video progress'}
      >
        <div className="relative w-full h-[3px] group-hover/progress:h-[4px] bg-white/20 transition-all">
          {bufferedPercent > 0 && (
            <div
              className="absolute top-0 bottom-0 left-0 bg-white/35"
              style={{ width: `${bufferedPercent}%` }}
            />
          )}
          <div
            className="absolute top-0 bottom-0 left-0 bg-[#FF0022]"
            style={{ width: `${computedProgress}%` }}
          />
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-[11px] h-[11px] rounded-full bg-[#FF0022] shadow-sm transition-opacity ${
              computedProgress > 0 || showPlayerControls
                ? 'opacity-100'
                : 'opacity-0 group-hover/progress:opacity-100'
            }`}
            style={{ left: `clamp(5px, ${computedProgress}%, calc(100% - 5px))` }}
          />
        </div>
      </div>
    </div>
  );
};

