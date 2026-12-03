import React from 'react';
import { YouTubeWatchRecommendation } from '../../../types';
import { DEFAULT_AVATAR } from '../../../data/defaultTemplates';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import { MoreDotsVerticalIcon } from './YouTubeWatchIcons';
import { stopCanvasPan } from './youtubeWatchHelpers';

interface YouTubeWatchRecommendationCardProps {
  rec: YouTubeWatchRecommendation;
  idx: number;
  isPlaceholder?: boolean;
  isDark: boolean;
  isId: boolean;
  defaultViewsLabel: string;
  defaultUploadTimeLabel: string;
  canEdit: boolean;
  onUpdateField: (patch: Partial<YouTubeWatchRecommendation>) => void;
}

export const YouTubeWatchRecommendationCard: React.FC<YouTubeWatchRecommendationCardProps> = ({
  rec,
  isPlaceholder = false,
  isDark,
  isId,
  defaultViewsLabel,
  defaultUploadTimeLabel,
  canEdit,
  onUpdateField,
}) => {
  const hasThumb = Boolean(rec.thumbnailUrl && rec.thumbnailUrl.trim() !== '');
  const hasAvatar = Boolean(rec.channelAvatar && rec.channelAvatar.trim() !== '');
  const hasTitle = Boolean(rec.title && rec.title.trim() !== '');
  const hasChannel = Boolean(rec.channelName && rec.channelName.trim() !== '');
  const hasRecViews = Boolean(rec.views && rec.views.trim() !== '');
  const hasRecTime = Boolean(rec.uploadTime && rec.uploadTime.trim() !== '');
  const hasDuration = Boolean(rec.duration && rec.duration.trim() !== '');

  const fallbackChannel = isId ? 'Nama Channel' : 'Channel Name';

  return (
    <div className={`w-full ${isDark ? 'bg-[#0F0F0F]' : 'bg-white'}`}>
      {/* 16:9 Recommendation Thumbnail */}
      <div
        onPointerDown={canEdit ? stopCanvasPan : undefined}
        onMouseDown={canEdit ? stopCanvasPan : undefined}
        onClick={() => {
          if (!canEdit) return;
          triggerImageFilePicker((img) => onUpdateField({ thumbnailUrl: img }));
        }}
        title={canEdit ? (isId ? 'Klik untuk upload thumbnail rekomendasi' : 'Click to upload thumbnail') : undefined}
        className={`relative w-full aspect-video ${isDark ? 'bg-[#1E1E1E]' : 'bg-neutral-200'} overflow-hidden flex items-center justify-center ${canEdit ? 'no-drag cursor-pointer' : ''}`}
      >
        {hasThumb ? (
          <img
            src={rec.thumbnailUrl!.trim()}
            alt={rec.title || (isId ? 'Video rekomendasi' : 'Recommended video')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <span className={`text-[11px] font-medium tracking-wide ${isDark ? 'text-white/25' : 'text-neutral-500'}`}>
            {isId ? 'Thumbnail Rekomendasi' : 'Recommended Video'}
          </span>
        )}

        {(hasDuration || isPlaceholder) && (
          <div
            onClick={(e) => e.stopPropagation()}
            className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded-[4px] bg-black/80 text-white text-[11px] font-medium leading-none tabular-nums"
          >
            <InlineEditableText
              value={rec.duration}
              placeholder="0:00"
              onSave={canEdit ? (val) => onUpdateField({ duration: val }) : undefined}
            />
          </div>
        )}
      </div>

      {/* Recommendation Info Row */}
      <div className="px-3.5 py-2.5 flex items-start gap-3">
        <div
          onPointerDown={canEdit ? stopCanvasPan : undefined}
          onMouseDown={canEdit ? stopCanvasPan : undefined}
          onClick={() => {
            if (!canEdit) return;
            triggerImageFilePicker((img) => onUpdateField({ channelAvatar: img }));
          }}
          title={canEdit ? (isId ? 'Klik untuk upload avatar channel' : 'Click to upload channel avatar') : undefined}
          className={`w-[36px] h-[36px] rounded-full overflow-hidden shrink-0 ${isDark ? 'bg-[#272727]' : 'bg-neutral-200'} mt-0.5 ${canEdit ? 'no-drag cursor-pointer' : ''}`}
        >
          <img
            src={hasAvatar ? rec.channelAvatar!.trim() : DEFAULT_AVATAR}
            alt={rec.channelName || 'Channel'}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${!hasAvatar ? 'opacity-55' : ''}`}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
            }}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3
            className={`text-[13.5px] font-medium leading-[1.3] line-clamp-2 break-words ${
              hasTitle
                ? isDark
                  ? 'text-white'
                  : 'text-[#0F0F0F]'
                : isDark
                ? 'text-white/40'
                : 'text-black/40'
            }`}
          >
            <InlineEditableText
              value={rec.title}
              placeholder={isId ? 'Judul video rekomendasi...' : 'Recommended video title...'}
              onSave={canEdit ? (val) => onUpdateField({ title: val }) : undefined}
            />
          </h3>
          <p
            className={`text-[11.5px] mt-0.5 truncate flex items-center gap-1 ${
              hasChannel || hasRecViews || hasRecTime
                ? isDark
                  ? 'text-[#AAAAAA]'
                  : 'text-[#606060]'
                : isDark
                ? 'text-[#717171]'
                : 'text-neutral-500'
            }`}
          >
            <InlineEditableText
              value={rec.channelName}
              placeholder={fallbackChannel}
              onSave={canEdit ? (val) => onUpdateField({ channelName: val }) : undefined}
            />
            <span>·</span>
            <InlineEditableText
              value={rec.views}
              placeholder={defaultViewsLabel}
              onSave={canEdit ? (val) => onUpdateField({ views: val }) : undefined}
            />
            <span>·</span>
            <InlineEditableText
              value={rec.uploadTime}
              placeholder={defaultUploadTimeLabel}
              onSave={canEdit ? (val) => onUpdateField({ uploadTime: val }) : undefined}
            />
          </p>
        </div>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className={`no-drag p-1 -mr-1 rounded-full shrink-0 cursor-pointer ${
            isDark ? 'text-white/70 hover:text-white' : 'text-neutral-600 hover:text-black'
          }`}
          title={isId ? 'Opsi lainnya' : 'More options'}
        >
          <MoreDotsVerticalIcon />
        </button>
      </div>
    </div>
  );
};
