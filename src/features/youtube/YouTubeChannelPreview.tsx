import React from 'react';
import { DEFAULT_AVATAR } from '../../data/defaultTemplates';
import { YouTubeChannelData } from './YouTubeChannelForm';
import { InlineEditableText } from '../../components/InlinePreviewControls';
import { ArrowLeft, Search, MoreVertical, Bell } from 'lucide-react';

interface Props {
  data: YouTubeChannelData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: YouTubeChannelData) => void;
}

export const YouTubeChannelPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const isDark = (data?.theme || 'dark') === 'dark';
  const videos = data?.videos?.length
    ? data.videos
    : [{ id: '1', title: 'A Day in My Life (AU Vlog)', views: '42K views', timeAgo: '3 days ago', duration: '14:22', thumbnail: '' }];

  return (
    <div
      ref={previewRef}
      id="export-yt-channel"
      className={`w-[390px] min-w-[390px] max-w-[390px] mx-auto font-sans select-none overflow-hidden pb-4 ${
        isDark ? 'bg-[#0f0f0f] text-white' : 'bg-white text-[#0f0f0f]'
      }`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      <div className="px-3 py-2.5 flex items-center justify-between">
        <ArrowLeft className="w-5 h-5" />
        <div className="flex items-center gap-4">
          <Search className="w-5 h-5" />
          <MoreVertical className="w-5 h-5" />
        </div>
      </div>

      {/* Banner */}
      <div className="mx-3 h-24 rounded-xl overflow-hidden bg-gradient-to-r from-rose-600/70 to-amber-500/70">
        {data?.banner && <img src={data.banner} alt="" className="w-full h-full object-cover" />}
      </div>

      {/* Channel Header */}
      <div className="px-4 pt-3 space-y-2.5">
        <div className="flex items-center gap-3">
          <img src={data?.avatar || DEFAULT_AVATAR} alt="" className="w-16 h-16 rounded-full object-cover shrink-0" />
          <div className="min-w-0">
            <h2 className="text-[20px] font-extrabold leading-tight truncate">
              <InlineEditableText value={data?.channelName || 'Alex Studio'} onChange={onChange ? (v) => onChange({ ...data, channelName: v }) : undefined} />
            </h2>
            <div className={`text-xs ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>
              {data?.handle || '@alexstudio'} • {data?.subscribers || '245K subscribers'} • {data?.videosCount || '64 videos'}
            </div>
          </div>
        </div>

        <p className={`text-xs ${isDark ? 'text-neutral-300' : 'text-neutral-700'}`}>
          <InlineEditableText value={data?.description || 'Welcome to our channel!'} onChange={onChange ? (v) => onChange({ ...data, description: v }) : undefined} />
        </p>

        <button
          type="button"
          onClick={() => onChange && onChange({ ...data, isSubscribed: !data?.isSubscribed })}
          className={`w-full py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
            data?.isSubscribed
              ? isDark ? 'bg-white/10 text-white' : 'bg-neutral-200 text-black'
              : isDark ? 'bg-white text-black' : 'bg-black text-white'
          }`}
        >
          {data?.isSubscribed && <Bell className="w-3.5 h-3.5" />}
          <span>{data?.isSubscribed ? 'Subscribed' : 'Subscribe'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className={`mt-3 px-4 flex items-center gap-5 border-b text-xs font-bold ${isDark ? 'border-white/10 text-neutral-400' : 'border-neutral-200 text-neutral-600'}`}>
        <span className={`py-2 border-b-2 ${isDark ? 'border-white text-white' : 'border-black text-black'}`}>Home</span>
        <span className="py-2">Videos</span>
        <span className="py-2">Shorts</span>
        <span className="py-2">Playlists</span>
      </div>

      {/* Videos */}
      <div className="p-3 space-y-3">
        {videos.map((v, idx) => (
          <div key={v.id || idx} className="flex gap-3">
            <div className="relative w-40 h-24 rounded-lg overflow-hidden bg-neutral-800 shrink-0">
              {v.thumbnail ? <img src={v.thumbnail} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-[10px] text-neutral-500">Thumbnail</div>}
              <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-[10px] font-bold text-white">{v.duration}</span>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[13px] font-semibold leading-snug line-clamp-2">{v.title}</div>
              <div className={`text-[11px] mt-1 ${isDark ? 'text-neutral-400' : 'text-neutral-600'}`}>{v.views} • {v.timeAgo}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
