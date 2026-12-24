import React from 'react';
import { IMessagePhotoLayout, IMessageTapback } from '../../../types';
import { getAppleEmojiImageUrl } from '../../../utils/emojiUtils';

export const isLightColor = (raw: string): boolean => {
  const trimmed = (raw || '').trim();
  const hexMatch = trimmed.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
  if (hexMatch) {
    const h = hexMatch[1];
    const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
    const num = parseInt(full, 16);
    const r = (num >> 16) & 255;
    const g = (num >> 8) & 255;
    const b = num & 255;
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
  }
  const rgbMatch = trimmed.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
  if (rgbMatch) {
    const r = Number(rgbMatch[1]);
    const g = Number(rgbMatch[2]);
    const b = Number(rgbMatch[3]);
    return (0.299 * r + 0.587 * g + 0.114 * b) / 255 > 0.6;
  }
  return false;
};

interface TapbackBadgeProps {
  tapback?: IMessageTapback;
  isMe?: boolean;
  reactionEmoji?: string;
  isDark: boolean;
  isId: boolean;
  onClear?: () => void;
}

export const IMessageTapbackBadge: React.FC<TapbackBadgeProps> = ({
  tapback,
  isMe,
  reactionEmoji,
  isDark,
  isId,
  onClear,
}) => {
  const customTrimmed = (reactionEmoji || '').trim();
  const hasTapback = Boolean(tapback && tapback !== 'none');
  const hasCustom = customTrimmed !== '';
  if (!hasTapback && !hasCustom) return null;

  const useBlueCloud = !isMe;
  const cloudSurfaceClass = useBlueCloud
    ? 'bg-[#007AFF] border border-white/25 text-white'
    : isDark
      ? 'bg-[#2C2C2E] border border-white/15 text-white'
      : 'bg-white border border-[#D1D1D6] text-neutral-900';
  const dotSurfaceClass = useBlueCloud
    ? 'bg-[#007AFF] border border-white/25'
    : isDark
      ? 'bg-[#2C2C2E] border border-white/15'
      : 'bg-white border border-[#D1D1D6]';

  let content: React.ReactNode = null;
  if (hasCustom) {
    const isPictograph =
      /\p{Extended_Pictographic}/u.test(customTrimmed) && customTrimmed.length <= 8;
    content = isPictograph ? (
      <img
        src={getAppleEmojiImageUrl(customTrimmed)}
        alt={customTrimmed}
        className="w-[15px] h-[15px] object-contain pointer-events-none select-none"
      />
    ) : (
      <span className="text-[10.5px] font-semibold leading-none tracking-tight max-w-[130px] truncate px-0.5">
        {customTrimmed}
      </span>
    );
  } else {
    switch (tapback) {
      case 'love':
        content = (
          <img
            src={getAppleEmojiImageUrl('🩷')}
            alt="🩷"
            className="w-[15px] h-[15px] object-contain pointer-events-none select-none"
          />
        );
        break;
      case 'like':
        content = (
          <img
            src={getAppleEmojiImageUrl('👍')}
            alt="👍"
            className="w-[14px] h-[14px] object-contain pointer-events-none select-none"
          />
        );
        break;
      case 'dislike':
        content = (
          <img
            src={getAppleEmojiImageUrl('👎')}
            alt="👎"
            className="w-[14px] h-[14px] object-contain pointer-events-none select-none"
          />
        );
        break;
      case 'haha':
        content = (
          <span
            className={`font-black text-[8.5px] leading-[0.86] tracking-tighter flex flex-col items-center select-none ${
              useBlueCloud ? 'text-white' : 'text-[#38BDF8]'
            }`}
            style={{ fontStyle: 'italic' }}
          >
            <span>HA</span>
            <span>HA</span>
          </span>
        );
        break;
      case 'exclamation':
        content = (
          <span
            className={`font-black text-[13px] leading-none tracking-[-1.2px] select-none ${
              useBlueCloud ? 'text-white' : 'text-[#FF453A]'
            }`}
            style={{ fontStyle: 'italic' }}
          >
            !!
          </span>
        );
        break;
      case 'question':
        content = (
          <span
            className={`font-black text-[13px] leading-none select-none ${
              useBlueCloud ? 'text-white' : 'text-[#A78BFA]'
            }`}
            style={{ fontStyle: 'italic' }}
          >
            ?
          </span>
        );
        break;
    }
  }

  return (
    <div
      onClick={
        onClear
          ? (e) => {
              e.stopPropagation();
              onClear();
            }
          : undefined
      }
      title={onClear ? (isId ? 'Klik untuk hapus reaksi' : 'Click to remove reaction') : undefined}
      className={`absolute -top-4 z-20 flex items-center justify-center ${
        isMe ? 'left-1.5' : 'right-1.5'
      } ${onClear ? 'cursor-pointer' : 'pointer-events-none'}`}
    >
      <div
        className={`relative ${cloudSurfaceClass} rounded-full px-2 py-1 shadow-[0_3px_10px_rgba(0,0,0,0.28)] flex items-center justify-center min-w-[30px] min-h-[27px]`}
      >
        {content}
        <div
          className={`absolute -bottom-1.5 w-[9px] h-[9px] rounded-full ${dotSurfaceClass} ${
            isMe ? 'left-2' : 'right-2'
          }`}
        />
        <div
          className={`absolute -bottom-2.5 w-[5px] h-[5px] rounded-full ${dotSurfaceClass} ${
            isMe ? 'left-4' : 'right-4'
          }`}
        />
      </div>
    </div>
  );
};

