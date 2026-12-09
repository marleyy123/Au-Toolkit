import React from 'react';
import type { WhatsAppVideoCallData } from './WhatsAppVideoCallForm';
import {
  VideoCamOffIcon,
  FlipCameraIcon,
  EffectsWandIcon,
} from './WhatsAppVideoCallIcons';

interface Props {
  data: WhatsAppVideoCallData;
  isDark: boolean;
  isId: boolean;
  pipRef: React.RefObject<HTMLDivElement | null>;
  pipLayout: {
    style: React.CSSProperties;
    roundedClass: string;
    buttonsOnLeft: boolean;
  };
  camMaskId: string;
  flipMaskId: string;
  handlePipPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  handlePipPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  handlePipPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
  stopCanvasPan: (e: React.SyntheticEvent) => void;
  onChange?: (updated: WhatsAppVideoCallData) => void;
}

export const VideoCallPipBox: React.FC<Props> = ({
  data,
  isDark,
  isId,
  pipRef,
  pipLayout,
  camMaskId,
  flipMaskId,
  handlePipPointerDown,
  handlePipPointerMove,
  handlePipPointerUp,
  stopCanvasPan,
  onChange,
}) => {
  const mainVideoUrl = data?.mainVideoUrl || data?.remoteVideoImage || '';
  const selfVideoUrl = data?.selfVideoUrl || data?.selfVideoImage || '';
  const showPipButtons = data?.showPipButtons ?? true;
  const isCameraOn =
    data?.isCameraOn !== undefined ? data.isCameraOn : data?.isCameraOff !== undefined ? !data.isCameraOff : true;

  return (
    <div
      ref={pipRef}
      onPointerDown={handlePipPointerDown}
      onPointerMove={handlePipPointerMove}
      onPointerUp={handlePipPointerUp}
      onPointerCancel={handlePipPointerUp}
      onMouseDown={stopCanvasPan}
      style={pipLayout.style}
      className={`no-drag absolute z-10 h-[43%] aspect-[19/30] overflow-hidden shadow-[0_8px_28px_rgba(0,0,0,0.22)] cursor-grab active:cursor-grabbing touch-none ${
        isDark ? 'bg-[#2F2F33]' : 'bg-white border border-black/10'
      } ${pipLayout.roundedClass}`}
      title={isId ? 'Klik untuk ganti foto, geser ke atas/kiri/kanan' : 'Click to upload photo, drag to move'}
    >
      {!isCameraOn ? (
        <div className={`w-full h-full flex flex-col items-center justify-center gap-1.5 ${isDark ? 'bg-[#1C1C1E] text-white/40' : 'bg-[#E5E7EB] text-slate-500'}`}>
          <VideoCamOffIcon maskId={`${camMaskId}-pip`} />
          <span className="text-[10.5px] font-medium">
            {isId ? 'Kamera Mati' : 'Camera Off'}
          </span>
        </div>
      ) : selfVideoUrl && selfVideoUrl.trim() !== '' ? (
        <img
          src={selfVideoUrl.trim()}
          alt={isId ? 'Video Sendiri' : 'Self Video'}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover pointer-events-none"
        />
      ) : (
        <div className={`w-full h-full flex flex-col items-center justify-center gap-1.5 px-3 text-center ${
          isDark
            ? 'bg-gradient-to-b from-[#343438] to-[#262629] text-white/30'
            : 'bg-gradient-to-b from-[#FFFFFF] to-[#EAECEF] text-slate-400'
        }`}>
          <svg className="w-7 h-7 opacity-75" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v1.2c0 .7.5 1.2 1.2 1.2h16.8c.7 0 1.2-.5 1.2-1.2v-1.2c0-3.2-6.4-4.8-9.6-4.8z" />
          </svg>
          <span className="text-[10.5px] font-medium">
            {isId ? 'Kamera Anda' : 'Self View'}
          </span>
        </div>
      )}

      {showPipButtons !== false && (
        <div
          className={`absolute top-4 flex flex-col gap-3 z-10 ${
            pipLayout.buttonsOnLeft ? 'left-2.5' : 'right-2.5'
          }`}
        >
          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onPointerUp={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            onClick={(e) => {
              e.stopPropagation();
              if (onChange) {
                onChange({
                  ...data,
                  mainVideoUrl: selfVideoUrl || '',
                  remoteVideoImage: selfVideoUrl || '',
                  selfVideoUrl: mainVideoUrl || '',
                  selfVideoImage: mainVideoUrl || '',
                });
              }
            }}
            className="no-drag w-[44px] h-[44px] rounded-full bg-black/40 hover:bg-black/55 backdrop-blur-xs flex items-center justify-center text-white shadow-sm cursor-pointer transition-colors"
            title={isId ? 'Tukar Kamera Utama & Kecil' : 'Swap Main & Self View'}
          >
            <FlipCameraIcon maskId={flipMaskId} />
          </button>
          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onPointerUp={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            onClick={stopCanvasPan}
            className="no-drag w-[44px] h-[44px] rounded-full bg-black/40 hover:bg-black/55 backdrop-blur-xs flex items-center justify-center text-white shadow-sm cursor-pointer transition-colors"
            title={isId ? 'Efek' : 'Effects'}
          >
            <EffectsWandIcon />
          </button>
        </div>
      )}
    </div>
  );
};
