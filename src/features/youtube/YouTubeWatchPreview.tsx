import React from 'react';
import { DEFAULT_AVATAR } from '../../data/defaultTemplates';
import { YouTubeWatchData } from './YouTubeWatchForm';
import { InlineEditableText } from '../../components/InlinePreviewControls';
import { ThumbsUp, ThumbsDown, Share2, Download, BookmarkPlus, Play, ChevronDown } from 'lucide-react';

interface Props {
  data: YouTubeWatchData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: YouTubeWatchData) => void;
}

export const YouTubeWatchPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const isDark = (data?.theme || 'dark') === 'dark';

  return (
    <div
      ref={previewRef}
      id="export-yt-watch"
      className={`w-[390px] min-w-[390px] max-w-[390px] mx-auto font-sans select-none overflow-hidden pb-4 ${
        isDark ? 'bg-[#0f0f0f] text-white' : 'bg-white text-[#0f0f0f]'
      }`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Video Player */}
      <div className="relative w-full aspect-video bg-black overflow-hidden">
        {data?.videoThumbnail ? (
          <img src={data.videoThumbnail} alt="" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-xs text-neutral-500">Video Player</div>
        )}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-12 h-12 rounded-full bg-black/60 flex items-center justify-center">
            <Play className="w-6 h-6 text-white fill-white ml-0.5" />
          </div>
        </div>
        <div className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white bg-black/60 px-1.5 py-0.5 rounded">
          {data?.currentTime || '03:12'} / {data?.totalTime || '12:45'}
        </div>
        <div className="absolute bottom-0 inset-x-0 h-1 bg-white/30">
          <div className="h-full w-1/3 bg-[#ff0000]" />
        </div>
      </div>

      {/* Title & Meta */}
      <div className="px-3.5 pt-3 space-y-2.5">
        <div>
          <h2 className="text-[16px] font-bold leading-snug">
            <InlineEditableText
              value={data?.videoTitle || 'Midnight Drive Through Seoul | 4K Vlog'}
              onChange={onChange ? (v) => onChange({ ...data, videoTitle: v }) : undefined}
            />
          </h2>
          <div className={`text-xs mt-1 ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
            {data?.viewsCount || '128K views'} • {data?.timeAgo || '2 hours ago'}
          </div>
        </div>

        {/* Channel Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={data?.channelAvatar || DEFAULT_AVATAR} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
            <div className="min-w-0">
              <div className="text-[13.5px] font-bold truncate">{data?.channelName || 'Alex Studio'}</div>
              <div className={`text-[11px] ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>{data?.subscribers || '245K'}</div>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onChange && onChange({ ...data, isSubscribed: !data?.isSubscribed })}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer ${
              data?.isSubscribed
                ? isDark ? 'bg-white/10 text-white' : 'bg-neutral-200 text-black'
                : isDark ? 'bg-white text-black' : 'bg-black text-white'
            }`}
          >
            {data?.isSubscribed ? 'Subscribed' : 'Subscribe'}
          </button>
        </div>

        {/* Action Pills */}
        <div className="flex items-center gap-2 overflow-x-auto py-1 text-xs font-semibold">
          <div className={`flex items-center rounded-full ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
            <button
              type="button"
              onClick={() => onChange && onChange({ ...data, isLiked: !data?.isLiked })}
              className="flex items-center gap-1.5 px-3 py-1.5 cursor-pointer"
            >
              <ThumbsUp className={`w-4 h-4 ${data?.isLiked ? 'fill-current text-[#3ea6ff]' : ''}`} />
              <span>{data?.likesCount || '14K'}</span>
            </button>
            <div className={`w-px h-4 ${isDark ? 'bg-white/20' : 'bg-black/15'}`} />
            <button type="button" className="px-3 py-1.5">
              <ThumbsDown className="w-4 h-4" />
            </button>
          </div>
          <span className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
            <Share2 className="w-4 h-4" /> Share
          </span>
          <span className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
            <Download className="w-4 h-4" /> Download
          </span>
          <span className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 shrink-0 ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
            <BookmarkPlus className="w-4 h-4" /> Save
          </span>
        </div>

        {/* Comments Preview Box */}
        <div className={`p-3 rounded-xl space-y-2 ${isDark ? 'bg-white/10' : 'bg-neutral-100'}`}>
          <div className="flex items-center justify-between text-xs font-bold">
            <span>Comments {data?.commentsCount || '642'}</span>
            <ChevronDown className="w-4 h-4" />
          </div>
          <div className="flex items-center gap-2 text-xs">
            <img src={DEFAULT_AVATAR} alt="" className="w-6 h-6 rounded-full object-cover shrink-0" />
            <p className="truncate">
              <span className="font-semibold mr-1">{data?.topCommentUser || '@mina_kim'}</span>
              <InlineEditableText
                value={data?.topCommentText || 'This edit is unreal!!'}
                onChange={onChange ? (v) => onChange({ ...data, topCommentText: v }) : undefined}
              />
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
