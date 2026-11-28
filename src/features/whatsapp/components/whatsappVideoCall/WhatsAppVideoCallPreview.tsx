import React from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { WhatsAppVideoCallData } from './WhatsAppVideoCallForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { Lock, UserPlus, Volume2, Video, VideoOff, Mic, MicOff, PhoneOff, RefreshCw } from 'lucide-react';

interface Props {
  data: WhatsAppVideoCallData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: WhatsAppVideoCallData) => void;
}

export const WhatsAppVideoCallPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  return (
    <div
      ref={previewRef}
      id="export-wa-video-call"
      className="relative w-[360px] min-w-[360px] max-w-[360px] h-[640px] mx-auto bg-[#0b141a] text-white font-sans select-none overflow-hidden flex flex-col justify-between"
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      <img
        src={data?.remoteVideoImage || DEFAULT_AVATAR}
        alt="Remote video"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black/75 pointer-events-none" />

      {/* Top Info */}
      <div className="relative z-10 px-4 pt-5 flex items-start justify-between">
        <div className="w-8" />
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-[11px] text-white/75 mb-1">
            <Lock className="w-3 h-3" />
            <span>End-to-end encrypted</span>
          </div>
          <div className="text-[20px] font-bold">
            <InlineEditableText
              value={data?.callerName || 'Alex'}
              onChange={onChange ? (v) => onChange({ ...data, callerName: v }) : undefined}
            />
          </div>
          <div className="text-xs text-white/80">
            <InlineEditableText
              value={data?.durationOrStatus || '04:21'}
              onChange={onChange ? (v) => onChange({ ...data, durationOrStatus: v }) : undefined}
            />
          </div>
        </div>
        <button type="button" className="w-9 h-9 rounded-full bg-black/40 flex items-center justify-center">
          <UserPlus className="w-5 h-5" />
        </button>
      </div>

      {/* Self PiP */}
      <div className="relative z-10 px-4 flex justify-end mt-auto mb-4">
        <div className="w-24 h-36 rounded-2xl overflow-hidden border-2 border-white/25 shadow-2xl bg-neutral-900">
          <img
            src={data?.selfVideoImage || DEFAULT_AVATAR}
            alt="Self video"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 mx-4 mb-6 px-4 py-3 rounded-3xl bg-black/55 backdrop-blur-md flex items-center justify-between">
        <button type="button" className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
          <RefreshCw className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onChange && onChange({ ...data, isCameraOff: !data?.isCameraOff })}
          className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
        >
          {data?.isCameraOff ? <VideoOff className="w-5 h-5" /> : <Video className="w-5 h-5" />}
        </button>
        <button type="button" className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
          <Volume2 className="w-5 h-5" />
        </button>
        <button
          type="button"
          onClick={() => onChange && onChange({ ...data, isMuted: !data?.isMuted })}
          className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center cursor-pointer"
        >
          {data?.isMuted ? <MicOff className="w-5 h-5 text-rose-400" /> : <Mic className="w-5 h-5" />}
        </button>
        <button type="button" className="w-11 h-11 rounded-full bg-rose-600 flex items-center justify-center">
          <PhoneOff className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
