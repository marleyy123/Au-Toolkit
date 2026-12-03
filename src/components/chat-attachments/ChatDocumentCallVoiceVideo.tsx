import React from 'react';
import { Clapperboard, Mic, Phone, PhoneMissed, Play } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getCardSurfaceStyle } from './chatAttachmentHelpers';

export const ChatDocumentCard: React.FC<{
  fileName?: string;
  fileSize?: string;
  fileExtension?: string;
  caption?: string;
  bgColor?: string;
  bgStyle?: React.CSSProperties;
  textColor?: string;
  isDark?: boolean;
}> = ({ fileName, fileSize, fileExtension, caption, bgColor, bgStyle, textColor, isDark = false }) => {
  const cleanFileName = fileName?.trim() || 'Document.pdf';
  const cleanFileSize = fileSize?.trim() || '1.2 MB';
  const ext = (fileExtension?.trim() || 'PDF').toUpperCase();
  const badgeColor =
    ext === 'PDF'
      ? '#E53935'
      : ext.startsWith('DOC')
      ? '#1E88E5'
      : ext.startsWith('XLS')
      ? '#2E7D32'
      : ext.startsWith('PPT')
      ? '#EA580C'
      : '#6366F1';
  const cardStyle = getCardSurfaceStyle(
    bgColor,
    bgStyle,
    isDark ? '#1f2c34' : '#ffffff',
    textColor || (isDark ? '#ffffff' : '#111827')
  );

  return (
    <div
      style={cardStyle}
      className="w-[220px] rounded-[16px] overflow-hidden shadow-xs border border-black/10 p-1.5"
    >
      <div
        className={`rounded-[11px] px-2.5 py-2 flex items-center gap-2.5 ${
          bgStyle?.background || bgStyle?.backgroundColor
            ? 'bg-black/15'
            : isDark
            ? 'bg-white/[0.07]'
            : 'bg-black/[0.04]'
        }`}
      >
        <div
          style={{ backgroundColor: badgeColor }}
          className="w-8 h-9 rounded-md flex items-end justify-center pb-1 text-white text-[8.5px] font-extrabold tracking-tight shrink-0 shadow-2xs relative overflow-hidden"
        >
          <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-white/30 rounded-bl-sm" />
          {ext.slice(0, 4)}
        </div>
        <div className="flex flex-col min-w-0 flex-1">
          <span className="text-[12.5px] font-semibold leading-tight truncate">{cleanFileName}</span>
          <span className="text-[10.5px] opacity-65 mt-0.5 truncate">
            {cleanFileSize} · {ext}
          </span>
        </div>
      </div>
      {caption && (
        <div className="px-1.5 pt-1.5 pb-0.5 text-[12.5px] leading-snug break-words">{caption}</div>
      )}
    </div>
  );
};

