import React from 'react';
import { YouTubeShortsData } from '../../../types';
import { DEFAULT_AVATAR } from '../../../data/defaultTemplates';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';
import {
  ShortsHeartIcon,
  ShortsCommentIcon,
  ShortsBookmarkIcon,
  ShortsShareIcon,
} from './YouTubeShortsIcons';

interface Props {
  data: YouTubeShortsData;
  isLightEmpty: boolean;
  isId: boolean;
  hasLikes: boolean;
  hasComments: boolean;
  soundSrc: string;
  resolvedSaveLabel: string;
  resolvedShareLabel: string;
  stopCanvasPan: (e: React.SyntheticEvent) => void;
  onChange?: (updated: YouTubeShortsData) => void;
}

export const ShortsActionSidebar: React.FC<Props> = ({
  data,
  isLightEmpty,
  isId,
  hasLikes,
  hasComments,
  soundSrc,
  resolvedSaveLabel,
  resolvedShareLabel,
  stopCanvasPan,
  onChange,
}) => {
  const {
    likesCount = '',
    isLiked = false,
    commentsCount = '',
    isSaved = false,
    saveLabel = '',
    shareLabel = '',
  } = (data || {}) as Partial<YouTubeShortsData>;

  return (
    <div className="absolute right-3 bottom-3.5 flex flex-col items-center gap-4 z-20">
      {/* Heart / Like */}
      <div className={`flex flex-col items-center gap-1 ${isLightEmpty ? '' : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]'}`}>
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, isLiked: !isLiked });
          }}
          className="no-drag cursor-pointer group active:scale-95 transition-transform"
          title={isId ? 'Suka' : 'Like'}
        >
          <ShortsHeartIcon active={isLiked} darkInk={isLightEmpty} />
        </button>
        <span
          className={`text-[12px] font-medium leading-none tabular-nums ${
            hasLikes
              ? isLightEmpty
                ? 'text-[#0F0F0F]'
                : 'text-white'
              : isLightEmpty
              ? 'text-black/55'
              : 'text-white/55'
          }`}
        >
          <InlineEditableText
            value={likesCount}
            placeholder="0"
            onSave={onChange ? (val) => onChange({ ...data, likesCount: val }) : undefined}
          />
        </span>
      </div>

      {/* Comments */}
      <div className={`flex flex-col items-center gap-1 ${isLightEmpty ? '' : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]'}`}>
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className="no-drag cursor-pointer active:scale-95 transition-transform"
          title={isId ? 'Komentar' : 'Comments'}
        >
          <ShortsCommentIcon darkInk={isLightEmpty} />
        </button>
        <span
          className={`text-[12px] font-medium leading-none tabular-nums ${
            hasComments
              ? isLightEmpty
                ? 'text-[#0F0F0F]'
                : 'text-white'
              : isLightEmpty
              ? 'text-black/55'
              : 'text-white/55'
          }`}
        >
          <InlineEditableText
            value={commentsCount}
            placeholder="0"
            onSave={onChange ? (val) => onChange({ ...data, commentsCount: val }) : undefined}
          />
        </span>
      </div>

      {/* Save / Bookmark */}
      <div className={`flex flex-col items-center gap-1 ${isLightEmpty ? '' : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]'}`}>
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, isSaved: !isSaved });
          }}
          className="no-drag cursor-pointer active:scale-95 transition-transform"
          title={resolvedSaveLabel}
        >
          <ShortsBookmarkIcon active={isSaved} darkInk={isLightEmpty} />
        </button>
        <span className={`text-[11.5px] font-medium leading-none ${isLightEmpty ? 'text-[#0F0F0F]' : 'text-white'}`}>
          <InlineEditableText
            value={saveLabel}
            placeholder={isId ? 'Simpan' : 'Save'}
            onSave={onChange ? (val) => onChange({ ...data, saveLabel: val }) : undefined}
          />
        </span>
      </div>

      {/* Share */}
      <div className={`flex flex-col items-center gap-1 ${isLightEmpty ? '' : 'drop-shadow-[0_1px_3px_rgba(0,0,0,0.75)]'}`}>
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className="no-drag cursor-pointer active:scale-95 transition-transform"
          title={resolvedShareLabel}
        >
          <ShortsShareIcon darkInk={isLightEmpty} />
        </button>
        <span className={`text-[11.5px] font-medium leading-none ${isLightEmpty ? 'text-[#0F0F0F]' : 'text-white'}`}>
          <InlineEditableText
            value={shareLabel}
            placeholder={isId ? 'Bagikan' : 'Share'}
            onSave={onChange ? (val) => onChange({ ...data, shareLabel: val }) : undefined}
          />
        </span>
      </div>

      {/* Bottom-Right Sound / Channel Cover Square */}
      <div
        onPointerDown={onChange ? stopCanvasPan : undefined}
        onMouseDown={onChange ? stopCanvasPan : undefined}
        onClick={() => {
          if (!onChange) return;
          triggerImageFilePicker((img) => onChange({ ...data, soundCoverUrl: img }));
        }}
        title={onChange ? (isId ? 'Klik untuk upload cover audio' : 'Click to upload audio cover') : undefined}
        className={`w-[38px] h-[38px] rounded-[8px] border overflow-hidden shadow-md mt-0.5 ${
          isLightEmpty ? 'border-black/20 bg-neutral-200' : 'border-white/35 bg-[#272727]'
        } ${onChange ? 'no-drag cursor-pointer' : ''}`}
      >
        <img
          src={soundSrc || DEFAULT_AVATAR}
          alt="Audio Cover"
          referrerPolicy="no-referrer"
          className={`w-full h-full object-cover ${!soundSrc ? 'opacity-55' : ''}`}
          onError={(e) => {
            (e.target as HTMLImageElement).src = DEFAULT_AVATAR;
          }}
        />
      </div>
    </div>
  );
};
