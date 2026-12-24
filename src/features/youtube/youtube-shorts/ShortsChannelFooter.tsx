import React from 'react';
import { YouTubeShortsData } from '../../../types';
import { DEFAULT_AVATAR } from '../../../data/defaultTemplates';
import { InlineEditableText, triggerImageFilePicker } from '../../../components/InlinePreviewControls';

interface Props {
  data: YouTubeShortsData;
  isLightEmpty: boolean;
  isId: boolean;
  avatarSrc: string;
  normalizedHandle: string;
  hasHandle: boolean;
  hasCaption: boolean;
  subscribeText: string;
  stopCanvasPan: (e: React.SyntheticEvent) => void;
  onChange?: (updated: YouTubeShortsData) => void;
}

export const ShortsChannelFooter: React.FC<Props> = ({
  data,
  isLightEmpty,
  isId,
  avatarSrc,
  normalizedHandle,
  hasHandle,
  hasCaption,
  subscribeText,
  stopCanvasPan,
  onChange,
}) => {
  const {
    channelHandle = '',
    isSubscribed = false,
    caption = '',
  } = (data || {}) as Partial<YouTubeShortsData>;

  return (
    <div className="absolute left-3.5 right-16 bottom-4 z-20 flex flex-col gap-2">
      {/* Channel Row */}
      <div className="flex items-center gap-2 min-w-0">
        <div
          onPointerDown={onChange ? stopCanvasPan : undefined}
          onMouseDown={onChange ? stopCanvasPan : undefined}
          onClick={() => {
            if (!onChange) return;
            triggerImageFilePicker((img) => onChange({ ...data, channelAvatar: img }));
          }}
          title={onChange ? (isId ? 'Klik untuk upload avatar channel' : 'Click to upload channel avatar') : undefined}
          className={`w-[36px] h-[36px] rounded-full overflow-hidden shrink-0 border ${
            isLightEmpty ? 'bg-neutral-200 border-black/15' : 'bg-[#272727] border-white/15'
          } ${onChange ? 'no-drag cursor-pointer' : ''}`}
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

        <span
          className={`text-[14px] font-semibold truncate ${
            isLightEmpty ? '' : 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
          } ${
            hasHandle
              ? isLightEmpty
                ? 'text-[#0F0F0F]'
                : 'text-white'
              : isLightEmpty
              ? 'text-black/55'
              : 'text-white/55'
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
        </span>

        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          onClick={() => {
            if (onChange) onChange({ ...data, isSubscribed: !isSubscribed });
          }}
          className={`no-drag ml-0.5 px-3.5 h-[32px] rounded-full text-[12.5px] font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap shadow-xs ${
            isSubscribed
              ? isLightEmpty
                ? 'bg-black/10 text-[#0F0F0F] hover:bg-black/20'
                : 'bg-white/25 backdrop-blur-sm text-white hover:bg-white/35'
              : isLightEmpty
              ? 'bg-[#0F0F0F] text-white hover:bg-neutral-800'
              : 'bg-white text-[#0F0F0F] hover:bg-neutral-200'
          }`}
        >
          {subscribeText}
        </button>
      </div>

      {/* Video Title / Caption */}
      <p
        className={`text-[13.5px] font-normal leading-snug line-clamp-2 break-words ${
          isLightEmpty ? '' : 'drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)]'
        } ${
          hasCaption
            ? isLightEmpty
              ? 'text-[#0F0F0F]'
              : 'text-white'
            : isLightEmpty
            ? 'text-black/55'
            : 'text-white/55'
        }`}
      >
        <InlineEditableText
          multiline
          value={caption}
          placeholder={isId ? 'Judul atau caption Short...' : 'Short title or caption...'}
          onSave={onChange ? (val) => onChange({ ...data, caption: val }) : undefined}
        />
      </p>
    </div>
  );
};
