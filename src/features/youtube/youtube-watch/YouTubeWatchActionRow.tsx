import React from 'react';
import { YouTubeWatchData } from '../../../types';
import { DEFAULT_AVATAR } from '../../../data/defaultTemplates';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import {
  MoreDotsHorizontalIcon,
  YouTubeDislikeIcon,
  YouTubeLikeIcon,
  YouTubeShareIcon,
  YouTubeSparkleRemixIcon,
} from './YouTubeWatchIcons';
import { stopCanvasPan } from './youtubeWatchHelpers';

interface YouTubeWatchActionRowProps {
  data: YouTubeWatchData;
  isDesktop: boolean;
  isDark: boolean;
  isId: boolean;
  avatarSrc: string;
  normalizedHandle: string;
  channelHandle: string;
  hasHandle: boolean;
  subscriberCount: string;
  defaultSubscribersLabel: string;
  isSubscribed: boolean;
  subscribeLabel: string;
  isLiked: boolean;
  isDisliked: boolean;
  likesCount: string;
  hasLikes: boolean;
  shareLabel: string;
  defaultShareLabel: string;
  remixLabel: string;
  onChange?: (updated: YouTubeWatchData) => void;
}

export const YouTubeWatchActionRow: React.FC<YouTubeWatchActionRowProps> = ({
  data,
  isDesktop,
  isDark,
  isId,
  avatarSrc,
  normalizedHandle,
  channelHandle,
  hasHandle,
  subscriberCount,
  defaultSubscribersLabel,
  isSubscribed,
  subscribeLabel,
  isLiked,
  isDisliked,
  likesCount,
  hasLikes,
  shareLabel,
  defaultShareLabel,
  remixLabel,
  onChange,
}) => {
  if (isDesktop) {
    return (
      <div className="mt-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <div
            onPointerDown={onChange ? stopCanvasPan : undefined}
            onMouseDown={onChange ? stopCanvasPan : undefined}
            onClick={() => {
              if (!onChange) return;
              triggerImageFilePicker((img) => onChange({ ...data, channelAvatar: img }));
            }}
            title={onChange ? (isId ? 'Klik untuk upload avatar channel' : 'Click to upload channel avatar') : undefined}
            className={`w-[38px] h-[38px] rounded-full overflow-hidden shrink-0 ${isDark ? 'bg-[#272727]' : 'bg-neutral-200'} ${onChange ? 'no-drag cursor-pointer' : ''}`}
          >
            <img
              src={avatarSrc || DEFAULT_AVATAR}
              alt={normalizedHandle || 'Channel'}
              referrerPolicy="no-referrer"
              className={`w-full h-full object-cover ${!avatarSrc ? 'opacity-60' : ''}`}
              onError={(e) => {
                (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
              }}
            />
          </div>
          <div className="min-w-0">
            <div
              className={`text-[14px] font-semibold truncate ${
                hasHandle
                  ? isDark
                    ? 'text-white'
                    : 'text-[#0F0F0F]'
                  : isDark
                  ? 'text-white/45'
                  : 'text-black/45'
              }`}
            >
              <InlineEditableText
                value={channelHandle}
                prefix="@"
                stripPrefixOnEdit
                placeholder="username"
                emptyDisplay="@username"
                onSave={onChange ? (val) => onChange({ ...data, channelHandle: val.replace(/^@/, '') }) : undefined}
              />
            </div>
            <div className={`text-[11.5px] truncate ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
              <InlineEditableText
                value={subscriberCount}
                placeholder={defaultSubscribersLabel}
                onSave={onChange ? (val) => onChange({ ...data, subscriberCount: val }) : undefined}
              />
            </div>
          </div>
          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            onClick={() => {
              if (onChange) onChange({ ...data, isSubscribed: !isSubscribed });
            }}
            className={`no-drag ml-2 px-4 h-[34px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
              isSubscribed
                ? isDark
                  ? 'bg-[#272727] text-white hover:bg-[#383838]'
                  : 'bg-[#F2F2F2] text-[#0F0F0F] hover:bg-[#E5E5E5]'
                : isDark
                ? 'bg-white text-[#0F0F0F] hover:bg-neutral-200'
                : 'bg-[#0F0F0F] text-white hover:bg-neutral-800'
            }`}
          >
            {subscribeLabel}
          </button>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <div className={`h-[34px] rounded-full flex items-center shrink-0 overflow-hidden ${isDark ? 'bg-[#272727]' : 'bg-[#F2F2F2]'}`}>
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) {
                  onChange({
                    ...data,
                    isLiked: !isLiked,
                    isDisliked: !isLiked ? false : isDisliked,
                  });
                }
              }}
              className={`no-drag h-full pl-3 pr-2.5 flex items-center gap-1.5 text-[12.5px] font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isDark
                  ? isLiked
                    ? 'text-white bg-white/10'
                    : 'text-white hover:bg-white/10'
                  : isLiked
                  ? 'text-[#0F0F0F] bg-black/10'
                  : 'text-[#0F0F0F] hover:bg-black/5'
              }`}
            >
              <YouTubeLikeIcon active={isLiked} />
              <span
                onClick={(e) => e.stopPropagation()}
                className={`tabular-nums ${
                  hasLikes
                    ? isDark
                      ? 'text-white'
                      : 'text-[#0F0F0F]'
                    : isDark
                    ? 'text-white/50'
                    : 'text-black/50'
                }`}
              >
                <InlineEditableText
                  value={likesCount}
                  placeholder="0"
                  onSave={onChange ? (val) => onChange({ ...data, likesCount: val }) : undefined}
                />
              </span>
            </button>
            <div className={`w-px h-4 shrink-0 ${isDark ? 'bg-white/15' : 'bg-black/15'}`} />
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) {
                  onChange({
                    ...data,
                    isDisliked: !isDisliked,
                    isLiked: !isDisliked ? false : isLiked,
                  });
                }
              }}
              className={`no-drag h-full px-3 flex items-center justify-center transition-colors cursor-pointer ${
                isDark
                  ? isDisliked
                    ? 'text-white bg-white/10'
                    : 'text-white hover:bg-white/10'
                  : isDisliked
                  ? 'text-[#0F0F0F] bg-black/10'
                  : 'text-[#0F0F0F] hover:bg-black/5'
              }`}
              title={isId ? 'Tidak suka' : 'Dislike'}
            >
              <YouTubeDislikeIcon active={isDisliked} />
            </button>
          </div>

          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            className={`no-drag h-[34px] px-3 rounded-full text-[12.5px] font-medium flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
              isDark ? 'bg-[#272727] hover:bg-[#383838] text-white' : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
            }`}
          >
            <YouTubeShareIcon />
            <span>{(shareLabel && shareLabel.trim()) || defaultShareLabel}</span>
          </button>

          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            className={`no-drag h-[34px] px-3 rounded-full text-[12.5px] font-medium flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors whitespace-nowrap ${
              isDark ? 'bg-[#272727] hover:bg-[#383838] text-white' : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
            }`}
          >
            <YouTubeSparkleRemixIcon />
            <span>{(remixLabel && remixLabel.trim()) || 'Remix'}</span>
          </button>

          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            className={`no-drag w-[34px] h-[34px] rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
              isDark ? 'bg-[#272727] hover:bg-[#383838] text-white' : 'bg-[#F2F2F2] hover:bg-[#E5E5E5] text-[#0F0F0F]'
            }`}
            title={isId ? 'Opsi lainnya' : 'More options'}
          >
            <MoreDotsHorizontalIcon />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-3 flex items-center justify-between gap-2">
      <div className="flex items-center gap-2 shrink-0">
        <div
          onPointerDown={onChange ? stopCanvasPan : undefined}
          onMouseDown={onChange ? stopCanvasPan : undefined}
          onClick={() => {
            if (!onChange) return;
            triggerImageFilePicker((img) => onChange({ ...data, channelAvatar: img }));
          }}
          title={onChange ? (isId ? 'Klik untuk upload avatar channel' : 'Click to upload channel avatar') : undefined}
          className={`w-[34px] h-[34px] rounded-full overflow-hidden shrink-0 ${isDark ? 'bg-[#272727]' : 'bg-neutral-200'} ${onChange ? 'no-drag cursor-pointer' : ''}`}
        >
          <img
            src={avatarSrc || DEFAULT_AVATAR}
            alt={normalizedHandle || 'Channel'}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${!avatarSrc ? 'opacity-60' : ''}`}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
            }}
          />
        </div>
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, isSubscribed: !isSubscribed });
          }}
          className={`no-drag px-3.5 h-[32px] rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
            isSubscribed
              ? isDark
                ? 'bg-[#272727] text-white hover:bg-[#383838]'
                : 'bg-[#F2F2F2] text-[#0F0F0F] hover:bg-[#E5E5E5]'
              : isDark
              ? 'bg-white text-[#0F0F0F] hover:bg-neutral-200'
              : 'bg-[#0F0F0F] text-white hover:bg-neutral-800'
          }`}
        >
          {subscribeLabel}
        </button>
      </div>

      <div className="flex items-center justify-end gap-1.5 min-w-0">
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) {
              onChange({
                ...data,
                isLiked: !isLiked,
                isDisliked: !isLiked ? false : isDisliked,
              });
            }
          }}
          className={`no-drag h-[32px] px-1.5 rounded-full flex items-center gap-1 text-[12px] font-medium transition-colors cursor-pointer shrink-0 whitespace-nowrap ${
            isDark
              ? isLiked
                ? 'text-white bg-white/15'
                : 'text-white hover:bg-white/10'
              : isLiked
              ? 'text-[#0F0F0F] bg-black/10'
              : 'text-[#0F0F0F] hover:bg-black/5'
          }`}
          title={isId ? 'Suka' : 'Like'}
        >
          <YouTubeLikeIcon active={isLiked} />
          {(hasLikes || onChange) && (
            <span onClick={(e) => e.stopPropagation()} className="tabular-nums">
              <InlineEditableText
                value={likesCount}
                placeholder="0"
                onSave={onChange ? (val) => onChange({ ...data, likesCount: val }) : undefined}
              />
            </span>
          )}
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) {
              onChange({
                ...data,
                isDisliked: !isDisliked,
                isLiked: !isDisliked ? false : isLiked,
              });
            }
          }}
          className={`no-drag w-[30px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isDark
              ? isDisliked
                ? 'text-white bg-white/15'
                : 'text-white hover:bg-white/10'
              : isDisliked
              ? 'text-[#0F0F0F] bg-black/10'
              : 'text-[#0F0F0F] hover:bg-black/5'
          }`}
          title={isId ? 'Tidak suka' : 'Dislike'}
        >
          <YouTubeDislikeIcon active={isDisliked} />
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className={`no-drag w-[30px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isDark ? 'text-white hover:bg-white/10' : 'text-[#0F0F0F] hover:bg-black/5'
          }`}
          title={(shareLabel && shareLabel.trim()) || defaultShareLabel}
        >
          <YouTubeShareIcon />
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className={`no-drag w-[30px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isDark ? 'text-white hover:bg-white/10' : 'text-[#0F0F0F] hover:bg-black/5'
          }`}
          title={(remixLabel && remixLabel.trim()) || 'Remix'}
        >
          <YouTubeSparkleRemixIcon />
        </button>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className={`no-drag w-[26px] h-[32px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
            isDark ? 'text-white hover:bg-white/10' : 'text-[#0F0F0F] hover:bg-black/5'
          }`}
          title={isId ? 'Opsi lainnya' : 'More options'}
        >
          <MoreDotsHorizontalIcon />
        </button>
      </div>
    </div>
  );
};

