import React from 'react';
import { YouTubeShortsData } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { triggerImageFilePicker } from '../../components/InlinePreviewControls';
import {
  BackArrowIcon,
  SearchIcon,
  MoreDotsHorizontalIcon,
} from './youtube-shorts/YouTubeShortsIcons';
import { ShortsActionSidebar } from './youtube-shorts/ShortsActionSidebar';
import { ShortsChannelFooter } from './youtube-shorts/ShortsChannelFooter';

interface Props {
  data: YouTubeShortsData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: YouTubeShortsData) => void;
}

const formatHandle = (handle?: string): string => {
  const raw = (handle || '').trim();
  if (!raw) return '';
  return raw.startsWith('@') ? raw : `@${raw}`;
};

const stopCanvasPan = (e: React.SyntheticEvent) => {
  e.stopPropagation();
};

export const YouTubeShortsPreview: React.FC<Props> = ({
  data,
  previewRef,
  onChange,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const {
    aspectRatio = '9:16',
    showWatermark = false,
    watermarkText = '',

    videoUrl = '',
    channelHandle = '',
    channelAvatar = '',
    isSubscribed = false,
    caption = '',

    likesCount = '',
    commentsCount = '',
    saveLabel = '',
    shareLabel = '',
    soundCoverUrl = '',
    theme = 'light',
  } = (data || {}) as Partial<YouTubeShortsData>;

  const isDark = theme === 'dark';
  const hasVideo = Boolean(videoUrl && videoUrl.trim() !== '');
  const isLightEmpty = !isDark && !hasVideo;

  const getAspectClass = () => {
    switch (aspectRatio) {
      case '1:1':
        return 'aspect-square';
      case '4:5':
        return 'aspect-[4/5]';
      case '9:16':
      default:
        return 'aspect-[9/16]';
    }
  };

  const normalizedHandle = formatHandle(channelHandle);
  const hasHandle = Boolean(normalizedHandle);
  const hasCaption = Boolean(caption && caption.trim() !== '');
  const hasLikes = Boolean(likesCount && likesCount.trim() !== '');
  const hasComments = Boolean(commentsCount && commentsCount.trim() !== '');

  const avatarSrc = channelAvatar && channelAvatar.trim() !== '' ? channelAvatar.trim() : '';
  const soundSrc =
    soundCoverUrl && soundCoverUrl.trim() !== ''
      ? soundCoverUrl.trim()
      : avatarSrc;

  const subscribeText = isSubscribed ? (isId ? 'Disubscribe' : 'Subscribed') : 'Subscribe';
  const resolvedSaveLabel = (saveLabel && saveLabel.trim()) || (isId ? 'Simpan' : 'Save');
  const resolvedShareLabel = (shareLabel && shareLabel.trim()) || (isId ? 'Bagikan' : 'Share');

  return (
    <div
      ref={previewRef}
      id="preview-target"
      style={{
        borderRadius: 'var(--preview-corner-radius, 0px)',
      }}
      className={`relative w-[390px] min-w-[390px] max-w-[390px] mx-auto overflow-hidden ${
        isDark ? 'bg-[#0F0F0F] text-white' : 'bg-[#F4F4F5] text-[#0F0F0F]'
      } border-0 outline-none shadow-2xl select-none font-sans shrink-0 ${getAspectClass()}`}
    >
      {/* 1. FULLSCREEN VIDEO / PHOTO LAYER */}
      <div
        onPointerDown={onChange ? stopCanvasPan : undefined}
        onMouseDown={onChange ? stopCanvasPan : undefined}
        onClick={() => {
          if (!onChange) return;
          triggerImageFilePicker((img) => onChange({ ...data, videoUrl: img }));
        }}
        title={onChange ? (isId ? 'Klik untuk upload video/foto Shorts' : 'Click to upload Shorts image') : undefined}
        className={`absolute inset-0 w-full h-full flex items-center justify-center ${
          isDark
            ? 'bg-gradient-to-b from-[#1E1E22] via-[#151518] to-[#0F0F12]'
            : 'bg-gradient-to-b from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0]'
        } ${onChange ? 'no-drag cursor-pointer' : ''}`}
      >
        {hasVideo ? (
          <img
            src={videoUrl.trim()}
            alt={caption || (isId ? 'Video YouTube Shorts' : 'YouTube Shorts Video')}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <div className={`flex flex-col items-center justify-center gap-2 px-6 text-center ${isDark ? 'text-white/25' : 'text-neutral-400'}`}>
            <svg className="w-10 h-10 opacity-75" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.24-2.53-5.07-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25.03.01 1.2.5 1.2.5L6 14.93c-1.83.97-2.53 3.24-1.56 5.07.97 1.83 3.24 2.53 5.07 1.56l8.5-4.5c1.29-.68 2.06-2.04 1.99-3.49-.07-1.42-.94-2.68-2.23-3.25zM10 14.65v-5.3L15 12l-5 2.65z" />
            </svg>
            <span className="text-xs font-medium tracking-wide">
              {isId ? 'Video / Foto Shorts' : 'Shorts Video / Photo'}
            </span>
          </div>
        )}

        {(hasVideo || isDark) && (
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/65 pointer-events-none" />
        )}
      </div>

      {/* 2. TOP OVERLAY CONTROLS */}
      <div className={`absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between z-20 ${isLightEmpty ? 'text-[#0F0F0F]' : 'text-white'}`}>
        <button
          type="button"
          onPointerDown={stopCanvasPan}
          onMouseDown={stopCanvasPan}
          className={`no-drag w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
            isLightEmpty ? 'hover:bg-black/10' : 'hover:bg-white/15 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]'
          }`}
          title={isId ? 'Kembali' : 'Back'}
        >
          <BackArrowIcon />
        </button>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            className={`no-drag w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isLightEmpty ? 'hover:bg-black/10' : 'hover:bg-white/15 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]'
            }`}
            title={isId ? 'Cari' : 'Search'}
          >
            <SearchIcon />
          </button>
          <button
            type="button"
            onPointerDown={stopCanvasPan}
            onMouseDown={stopCanvasPan}
            className={`no-drag w-9 h-9 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
              isLightEmpty ? 'hover:bg-black/10' : 'hover:bg-white/15 drop-shadow-[0_1px_3px_rgba(0,0,0,0.6)]'
            }`}
            title={isId ? 'Opsi lainnya' : 'More options'}
          >
            <MoreDotsHorizontalIcon />
          </button>
        </div>
      </div>

      {/* 3. RIGHT-SIDE VERTICAL ACTION STACK */}
      <ShortsActionSidebar
        data={data}
        isLightEmpty={isLightEmpty}
        isId={isId}
        hasLikes={hasLikes}
        hasComments={hasComments}
        soundSrc={soundSrc}
        resolvedSaveLabel={resolvedSaveLabel}
        resolvedShareLabel={resolvedShareLabel}
        stopCanvasPan={stopCanvasPan}
        onChange={onChange}
      />

      {/* 4. BOTTOM-LEFT CHANNEL INFO + TITLE/CAPTION */}
      <ShortsChannelFooter
        data={data}
        isLightEmpty={isLightEmpty}
        isId={isId}
        avatarSrc={avatarSrc}
        normalizedHandle={normalizedHandle}
        hasHandle={hasHandle}
        hasCaption={hasCaption}
        subscribeText={subscribeText}
        stopCanvasPan={stopCanvasPan}
        onChange={onChange}
      />

      {/* Optional Watermark */}
      {showWatermark && watermarkText && (
        <div className="absolute top-3 left-0 right-0 text-center pointer-events-none z-30">
          <span className={`text-[10.5px] font-medium tracking-wider ${isLightEmpty ? 'text-black/40' : 'text-white/40'}`}>
            {watermarkText}
          </span>
        </div>
      )}
    </div>
  );
};

