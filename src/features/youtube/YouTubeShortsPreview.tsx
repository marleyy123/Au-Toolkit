import React from 'react';
import { DEFAULT_AVATAR } from '../../data/defaultTemplates';
import { YouTubeShortsData } from './YouTubeShortsForm';
import { InlineEditableText } from '../../components/InlinePreviewControls';
import { Search, MoreVertical, ThumbsUp, ThumbsDown, MessageSquare, Share2, Repeat2, Disc } from 'lucide-react';

interface Props {
  data: YouTubeShortsData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: YouTubeShortsData) => void;
}

export const YouTubeShortsPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  return (
    <div
      ref={previewRef}
      id="export-yt-shorts"
      className="relative w-[360px] min-w-[360px] max-w-[360px] h-[640px] mx-auto bg-black text-white font-sans select-none overflow-hidden flex flex-col justify-between"
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {data?.videoImage && <img src={data.videoImage} alt="" className="absolute inset-0 w-full h-full object-cover" />}
      <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75 pointer-events-none" />

      <div className="relative z-10 px-4 pt-4 flex items-center justify-between">
        <span className="text-[19px] font-bold">Shorts</span>
        <div className="flex items-center gap-4">
          <Search className="w-6 h-6" />
          <MoreVertical className="w-6 h-6" />
        </div>
      </div>

      <div className="relative z-10 px-4 pb-5 flex items-end justify-between gap-3">
        <div className="flex-1 min-w-0 space-y-2">
          <div className="flex items-center gap-2">
            <img src={data?.avatar || DEFAULT_AVATAR} alt="" className="w-8 h-8 rounded-full object-cover" />
            <span className="text-[13px] font-bold truncate">
              <InlineEditableText
                value={data?.channelHandle || '@alex_au'}
                onChange={onChange ? (v) => onChange({ ...data, channelHandle: v }) : undefined}
              />
            </span>
            <button
              type="button"
              onClick={() => onChange && onChange({ ...data, isSubscribed: !data?.isSubscribed })}
              className="px-2.5 py-1 rounded-full bg-white text-black text-[11px] font-bold cursor-pointer"
            >
              {data?.isSubscribed ? 'Subscribed' : 'Subscribe'}
            </button>
          </div>
          <div className="text-[13.5px] leading-snug">
            <InlineEditableText
              value={data?.title || 'Wait for the ending!! 😭'}
              multiline
              onChange={onChange ? (v) => onChange({ ...data, title: v }) : undefined}
            />
          </div>
        </div>

        <div className="flex flex-col items-center gap-4 shrink-0">
          <button
            type="button"
            onClick={() => onChange && onChange({ ...data, isLiked: !data?.isLiked })}
            className="flex flex-col items-center gap-1 cursor-pointer"
          >
            <ThumbsUp className={`w-7 h-7 ${data?.isLiked ? 'fill-white' : ''}`} />
            <span className="text-[11px] font-semibold">{data?.likesCount || '82K'}</span>
          </button>
          <div className="flex flex-col items-center gap-1">
            <ThumbsDown className="w-7 h-7" />
            <span className="text-[11px] font-semibold">Dislike</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <MessageSquare className="w-7 h-7" />
            <span className="text-[11px] font-semibold">{data?.commentsCount || '920'}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <Share2 className="w-7 h-7" />
            <span className="text-[11px] font-semibold">Share</span>
          </div>
          <Repeat2 className="w-6 h-6" />
          <div className="w-8 h-8 rounded-md border border-white/50 bg-neutral-900 flex items-center justify-center">
            <Disc className="w-5 h-5" />
          </div>
        </div>
      </div>
    </div>
  );
};
