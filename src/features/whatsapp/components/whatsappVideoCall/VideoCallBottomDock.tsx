import React from 'react';
import type { WhatsAppVideoCallData } from './WhatsAppVideoCallForm';
import {
  MoreDotsIcon,
  VideoCamOnIcon,
  VideoCamOffIcon,
  SpeakerIcon,
  MicMutedIcon,
  MicOnIcon,
  HangupIcon,
} from './WhatsAppVideoCallIcons';

interface Props {
  data: WhatsAppVideoCallData;
  isDark: boolean;
  isId: boolean;
  camMaskId: string;
  micMaskId: string;
  stopCanvasPan: (e: React.SyntheticEvent) => void;
  onChange?: (updated: WhatsAppVideoCallData) => void;
}

export const VideoCallBottomDock: React.FC<Props> = ({
  data,
  isDark,
  isId,
  camMaskId,
  micMaskId,
  stopCanvasPan,
  onChange,
}) => {
  const isCameraOn =
    data?.isCameraOn !== undefined ? data.isCameraOn : data?.isCameraOff !== undefined ? !data.isCameraOff : true;
  const isSpeakerOn = data?.isSpeakerOn ?? true;
  const isMuted = data?.isMuted ?? false;

  return (
    <div className="absolute bottom-2.5 left-2.5 right-2.5 z-20">
      <div
        className={`w-full rounded-[28px] backdrop-blur-md px-3 py-2.5 flex items-center justify-between shadow-lg ${
          isDark
            ? 'bg-[#64605B]/75'
            : 'bg-white/85 border border-black/5'
        }`}
      >
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className={`no-drag w-[56px] h-[56px] rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95 ${
            isDark
              ? 'bg-[#78746E]/80 hover:bg-[#86827C]/90 text-white'
              : 'bg-black/10 hover:bg-black/15 text-slate-900'
          }`}
          title={isId ? 'Opsi lainnya' : 'More options'}
        >
          <MoreDotsIcon />
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) {
              const nextCam = !isCameraOn;
              onChange({ ...data, isCameraOn: nextCam, isCameraOff: !nextCam });
            }
          }}
          className={`no-drag w-[56px] h-[56px] rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-95 ${
            isCameraOn
              ? isDark
                ? 'bg-white text-black hover:bg-neutral-100'
                : 'bg-[#111b21] text-white hover:bg-black'
              : isDark
                ? 'bg-[#78746E]/80 text-white hover:bg-[#86827C]/90'
                : 'bg-black/10 text-slate-900 hover:bg-black/15'
          }`}
          title={isId ? 'Kamera' : 'Camera'}
        >
          {isCameraOn ? <VideoCamOnIcon /> : <VideoCamOffIcon maskId={camMaskId} />}
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, isSpeakerOn: !isSpeakerOn });
          }}
          className={`no-drag w-[56px] h-[56px] rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-95 ${
            isSpeakerOn
              ? isDark
                ? 'bg-white text-black hover:bg-neutral-100'
                : 'bg-[#111b21] text-white hover:bg-black'
              : isDark
                ? 'bg-[#78746E]/80 text-white hover:bg-[#86827C]/90'
                : 'bg-black/10 text-slate-900 hover:bg-black/15'
          }`}
          title="Speaker"
        >
          <SpeakerIcon />
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, isMuted: !isMuted });
          }}
          className={`no-drag w-[56px] h-[56px] rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-all active:scale-95 ${
            isMuted
              ? isDark
                ? 'bg-[#78746E]/80 text-white hover:bg-[#86827C]/90'
                : 'bg-black/10 text-slate-900 hover:bg-black/15'
              : isDark
                ? 'bg-white text-black hover:bg-neutral-100'
                : 'bg-[#111b21] text-white hover:bg-black'
          }`}
          title={isId ? 'Mikrofon' : 'Microphone'}
        >
          {isMuted ? <MicMutedIcon maskId={micMaskId} /> : <MicOnIcon />}
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className="no-drag w-[56px] h-[56px] rounded-full bg-[#EE0035] hover:bg-[#D60030] text-white flex items-center justify-center shrink-0 cursor-pointer transition-transform active:scale-95 shadow-md"
          title={isId ? 'Akhiri Panggilan' : 'End Call'}
        >
          <HangupIcon />
        </button>
      </div>
    </div>
  );
};
