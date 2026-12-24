import React from 'react';
import { Music } from 'lucide-react';
import { renderFormattedTextWithAppleEmojis } from '../../../../../utils/emojiUtils';
import { isDarkColor } from '../helpers/instagramStoryHelpers';

interface Props {
  shouldShowMusicPlayer: boolean;
  musicTitle?: string;
  musicArtist?: string;
  musicCover?: string;
  musicStyle?: string;
  musicLyrics?: string;
  musicCardBg?: string;
  musicPosX?: number;
  musicPosY?: number;
  musicScale?: number;
  canDrag: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
}

export const InstagramStoryMusicPlayer: React.FC<Props> = ({
  shouldShowMusicPlayer,
  musicTitle = '',
  musicArtist = '',
  musicCover = '',
  musicStyle = 'pill',
  musicLyrics = '',
  musicCardBg = 'rgba(0,0,0,0.62)',
  musicPosX = 50,
  musicPosY = 72,
  musicScale = 100,
  canDrag,
  onPointerDown,
  onPointerMove,
  onPointerUp,
}) => {
  if (!shouldShowMusicPlayer) return null;

  const displayTitle = musicTitle?.trim() || 'Song Title';
  const displayArtist = musicArtist?.trim() || 'Artist';
  const coverUrl = (musicCover || '').trim();
  const activeStyle: 'pill' | 'card' | 'lyrics' | 'minimal' =
    musicStyle === 'card' || musicStyle === 'lyrics' || musicStyle === 'minimal' ? musicStyle : 'pill';
  const currentX = musicPosX ?? 50;
  const currentY = musicPosY ?? 72;
  const currentScale = Math.max(0.55, Math.min(1.55, Number(musicScale ?? 100) / 100));
  const cardBgVal = musicCardBg || 'rgba(0,0,0,0.62)';
  const isLightCard =
    cardBgVal.includes('255,255,255') ||
    cardBgVal.includes('255, 255, 255') ||
    (cardBgVal.startsWith('#') && !isDarkColor(cardBgVal));
  const cardTextCls = isLightCard ? 'text-neutral-900' : 'text-white';
  const cardSubCls = isLightCard ? 'text-neutral-600' : 'text-white/80';
  const eqColor = '#FFFFFF';

  const renderCoverBox = (boxCls: string, iconCls: string) => (
    <div className={`${boxCls} overflow-hidden bg-neutral-800 flex items-center justify-center shrink-0 relative`}>
      {coverUrl ? (
        <img
          src={coverUrl}
          alt={displayTitle}
          crossOrigin={coverUrl.startsWith('http') ? 'anonymous' : undefined}
          className="w-full h-full object-cover pointer-events-none select-none"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-purple-600 via-pink-500 to-amber-500 flex items-center justify-center">
          <Music className={`${iconCls} text-white/90`} />
        </div>
      )}
    </div>
  );

  const renderEqBars = () => (
    <div className="flex items-end gap-[2.5px] h-[14px] shrink-0">
      <span className="w-[2.5px] h-[8px] rounded-full inline-block animate-pulse" style={{ backgroundColor: eqColor }} />
      <span className="w-[2.5px] h-[14px] rounded-full inline-block" style={{ backgroundColor: eqColor }} />
      <span className="w-[2.5px] h-[10px] rounded-full inline-block animate-pulse" style={{ backgroundColor: eqColor }} />
    </div>
  );

  const lyricsLines = (musicLyrics && musicLyrics.trim()
    ? musicLyrics.split('\n').map((l: string) => l.trim()).filter(Boolean)
    : ['♪ ...', displayTitle]
  ).slice(0, 5);

  return (
    <div
      id="ig-story-music-sticker"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onClick={(e) => e.stopPropagation()}
      className={`absolute z-30 select-none touch-none max-w-[88%] ${
        canDrag ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
      style={{
        left: `${currentX}%`,
        top: `${currentY}%`,
        transform: `translate(-50%, -50%) scale(${currentScale})`,
        transformOrigin: 'center center',
      }}
      title={canDrag ? 'Geser untuk memindahkan Music Player' : undefined}
    >
      {activeStyle === 'card' ? (
        <div
          className="w-[154px] rounded-[18px] p-2.5 flex flex-col gap-2 backdrop-blur-md border border-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.38)]"
          style={{ backgroundColor: cardBgVal }}
        >
          <div className="relative w-full aspect-square rounded-[12px] overflow-hidden shadow-xs">
            {renderCoverBox('w-full h-full rounded-[12px]', 'w-9 h-9')}
            <div className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs rounded-full px-1.5 py-1 flex items-center justify-center">
              <div className="scale-75 origin-center">{renderEqBars()}</div>
            </div>
          </div>
          <div className="flex flex-col min-w-0 text-left px-0.5">
            <span className={`text-[12.5px] font-bold leading-[1.2] tracking-tight truncate ${cardTextCls}`}>
              {renderFormattedTextWithAppleEmojis(displayTitle)}
            </span>
            <span className={`text-[10.5px] font-normal leading-[1.2] tracking-tight truncate mt-0.5 ${cardSubCls}`}>
              {renderFormattedTextWithAppleEmojis(displayArtist)}
            </span>
          </div>
        </div>
      ) : activeStyle === 'lyrics' ? (
        <div className="w-[270px] max-w-full flex flex-col items-center text-center gap-2.5 px-2">
          <div className="flex flex-col items-center gap-1 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)]">
            {lyricsLines.map((line: string, idx: number) => {
              const isMainLine = idx === Math.floor(lyricsLines.length / 2);
              return (
                <p
                  key={idx}
                  className={`leading-snug tracking-tight break-words ${
                    isMainLine
                      ? 'text-[19px] font-extrabold text-white'
                      : 'text-[14px] font-bold text-white/60'
                  }`}
                >
                  {renderFormattedTextWithAppleEmojis(line)}
                </p>
              );
            })}
          </div>
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md border border-white/15 max-w-[230px]">
            {renderCoverBox('w-5 h-5 rounded-[5px]', 'w-3 h-3')}
            <span className="text-[10.5px] text-white font-semibold truncate">
              {renderFormattedTextWithAppleEmojis(displayTitle)}
              {musicArtist?.trim() ? ` • ${musicArtist.trim()}` : ''}
            </span>
          </div>
        </div>
      ) : activeStyle === 'minimal' ? (
        <div className="w-[148px] flex flex-col items-center gap-1.5">
          <div className="relative w-[132px] h-[132px] rounded-[14px] overflow-hidden shadow-[0_10px_28px_rgba(0,0,0,0.42)]">
            {renderCoverBox('w-full h-full rounded-[14px]', 'w-8 h-8')}
            <div className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-xs rounded-full px-1.5 py-1 flex items-center justify-center">
              <div className="scale-75 origin-center">{renderEqBars()}</div>
            </div>
          </div>
          <div className="flex flex-col items-center min-w-0 w-full text-center px-1 drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)]">
            <span className="text-[13px] font-bold leading-[1.2] tracking-tight text-white truncate w-full">
              {renderFormattedTextWithAppleEmojis(displayTitle)}
            </span>
            <span className="text-[11px] font-normal leading-[1.2] tracking-tight text-white/90 truncate w-full mt-0.5">
              {renderFormattedTextWithAppleEmojis(displayArtist)}
            </span>
          </div>
        </div>
      ) : (
        <div
          className="min-w-[215px] max-w-[285px] rounded-[16px] px-2.5 py-2 flex items-center gap-2.5 backdrop-blur-md border border-white/15 shadow-[0_10px_28px_rgba(0,0,0,0.38)]"
          style={{ backgroundColor: cardBgVal }}
        >
          <div className="relative w-11 h-11 rounded-[10px] overflow-hidden shrink-0">
            {renderCoverBox('w-full h-full rounded-[10px]', 'w-5 h-5')}
            <div className="absolute inset-0 bg-black/35 flex items-center justify-center pointer-events-none">
              {renderEqBars()}
            </div>
          </div>
          <div className="flex flex-col min-w-0 flex-1 text-left pr-1">
            <span className={`text-[13px] font-bold leading-[1.2] tracking-tight truncate ${cardTextCls}`}>
              {renderFormattedTextWithAppleEmojis(displayTitle)}
            </span>
            <span className={`text-[11px] font-normal leading-[1.2] tracking-tight truncate mt-0.5 ${cardSubCls}`}>
              {renderFormattedTextWithAppleEmojis(displayArtist)}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