interface TailProps {
  tailCornerRadius: number;
  isMe: boolean;
  fillColor: string;
  hasGlassBorder: boolean;
}

export const IMessageBubbleTail: React.FC<TailProps> = ({
  tailCornerRadius,
  isMe,
  fillColor,
  hasGlassBorder,
}) => {
  const r = tailCornerRadius;
  const xBottom = 22 - r;
  const xOuter = Number((22 - r * 0.32).toFixed(2));
  const yOuter = Number((5.5 - r * (1 - Math.sqrt(1 - 0.68 * 0.68))).toFixed(2));
  const tipX = Number(Math.min(20.6, xOuter + 2.4).toFixed(2));

  const xBottomThem = Number((20 - xBottom).toFixed(2));
  const xOuterThem = Number((20 - xOuter).toFixed(2));
  const tipXThem = Number((20 - tipX).toFixed(2));

  const mePath = `M ${xOuter},${yOuter} C ${Number((xOuter - 0.2).toFixed(2))},${Number((yOuter + 3.4).toFixed(2))} ${Number((tipX - 1.1).toFixed(2))},8.8 ${tipX},10.5 C ${Number((tipX + 0.35).toFixed(2))},10.95 ${Number((tipX + 0.1).toFixed(2))},11.5 ${Number((tipX - 0.55).toFixed(2))},11.45 C ${Number((xBottom + 5.2).toFixed(2))},11.0 ${Number((xBottom + 2.2).toFixed(2))},8.4 ${xBottom},5.5 A ${r} ${r} 0 0 0 ${xOuter},${yOuter} Z`;
  const themPath = `M ${xOuterThem},${yOuter} C ${Number((xOuterThem + 0.2).toFixed(2))},${Number((yOuter + 3.4).toFixed(2))} ${Number((tipXThem + 1.1).toFixed(2))},8.8 ${tipXThem},10.5 C ${Number((tipXThem - 0.35).toFixed(2))},10.95 ${Number((tipXThem - 0.1).toFixed(2))},11.5 ${Number((tipXThem + 0.55).toFixed(2))},11.45 C ${Number((xBottomThem - 5.2).toFixed(2))},11.0 ${Number((xBottomThem - 2.2).toFixed(2))},8.4 ${xBottomThem},5.5 A ${r} ${r} 0 0 1 ${xOuterThem},${yOuter} Z`;
  const meBorderPath = `M ${xOuter},${yOuter} C ${Number((xOuter - 0.2).toFixed(2))},${Number((yOuter + 3.4).toFixed(2))} ${Number((tipX - 1.1).toFixed(2))},8.8 ${tipX},10.5 C ${Number((tipX + 0.35).toFixed(2))},10.95 ${Number((tipX + 0.1).toFixed(2))},11.5 ${Number((tipX - 0.55).toFixed(2))},11.45 C ${Number((xBottom + 5.2).toFixed(2))},11.0 ${Number((xBottom + 2.2).toFixed(2))},8.4 ${xBottom},5.5`;
  const themBorderPath = `M ${xOuterThem},${yOuter} C ${Number((xOuterThem + 0.2).toFixed(2))},${Number((yOuter + 3.4).toFixed(2))} ${Number((tipXThem + 1.1).toFixed(2))},8.8 ${tipXThem},10.5 C ${Number((tipXThem - 0.35).toFixed(2))},10.95 ${Number((tipXThem - 0.1).toFixed(2))},11.5 ${Number((tipXThem + 0.55).toFixed(2))},11.45 C ${Number((xBottomThem - 5.2).toFixed(2))},11.0 ${Number((xBottomThem - 2.2).toFixed(2))},8.4 ${xBottomThem},5.5`;

  return (
    <div
      className={`absolute -bottom-[6.5px] pointer-events-none z-20 ${
        isMe ? 'right-[2px]' : 'left-[2px]'
      }`}
      style={{
        width: '20px',
        height: '12px',
      }}
    >
      <svg
        viewBox="0 0 20 12"
        width="20"
        height="12"
        className="block w-full h-full pointer-events-none overflow-visible"
      >
        <path d={isMe ? mePath : themPath} fill={fillColor} />
        {hasGlassBorder && (
          <path
            d={isMe ? meBorderPath : themBorderPath}
            fill="none"
            stroke="rgba(255, 255, 255, 0.16)"
            strokeWidth="1"
            strokeLinecap="round"
          />
        )}
      </svg>
    </div>
  );
};

