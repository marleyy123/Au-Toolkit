import React from 'react';
import { YouTubeChannelData } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { ChannelHeaderSection } from './youtube-channel/ChannelHeaderSection';
import { ChannelVideosFeed } from './youtube-channel/ChannelVideosFeed';

interface Props {
  data: YouTubeChannelData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: YouTubeChannelData) => void;
}

const stopCanvasPan = (e: React.SyntheticEvent) => {
  e.stopPropagation();
};

export const YouTubeChannelPreview: React.FC<Props> = ({
  data,
  previewRef,
  onChange,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const {
    aspectRatio = '9:16',
    theme = 'light',
    showWatermark = false,
    watermarkText = '',
  } = (data || {}) as Partial<YouTubeChannelData>;

  const isDark = theme === 'dark';

  const getAspectClass = () => {
    switch (aspectRatio) {
      case '1:1':
        return 'aspect-square';
      case '4:5':
        return 'aspect-[4/5]';
      case '16:9':
        return 'aspect-[16/9]';
      case '9:16':
      default:
        return 'aspect-[9/16]';
    }
  };

  return (
    <div
      ref={previewRef}
      id="preview-target"
      style={{
        borderRadius: 'var(--preview-corner-radius, 0px)',
      }}
      className={`
        relative
        w-[390px]
        min-w-[390px]
        max-w-[390px]
        shrink-0
        mx-auto
        ${isDark ? 'bg-[#0F0F0F] text-white' : 'bg-white text-[#0F0F0F]'}
        flex
        flex-col
        overflow-hidden
        border-0
        outline-none
        shadow-2xl
        select-none
        font-sans
        ${getAspectClass()}
      `}
    >
      <div className="flex-1 overflow-y-auto scrollbar-none pb-8">
        <ChannelHeaderSection
          data={data}
          isDark={isDark}
          isId={isId}
          stopCanvasPan={stopCanvasPan}
          onChange={onChange}
        />
        <ChannelVideosFeed
          data={data}
          isDark={isDark}
          isId={isId}
          stopCanvasPan={stopCanvasPan}
          onChange={onChange}
        />
      </div>

      {/* Optional Watermark */}
      {showWatermark && watermarkText && (
        <div className="absolute bottom-2 left-0 right-0 text-center pointer-events-none z-30">
          <span className={`text-[11px] font-medium tracking-wider ${isDark ? 'text-white/40' : 'text-black/40'}`}>
            {watermarkText}
          </span>
        </div>
      )}
    </div>
  );
};
