import React from 'react';
import { YouTubeChannelData } from '../../../types';
import { DEFAULT_AVATAR } from '../../../data/defaultTemplates';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import { AnalyticsIcon, EditIcon, CommunityIcon } from './YouTubeChannelIcons';

interface Props {
  data: YouTubeChannelData;
  isDark: boolean;
  isId: boolean;
  stopCanvasPan: (e: React.SyntheticEvent) => void;
  onChange?: (updated: YouTubeChannelData) => void;
}

export const ChannelHeaderSection: React.FC<Props> = ({
  data,
  isDark,
  isId,
  stopCanvasPan,
  onChange,
}) => {
  const {
    channelName = '',
    handle = '',
    avatarUrl = '',
    bannerUrl = '',
    bannerTitle = '',
    subscriberCount = '',
    description = '',
    viewMode = 'owner',
    isSubscribed = false,
  } = (data || {}) as Partial<YouTubeChannelData>;

  return (
    <>
      {/* 1. CHANNEL BANNER */}
      <div
        onPointerDown={onChange ? stopCanvasPan : undefined}
        onMouseDown={onChange ? stopCanvasPan : undefined}
        onClick={() => {
          if (!onChange) return;
          triggerImageFilePicker((img) => onChange({ ...data, bannerUrl: img }));
        }}
        title={onChange ? (isId ? 'Klik untuk upload banner channel' : 'Click to upload channel banner') : undefined}
        className={`relative w-full h-[125px] overflow-hidden bg-[#E2E2E2] shrink-0 ${onChange ? 'no-drag cursor-pointer' : ''}`}
      >
        {bannerUrl && bannerUrl.trim() !== '' ? (
          <img
            src={bannerUrl.trim()}
            alt="Channel Banner"
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
            }}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-gradient-to-r from-[#ECECEC] via-[#F2F2F2] to-[#E8E8E8] px-4">
            <span
              onClick={(e) => e.stopPropagation()}
              className={`text-3xl tracking-wide font-normal select-none ${
                bannerTitle || channelName ? 'text-black/90' : 'text-black/30'
              }`}
              style={{
                fontFamily: '"Snell Roundhand", "Brush Script MT", "Playfair Display", "Dancing Script", cursive, serif',
                fontStyle: 'italic',
              }}
            >
              <InlineEditableText
                value={bannerTitle || channelName}
                placeholder={isId ? 'Banner Channel' : 'Channel Banner'}
                onSave={onChange ? (val) => onChange({ ...data, bannerTitle: val }) : undefined}
              />
            </span>
          </div>
        )}
      </div>

      {/* 2. CHANNEL PROFILE INFO + ACTION BUTTONS */}
      <div className="px-4 pt-3 space-y-3">
        <div className="flex items-start space-x-3.5">
          {/* Avatar */}
          <div
            onPointerDown={onChange ? stopCanvasPan : undefined}
            onMouseDown={onChange ? stopCanvasPan : undefined}
            onClick={() => {
              if (!onChange) return;
              triggerImageFilePicker((img) => onChange({ ...data, avatarUrl: img }));
            }}
            title={onChange ? (isId ? 'Klik untuk upload avatar channel' : 'Click to upload channel avatar') : undefined}
            className={`w-[72px] h-[72px] rounded-full overflow-hidden shrink-0 shadow-sm ${isDark ? 'bg-neutral-800' : 'bg-neutral-200'} ${onChange ? 'no-drag cursor-pointer' : ''}`}
          >
            <img
              src={avatarUrl && avatarUrl.trim() !== '' ? avatarUrl.trim() : DEFAULT_AVATAR}
              alt={channelName || 'Channel Avatar'}
              className={`w-full h-full object-cover ${avatarUrl && avatarUrl.trim() !== '' ? '' : 'opacity-65'}`}
              onError={(e) => {
                (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
              }}
            />
          </div>

          {/* Name, Handle, Subscribers */}
          <div className="flex-1 min-w-0 pt-0.5">
            <h1 className={`text-[22px] font-bold tracking-tight leading-tight truncate ${
              channelName ? (isDark ? 'text-white' : 'text-[#0F0F0F]') : (isDark ? 'text-white/40' : 'text-black/40')
            }`}>
              <InlineEditableText
                value={channelName}
                placeholder={isId ? 'Nama Channel' : 'Channel Name'}
                onSave={onChange ? (val) => onChange({ ...data, channelName: val }) : undefined}
              />
            </h1>
            <p className={`text-[13px] font-normal leading-tight mt-0.5 truncate ${
              handle ? (isDark ? 'text-[#AAAAAA]' : 'text-[#606060]') : (isDark ? 'text-[#717171]' : 'text-neutral-400')
            }`}>
              <InlineEditableText
                value={handle}
                prefix="@"
                stripPrefixOnEdit
                placeholder="username"
                emptyDisplay="@username"
                onSave={onChange ? (val) => onChange({ ...data, handle: val.replace(/^@/, '') }) : undefined}
              />
            </p>

            {/* Overlapping Subscriber Avatars + Count */}
            <div className="flex items-center space-x-1.5 mt-1.5">
              <div className="flex -space-x-1.5 shrink-0">
                <div className={`w-4 h-4 rounded-full overflow-hidden ${isDark ? 'bg-neutral-700' : 'bg-neutral-200'}`}>
                  <img
                    src={avatarUrl && avatarUrl.trim() !== '' ? avatarUrl : DEFAULT_AVATAR}
                    alt="Subscriber"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
                    }}
                  />
                </div>
                <div className="w-4 h-4 rounded-full overflow-hidden bg-pink-300 flex items-center justify-center text-[7px] font-bold text-black">
                  🌸
                </div>
                <div className="w-4 h-4 rounded-full overflow-hidden bg-purple-300 flex items-center justify-center text-[7px] font-bold text-black">
                  ✨
                </div>
              </div>
              <span className={`text-[12.5px] font-normal flex items-center ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
                <InlineEditableText
                  value={subscriberCount}
                  placeholder={isId ? '0 subscriber' : '0 subscribers'}
                  onSave={onChange ? (val) => onChange({ ...data, subscriberCount: val }) : undefined}
                />
                <span className={`ml-1 text-[14px] leading-none ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>›</span>
              </span>
            </div>
          </div>
        </div>

        {/* Description / Bio */}
        <div className={`text-[13px] leading-snug ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
          <span className={description ? '' : (isDark ? 'text-[#717171]' : 'text-neutral-400')}>
            <InlineEditableText
              multiline
              value={description}
              placeholder={isId ? 'Deskripsi channel...' : 'Channel description...'}
              onSave={onChange ? (val) => onChange({ ...data, description: val }) : undefined}
            />
          </span>{' '}
          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            className={`no-drag font-semibold cursor-pointer hover:underline ${
              isDark ? 'text-white/95' : 'text-[#0F0F0F]'
            }`}
          >
            {isId ? '...selengkapnya' : '...more'}
          </button>
        </div>

        {/* ACTION BUTTONS (Owner vs Viewer Mode) */}
        {viewMode === 'owner' ? (
          <div className="space-y-2 pt-1">
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                className={`no-drag flex-1 py-2 px-3 rounded-full text-[13px] font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#272727] hover:bg-[#383838] text-white'
                    : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
                }`}
              >
                <AnalyticsIcon />
                <span>Analytics</span>
              </button>

              <button
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                className={`no-drag flex-1 py-2 px-3 rounded-full text-[13px] font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer ${
                  isDark
                    ? 'bg-[#272727] hover:bg-[#383838] text-white'
                    : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
                }`}
              >
                <EditIcon />
                <span>Edit Channel</span>
              </button>
            </div>

            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              className={`no-drag w-full py-2 px-3 rounded-full text-[13px] font-semibold flex items-center justify-center space-x-2 transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#272727] hover:bg-[#383838] text-white'
                  : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
              }`}
            >
              <CommunityIcon />
              <span>{isId ? 'Komunitas' : 'Community'}</span>
            </button>
          </div>
        ) : (
          <div className="flex items-center space-x-2 pt-1">
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) onChange({ ...data, isSubscribed: !isSubscribed });
              }}
              className={`no-drag flex-1 py-2 px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                isSubscribed
                  ? (isDark ? 'bg-[#272727] text-white hover:bg-[#383838]' : 'bg-[#F2F2F2] text-[#0F0F0F] hover:bg-[#E5E5E5]')
                  : (isDark ? 'bg-white text-black hover:bg-neutral-200' : 'bg-[#0F0F0F] text-white hover:bg-neutral-800')
              }`}
            >
              {isSubscribed ? (isId ? 'Disubscribe' : 'Subscribed') : 'Subscribe'}
            </button>
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              className={`no-drag py-2 px-4 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                isDark
                  ? 'bg-[#272727] hover:bg-[#383838] text-white'
                  : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
              }`}
            >
              {isId ? 'Gabung' : 'Join'}
            </button>
          </div>
        )}
      </div>
    </>
  );
};
