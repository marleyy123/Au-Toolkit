import React from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { InstagramReelsData } from './InstagramReelsForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { Camera, Heart, MessageCircle, Send, MoreVertical, Music, Disc } from 'lucide-react';

interface Props {
  data: InstagramReelsData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: InstagramReelsData) => void;
}

export const InstagramReelsPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const updateField = <K extends keyof InstagramReelsData>(key: K, value: InstagramReelsData[K]) => {
    if (onChange) onChange({ ...data, [key]: value });
  };

  return (
    <div
      ref={previewRef}
      id="export-ig-reels"
      className="relative w-[360px] min-w-[360px] max-w-[360px] h-[640px] mx-auto bg-black text-white font-sans select-none overflow-hidden flex flex-col justify-between"
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {data?.videoImage && (
        <img src={data.videoImage} alt="Reel" className="absolute inset-0 w-full h-full object-cover" />
      )}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 pointer-events-none" />

      {/* Top Bar */}
      <div className="relative z-10 px-4 pt-4 flex items-center justify-between">
        <span className="text-[19px] font-bold">Reels</span>
        <Camera className="w-6 h-6" />
      </div>

      {/* Bottom Overlay */}
      <div className="relative z-10 px-4 pb-5 flex items-end justify-between gap-3">
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2">
            <img src={data?.avatar || DEFAULT_AVATAR} alt="" className="w-8 h-8 rounded-full object-cover border border-white/40" />
            <span className="text-[13.5px] font-bold truncate">
              <InlineEditableText
                value={data?.username || ''}
                placeholder="username"
                onChange={onChange ? (v) => updateField('username', v) : undefined}
              />
            </span>
            <button
              type="button"
              onClick={() => onChange && updateField('isFollowing', !data?.isFollowing)}
              className="px-2.5 py-0.5 rounded-md border border-white/60 text-[11px] font-bold cursor-pointer"
            >
              {data?.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
          <div className="text-[13px] leading-snug">
            <InlineEditableText
              value={data?.caption || ''}
              placeholder="Write a reel caption..."
              multiline
              onChange={onChange ? (v) => updateField('caption', v) : undefined}
            />
          </div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px]">
            <Music className="w-3 h-3 shrink-0" />
            <InlineEditableText
              value={data?.audioTitle || 'Original audio'}
              onChange={onChange ? (v) => updateField('audioTitle', v) : undefined}
            />
          </div>
        </div>

        {/* Right Action Rail */}
        <div className="flex flex-col items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onChange && updateField('isLiked', !data?.isLiked)}
            className="flex flex-col items-center gap-1 cursor-pointer"
          >
            <Heart className={`w-7 h-7 ${data?.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span className="text-[11px] font-semibold">{data?.likesCount || '24.5K'}</span>
          </button>
          <div className="flex flex-col items-center gap-1">
            <MessageCircle className="w-7 h-7" />
            <span className="text-[11px] font-semibold">{data?.commentsCount || '412'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Send className="w-7 h-7" />
            <span className="text-[11px] font-semibold">{data?.sharesCount || '1.8K'}</span>
          </div>
          <MoreVertical className="w-6 h-6" />
          <div className="w-7 h-7 rounded-md border-2 border-white overflow-hidden bg-neutral-800 flex items-center justify-center">
            <Disc className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
