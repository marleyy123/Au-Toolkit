import React from 'react';
import { YouTubeWatchData } from '../../../types';
import { DEFAULT_AVATAR } from '../../../data/defaultTemplates';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import { stopCanvasPan } from './youtubeWatchHelpers';

interface YouTubeWatchCommentCardProps {
  data: YouTubeWatchData;
  isDark: boolean;
  isId: boolean;
  commentsHeading: string;
  defaultCommentsHeading: string;
  commentCount: string;
  commentCarouselIndex: number;
  commenterSrc: string;
  commenterName: string;
  hasCommenterName: boolean;
  commentText: string;
  hasCommentText: boolean;
  defaultCommentPlaceholder: string;
  onChange?: (updated: YouTubeWatchData) => void;
}

export const YouTubeWatchCommentCard: React.FC<YouTubeWatchCommentCardProps> = ({
  data,
  isDark,
  isId,
  commentsHeading,
  defaultCommentsHeading,
  commentCount,
  commentCarouselIndex,
  commenterSrc,
  commenterName,
  hasCommenterName,
  commentText,
  hasCommentText,
  defaultCommentPlaceholder,
  onChange,
}) => (
  <div className={`shrink-0 px-3.5 pb-3 ${isDark ? 'bg-[#0F0F0F]' : 'bg-white'}`}>
    <div
      role="button"
      tabIndex={0}
      onPointerDown={stopCanvasPan}
      onMouseDown={stopCanvasPan}
      onClick={() => {
        if (onChange) {
          onChange({ ...data, commentCarouselIndex: ((commentCarouselIndex ?? 0) + 1) % 3 });
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          if (onChange) {
            onChange({ ...data, commentCarouselIndex: ((commentCarouselIndex ?? 0) + 1) % 3 });
          }
        }
      }}
      className={`no-drag rounded-xl transition-colors px-3.5 py-2.5 cursor-pointer ${
        isDark ? 'bg-[#272727] hover:bg-[#2F2F2F]' : 'bg-[#F2F2F2] hover:bg-[#EAEAEA]'
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-baseline gap-1.5 min-w-0" onClick={(e) => e.stopPropagation()}>
          <span className={`text-[13.5px] font-bold ${isDark ? 'text-white' : 'text-[#0F0F0F]'}`}>
            <InlineEditableText
              value={commentsHeading}
              placeholder={defaultCommentsHeading}
              onSave={onChange ? (val) => onChange({ ...data, commentsHeading: val }) : undefined}
            />
          </span>
          <span className={`text-[12.5px] tabular-nums ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
            <InlineEditableText
              value={commentCount}
              placeholder="0"
              onSave={onChange ? (val) => onChange({ ...data, commentCount: val }) : undefined}
            />
          </span>
        </div>

        {/* Small Carousel Indicator Dots at Top-Right */}
        <div className="flex items-center gap-1 shrink-0">
          {[0, 1, 2].map((dotIdx) => {
            const isActiveDot = (commentCarouselIndex % 3) === dotIdx;
            return (
              <button
                key={dotIdx}
                type="button"
                onPointerDown={stopCanvasPan}
                onMouseDown={stopCanvasPan}
                onClick={(e) => {
                  e.stopPropagation();
                  if (onChange) onChange({ ...data, commentCarouselIndex: dotIdx });
                }}
                className={`no-drag h-[4px] rounded-full transition-all cursor-pointer ${
                  isActiveDot
                    ? isDark
                      ? 'w-[12px] bg-white'
                      : 'w-[12px] bg-[#0F0F0F]'
                    : isDark
                    ? 'w-[4px] bg-white/35'
                    : 'w-[4px] bg-black/25'
                }`}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-2 flex items-start gap-2.5 min-w-0" onClick={(e) => e.stopPropagation()}>
        <div
          onPointerDown={onChange ? stopCanvasPan : undefined}
          onMouseDown={onChange ? stopCanvasPan : undefined}
          onClick={(e) => {
            e.stopPropagation();
            if (!onChange) return;
            triggerImageFilePicker((img) => onChange({ ...data, commenterAvatar: img }));
          }}
          title={onChange ? (isId ? 'Klik untuk upload avatar komentator' : 'Click to upload commenter avatar') : undefined}
          className={`w-[26px] h-[26px] rounded-full overflow-hidden shrink-0 ${isDark ? 'bg-[#3A3A3A]' : 'bg-neutral-300'} mt-0.5 ${onChange ? 'no-drag cursor-pointer' : ''}`}
        >
          <img
            src={commenterSrc || DEFAULT_AVATAR}
            alt={commenterName || (isId ? 'Komentator' : 'Commenter')}
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover ${!commenterSrc ? 'opacity-60' : ''}`}
            onError={(e) => {
              (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
            }}
          />
        </div>
        <div className="text-[12px] leading-[1.35] min-w-0 flex-1 break-words line-clamp-2">
          {(hasCommenterName || onChange) && (
            <span className={`font-medium mr-1.5 ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
              <InlineEditableText
                value={commenterName}
                placeholder={isId ? '@komentator' : '@commenter'}
                onSave={onChange ? (val) => onChange({ ...data, commenterName: val }) : undefined}
              />
            </span>
          )}
          <span
            className={
              hasCommentText
                ? isDark
                  ? 'text-[#F1F1F1]'
                  : 'text-[#0F0F0F]'
                : isDark
                ? 'text-white/40'
                : 'text-black/40'
            }
          >
            <InlineEditableText
              multiline
              value={commentText}
              placeholder={defaultCommentPlaceholder}
              onSave={onChange ? (val) => onChange({ ...data, commentText: val }) : undefined}
            />
          </span>
        </div>
      </div>
    </div>
  </div>
);
