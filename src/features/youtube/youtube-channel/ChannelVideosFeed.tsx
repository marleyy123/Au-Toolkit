import React from 'react';
import { YouTubeChannelData, YouTubeChannelTab } from '../../../types';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import { GlobeIcon, ThumbsUpIcon, CommentIcon, MoreVerticalIcon } from './YouTubeChannelIcons';

interface Props {
  data: YouTubeChannelData;
  isDark: boolean;
  isId: boolean;
  stopCanvasPan: (e: React.SyntheticEvent) => void;
  onChange?: (updated: YouTubeChannelData) => void;
}

export const ChannelVideosFeed: React.FC<Props> = ({
  data,
  isDark,
  isId,
  stopCanvasPan,
  onChange,
}) => {
  const {
    activeTab = 'videos',
    activeFilter = 'latest',
    videos = [],
  } = (data || {}) as Partial<YouTubeChannelData>;

  const navTabs: { id: YouTubeChannelTab; label: string }[] = [
    { id: 'home', label: isId ? 'Beranda' : 'Home' },
    { id: 'videos', label: isId ? 'Video' : 'Videos' },
    { id: 'shorts', label: 'Shorts' },
  ];

  return (
    <>
      {/* 4. NAVIGATION TABS */}
      <div className={`mt-3 border-b ${isDark ? 'border-[#272727]' : 'border-neutral-200'} px-4 flex items-center space-x-8`}>
        {navTabs.map((tab) => {
          const isActive = (activeTab || 'videos') === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) onChange({ ...data, activeTab: tab.id });
              }}
              className={`no-drag py-2 text-[14px] font-semibold relative transition-colors cursor-pointer ${
                isActive
                  ? (isDark ? 'text-white' : 'text-[#0F0F0F]')
                  : (isDark ? 'text-[#AAAAAA] hover:text-white' : 'text-neutral-500 hover:text-[#0F0F0F]')
              }`}
            >
              <span>{tab.label}</span>
              {isActive && (
                <div className={`h-[2px] ${isDark ? 'bg-white' : 'bg-[#0F0F0F]'} rounded-full absolute bottom-0 left-0 right-0`} />
              )}
            </button>
          );
        })}
      </div>

      {/* 5. FILTER PILLS */}
      <div className="px-4 py-2.5 flex items-center space-x-2 overflow-x-auto scrollbar-none">
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, activeFilter: 'latest' });
          }}
          className={`no-drag px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1.5 transition-colors cursor-pointer shrink-0 ${
            (activeFilter || 'latest') === 'latest'
              ? (isDark ? 'bg-white text-black' : 'bg-[#0F0F0F] text-white')
              : (isDark ? 'bg-[#272727] text-white hover:bg-[#383838]' : 'bg-[#F2F2F2] text-[#0F0F0F] hover:bg-[#E5E5E5]')
          }`}
        >
          <span>{isId ? 'Terbaru' : 'Latest'}</span>
          <svg className="w-3 h-3 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, activeFilter: 'public' });
          }}
          className={`no-drag px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
            activeFilter === 'public'
              ? (isDark ? 'bg-white text-black' : 'bg-[#0F0F0F] text-white')
              : (isDark ? 'bg-[#272727] text-white hover:bg-[#383838]' : 'bg-[#F2F2F2] text-[#0F0F0F] hover:bg-[#E5E5E5]')
          }`}
        >
          {isId ? 'Publik' : 'Public'}
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, activeFilter: 'private' });
          }}
          className={`no-drag px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
            activeFilter === 'private'
              ? (isDark ? 'bg-white text-black' : 'bg-[#0F0F0F] text-white')
              : (isDark ? 'bg-[#272727] text-white hover:bg-[#383838]' : 'bg-[#F2F2F2] text-[#0F0F0F] hover:bg-[#E5E5E5]')
          }`}
        >
          {isId ? 'Pribadi' : 'Private'}
        </button>
      </div>

      {/* 6. VIDEO LIST FEED */}
      <div className="divide-y divide-transparent space-y-3 px-3">
        {videos && videos.length > 0 ? (
          videos.map((vid, vIdx) => {
            const updateVid = (patch: any) => {
              if (!onChange) return;
              onChange({
                ...data,
                videos: videos.map((item, idx) => (idx === vIdx ? { ...item, ...patch } : item)),
              });
            };
            return (
              <div
                key={vid.id}
                className={`flex items-start space-x-3 group rounded-xl p-1 transition-colors ${isDark ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}
              >
                {/* 16:9 Thumbnail with Duration */}
                <div
                  onPointerDown={onChange ? stopCanvasPan : undefined}
                  onMouseDown={onChange ? stopCanvasPan : undefined}
                  onClick={() => {
                    if (!onChange) return;
                    triggerImageFilePicker((img) => updateVid({ thumbnail: img }));
                  }}
                  title={onChange ? (isId ? 'Klik untuk upload thumbnail video' : 'Click to upload video thumbnail') : undefined}
                  className={`w-[145px] h-[82px] rounded-xl overflow-hidden relative shrink-0 ${isDark ? 'bg-neutral-800' : 'bg-neutral-200'} shadow-xs ${onChange ? 'no-drag cursor-pointer' : ''}`}
                >
                  {vid.thumbnail && vid.thumbnail.trim() !== '' ? (
                    <img
                      src={vid.thumbnail.trim()}
                      alt={vid.title || (isId ? 'Thumbnail Video' : 'Video Thumbnail')}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className={`w-full h-full flex items-center justify-center text-neutral-500 text-xs ${
                      isDark ? 'bg-gradient-to-tr from-neutral-800 to-neutral-700' : 'bg-gradient-to-tr from-neutral-200 to-neutral-100'
                    }`}>
                      {isId ? 'Tanpa Thumbnail' : 'No Thumbnail'}
                    </div>
                  )}

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-1.5 right-1.5 px-1 py-0.5 rounded-xs bg-black/80 text-white font-medium text-[10.5px] leading-none"
                  >
                    <InlineEditableText
                      value={vid.duration}
                      placeholder="0:00"
                      onSave={onChange ? (val) => updateVid({ duration: val }) : undefined}
                    />
                  </div>
                </div>

                {/* Video Info Column */}
                <div className="flex-1 min-w-0 pr-1">
                  <h3 className={`text-[13.5px] font-normal leading-snug line-clamp-2 ${
                    vid.title ? (isDark ? 'text-white' : 'text-[#0F0F0F]') : (isDark ? 'text-white/40' : 'text-black/40')
                  }`}>
                    <InlineEditableText
                      value={vid.title}
                      placeholder={isId ? 'Judul video...' : 'Video title...'}
                      onSave={onChange ? (val) => updateVid({ title: val }) : undefined}
                    />
                  </h3>

                  <div className={`text-[12px] mt-1 truncate ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
                    <InlineEditableText
                      value={vid.views}
                      placeholder={isId ? '0 x ditonton' : '0 views'}
                      onSave={onChange ? (val) => updateVid({ views: val }) : undefined}
                    />
                    <span className="mx-1">·</span>
                    <InlineEditableText
                      value={vid.publishedTime}
                      placeholder={isId ? 'baru saja' : 'recently'}
                      onSave={onChange ? (val) => updateVid({ publishedTime: val }) : undefined}
                    />
                  </div>

                  <div className={`flex items-center space-x-3 mt-1.5 text-[11.5px] ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
                    <GlobeIcon isDark={isDark} />

                    <div className="flex items-center space-x-1">
                      <ThumbsUpIcon />
                      <InlineEditableText
                        value={vid.likes}
                        placeholder="0"
                        onSave={onChange ? (val) => updateVid({ likes: val }) : undefined}
                      />
                    </div>

                    <div className="flex items-center space-x-1">
                      <CommentIcon />
                      <InlineEditableText
                        value={vid.comments}
                        placeholder="0"
                        onSave={onChange ? (val) => updateVid({ comments: val }) : undefined}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onPointerDown={stopCanvasPan}
                  onMouseDown={stopCanvasPan}
                  className={`no-drag p-1 rounded-full shrink-0 transition-colors cursor-pointer ${
                    isDark ? 'text-white/70 hover:text-white' : 'text-neutral-600 hover:text-black'
                  }`}
                  title={isId ? 'Opsi' : 'Options'}
                >
                  <MoreVerticalIcon isDark={isDark} />
                </button>
              </div>
            );
          })
        ) : (
          <div className="py-12 text-center text-neutral-500 text-xs">
            {isId
              ? 'Belum ada video. Tambahkan video lewat form di samping.'
              : 'No videos yet. Add a video using the form.'}
          </div>
        )}
      </div>
    </>
  );
};