export const ChatCallCard: React.FC<{
  kind: 'call' | 'video_call' | 'missed_call' | 'missed_video_call';
  label?: string;
  subtitle?: string;
  bgColor?: string;
  bgStyle?: React.CSSProperties;
  textColor?: string;
  isOutgoing?: boolean;
  isDark?: boolean;
}> = ({ kind, label, subtitle, bgColor, bgStyle, textColor, isOutgoing = false, isDark = false }) => {
  const { isId } = useLanguage();
  const isMissed = kind === 'missed_call' || kind === 'missed_video_call';
  const defaultTitle =
    kind === 'missed_video_call'
      ? (isId ? 'Panggilan video tak terjawab' : 'Missed video chat')
      : kind === 'missed_call'
      ? (isId ? 'Panggilan suara tak terjawab' : 'Missed audio call')
      : kind === 'video_call'
      ? (isId ? 'Panggilan video' : 'Video chat')
      : (isId ? 'Panggilan suara' : 'Audio call');
  const defaultSub = isMissed ? (isId ? 'Ketuk untuk panggil balik' : 'Tap to call back') : '0:42';
  const cardStyle = getCardSurfaceStyle(
    bgColor,
    bgStyle,
    isDark ? '#262629' : '#ffffff',
    textColor || (isOutgoing ? '#ffffff' : isDark ? '#ffffff' : '#111827')
  );
  const hasColoredBg = Boolean(isOutgoing || bgStyle?.background || bgStyle?.backgroundColor);

  const renderCallIcon = () => {
    if (kind === 'missed_video_call') {
      return (
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
          <rect x="2" y="6" width="13.5" height="12" rx="2.4" fill="currentColor" />
          <path
            d="M16 10L21.2 6.6C21.85 6.18 22.7 6.65 22.7 7.45V16.55C22.7 17.35 21.85 17.82 21.2 17.4L16 14V10Z"
            fill="currentColor"
          />
          <path
            d="M3.5 3.5L20.5 20.5"
            stroke={hasColoredBg ? '#FFFFFF' : '#E11D48'}
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      );
    }
    if (kind === 'missed_call') {
      return <PhoneMissed className="w-4 h-4" />;
    }
    if (kind === 'video_call') {
      return (
        <svg viewBox="0 0 24 24" className="w-4.5 h-4.5" fill="none">
          <rect x="2" y="6" width="13.5" height="12" rx="2.4" fill="currentColor" />
          <path
            d="M16 10L21.2 6.6C21.85 6.18 22.7 6.65 22.7 7.45V16.55C22.7 17.35 21.85 17.82 21.2 17.4L16 14V10Z"
            fill="currentColor"
          />
        </svg>
      );
    }
    return <Phone className="w-4 h-4 fill-current" />;
  };

  return (
    <div
      style={cardStyle}
      className="px-3 py-2 rounded-[18px] flex items-center gap-2.5 shadow-2xs border border-black/8 min-w-[168px]"
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
          hasColoredBg
            ? isMissed
              ? 'bg-rose-500/35 text-white'
              : 'bg-white/20 text-white'
            : isMissed
            ? 'bg-rose-500/15 text-rose-500'
            : isDark
            ? 'bg-white/10 text-purple-400'
            : 'bg-purple-500/12 text-purple-600'
        }`}
      >
        {renderCallIcon()}
      </div>
      <div className="flex flex-col min-w-0">
        <span className="text-[12.5px] font-semibold leading-tight truncate">
          {label?.trim() || defaultTitle}
        </span>
        <span className="text-[10.5px] opacity-70 leading-tight mt-0.5 truncate">
          {subtitle?.trim() || defaultSub}
        </span>
      </div>
    </div>
  );
};

export const ChatSimpleVoiceCard: React.FC<{
  duration?: string;
  bgColor?: string;
  bgStyle?: React.CSSProperties;
  textColor?: string;
  isOutgoing?: boolean;
  isDark?: boolean;
}> = ({ duration = '0:12', bgColor, bgStyle, textColor, isOutgoing = false, isDark = false }) => {
  const bars = [35, 65, 90, 50, 75, 100, 60, 40, 85, 95, 55, 70, 45, 80, 60, 35];
  const barColor = textColor || (isOutgoing ? '#ffffff' : isDark ? '#ffffff' : '#111827');
  const cardStyle = getCardSurfaceStyle(
    bgColor,
    bgStyle,
    isOutgoing ? '#a855f7' : isDark ? '#262629' : '#E9E9EB',
    barColor
  );

  return (
    <div
      style={cardStyle}
      className="px-3 py-2 rounded-[18px] flex items-center gap-2.5 min-w-[185px] shadow-2xs"
    >
      <div className="w-7 h-7 rounded-full bg-black/15 flex items-center justify-center shrink-0">
        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
      </div>
      <div className="flex items-center gap-[2px] h-5 flex-1">
        {bars.map((h, i) => (
          <span
            key={i}
            style={{ height: `${h}%`, backgroundColor: barColor }}
            className="w-[2.5px] rounded-full opacity-80"
          />
        ))}
      </div>
      <span className="text-[10.5px] font-medium opacity-85 shrink-0 flex items-center gap-1">
        <Mic className="w-2.5 h-2.5 opacity-70" />
        {duration?.trim() || '0:12'}
      </span>
    </div>
  );
};

export const ChatGifVideoCard: React.FC<{
  imageUrl?: string;
  caption?: string;
  bgColor?: string;
  bgStyle?: React.CSSProperties;
  textColor?: string;
  isDark?: boolean;
}> = ({ imageUrl, caption, bgColor, bgStyle, textColor, isDark = false }) => {
  const cardStyle = getCardSurfaceStyle(
    bgColor,
    bgStyle,
    isDark ? '#1f2c34' : '#ffffff',
    textColor || (isDark ? '#ffffff' : '#111827')
  );
  return (
    <div
      style={cardStyle}
      className="w-[200px] rounded-[16px] overflow-hidden shadow-xs border border-black/10"
    >
      <div className="relative w-full h-[126px] bg-neutral-900 flex items-center justify-center overflow-hidden">
        {imageUrl ? (
          <img src={imageUrl} alt="Video / GIF" className="w-full h-full object-cover" />
        ) : (
          <div className="flex flex-col items-center gap-1 text-white/70">
            <Clapperboard className="w-7 h-7 opacity-70" />
            <span className="text-[10.5px] font-medium">GIF / Video</span>
          </div>
        )}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center pointer-events-none">
          <div className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-xs flex items-center justify-center text-white border border-white/25">
            <Play className="w-4 h-4 fill-current ml-0.5" />
          </div>
        </div>
        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/60 text-white text-[9px] font-bold tracking-wide">
          GIF
        </span>
      </div>
      {caption && (
        <div className="px-3 py-1.5 text-[12.5px] leading-snug break-words">{caption}</div>
      )}
    </div>
  );
};