interface PhotoGalleryProps {
  imgs: string[];
  photoLayout?: IMessagePhotoLayout;
  msgImageSize: number;
  isMe: boolean;
  isDark: boolean;
  hasText: boolean;
}

export const IMessagePhotoGallery: React.FC<PhotoGalleryProps> = ({
  imgs,
  photoLayout,
  msgImageSize,
  isMe,
  isDark,
  hasText,
}) => {
  const layout = photoLayout || 'grid';

  return (
    <div className={hasText ? 'mb-1.5' : ''}>
      {imgs.length === 1 ? (
        <div
          className={`rounded-[18px] overflow-hidden shrink-0 ${
            isDark
              ? 'bg-[#1C1C1E] border border-white/15'
              : 'bg-[#E5E5EA] border border-black/5'
          }`}
          style={{ width: `${msgImageSize}px`, maxWidth: '100%' }}
        >
          <img
            src={imgs[0]}
            alt="Message attachment"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover block"
            style={{ maxHeight: `${Math.round(msgImageSize * 1.35)}px` }}
          />
        </div>
      ) : layout === 'stacked' ? (
        <div
          className={`flex flex-col gap-[3px] ${isMe ? 'items-end' : 'items-start'}`}
          style={{ width: `${msgImageSize}px`, maxWidth: '100%' }}
        >
          {imgs.map((imgUrl, imgIdx) => (
            <div
              key={imgIdx}
              className={`w-full rounded-[16px] overflow-hidden ${
                isDark ? 'bg-[#1C1C1E]' : 'bg-[#E5E5EA]'
              }`}
            >
              <img
                src={imgUrl}
                alt={`Photo ${imgIdx + 1}`}
                referrerPolicy="no-referrer"
                className="w-full h-auto object-cover block"
                style={{ maxHeight: `${Math.round(msgImageSize * 0.94)}px` }}
              />
            </div>
          ))}
        </div>
      ) : layout === 'overlapping' ? (
        (() => {
          const overlapContainerW = Math.round(msgImageSize * 0.85);
          const cardW = Math.round(msgImageSize * 0.62);
          const cardH = Math.round(msgImageSize * 0.74);
          const overlapTop = Math.round(msgImageSize * 0.15);
          return (
            <div
              className="flex flex-col"
              style={{ width: `${overlapContainerW}px`, maxWidth: '100%' }}
            >
              {imgs.map((imgUrl, imgIdx) => {
                const alignClass =
                  imgIdx % 2 === 0
                    ? isMe
                      ? 'self-start'
                      : 'self-end'
                    : isMe
                    ? 'self-end'
                    : 'self-start';
                return (
                  <div
                    key={imgIdx}
                    className={`relative rounded-[18px] overflow-hidden ${alignClass} ${
                      isDark ? 'bg-[#1C1C1E]' : 'bg-[#E5E5EA]'
                    }`}
                    style={{
                      width: `${cardW}px`,
                      height: `${cardH}px`,
                      marginTop: imgIdx > 0 ? `-${overlapTop}px` : undefined,
                      zIndex: imgIdx + 1,
                      boxShadow: isDark
                        ? '0 8px 22px rgba(0, 0, 0, 0.55)'
                        : '0 6px 18px rgba(0, 0, 0, 0.16)',
                    }}
                  >
                    <img
                      src={imgUrl}
                      alt={`Photo ${imgIdx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                );
              })}
            </div>
          );
        })()
      ) : (
        (() => {
          const count = imgs.length;
          const isFive = count === 5;
          const isSeven = count === 7;
          const gridClass =
            count === 2
              ? 'grid grid-cols-2'
              : count === 3
              ? 'grid grid-cols-2 grid-rows-2'
              : count === 4
              ? 'grid grid-cols-2 grid-rows-2'
              : isFive || isSeven
              ? 'grid grid-cols-6'
              : 'grid grid-cols-2';

          const containerStyle: React.CSSProperties = {
            width: `${msgImageSize}px`,
            maxWidth: '100%',
            ...(count === 2
              ? { height: `${Math.round(msgImageSize * 0.68)}px` }
              : count === 3
              ? { height: `${Math.round(msgImageSize * 0.84)}px` }
              : count === 4
              ? { height: `${Math.round(msgImageSize * 0.98)}px` }
              : {}),
          };

          return (
            <div
              className={`rounded-[20px] overflow-hidden gap-[1.5px] ${gridClass} ${
                isDark
                  ? 'bg-[#1C1C1E] border border-white/15'
                  : 'bg-neutral-200 border border-black/5'
              }`}
              style={containerStyle}
            >
              {imgs.map((imgUrl, imgIdx) => {
                let itemClass = '';
                let itemStyle: React.CSSProperties | undefined;

                if (count === 3 && imgIdx === 0) {
                  itemClass = 'row-span-2';
                } else if (isFive) {
                  if (imgIdx < 2) {
                    itemClass = 'col-span-3';
                    itemStyle = { height: `${Math.round(msgImageSize * 0.5)}px` };
                  } else {
                    itemClass = 'col-span-2';
                    itemStyle = { height: `${Math.round(msgImageSize * 0.36)}px` };
                  }
                } else if (isSeven) {
                  if (imgIdx < 4) {
                    itemClass = 'col-span-3';
                    itemStyle = { height: `${Math.round(msgImageSize * 0.44)}px` };
                  } else {
                    itemClass = 'col-span-2';
                    itemStyle = { height: `${Math.round(msgImageSize * 0.36)}px` };
                  }
                } else if (count >= 6) {
                  if (count % 2 === 1 && imgIdx === 0) {
                    itemClass = 'col-span-2';
                    itemStyle = { height: `${Math.round(msgImageSize * 0.56)}px` };
                  } else {
                    itemStyle = { height: `${Math.round(msgImageSize * 0.46)}px` };
                  }
                }

                return (
                  <div
                    key={imgIdx}
                    className={`w-full h-full relative overflow-hidden ${itemClass} ${
                      isDark ? 'bg-[#1C1C1E]' : 'bg-[#E5E5EA]'
                    }`}
                    style={itemStyle}
                  >
                    <img
                      src={imgUrl}
                      alt={`Photo ${imgIdx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                );
              })}
            </div>
          );
        })()
      )}
    </div>
  );
};
