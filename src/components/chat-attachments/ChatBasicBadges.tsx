import React from 'react';
import { X } from 'lucide-react';
import { getAppleEmojiImageUrl } from '../../utils/emojiUtils';
import { useLanguage } from '../../context/LanguageContext';

export const ChatReactionBadge: React.FC<{
  emoji?: string;
  isOutgoing: boolean;
  isDark?: boolean;
  onClick?: (e: React.MouseEvent) => void;
  title?: string;
}> = ({ emoji, isOutgoing, isDark = false, onClick, title }) => {
  if (!emoji || emoji.trim() === '') return null;
  return (
    <div
      onClick={onClick}
      title={title}
      className={`relative -mt-2 z-20 inline-flex items-center justify-center rounded-full px-1.5 py-0.5 min-w-[24px] h-[22px] border shadow-xs select-none ${
        onClick ? 'cursor-pointer hover:scale-110 active:scale-95 transition-transform' : ''
      } ${
        isOutgoing ? 'self-end mr-1.5' : 'self-start ml-1.5'
      } ${
        isDark
          ? 'bg-[#262629] border-white/15 text-white'
          : 'bg-white border-black/10 text-slate-900'
      }`}
    >
      <img
        src={getAppleEmojiImageUrl(emoji.trim())}
        alt={emoji}
        className="w-3.5 h-3.5 object-contain pointer-events-none"
      />
    </div>
  );
};

export const ChatReplyDraftBanner: React.FC<{
  replyToSender: string;
  replyToText: string;
  onCancel: () => void;
  isDark?: boolean;
}> = ({ replyToSender, replyToText, onCancel, isDark = false }) => {
  const { isId } = useLanguage();
  return (
    <div
      data-html2canvas-ignore="true"
      data-export-ignore="true"
      onClick={(e) => e.stopPropagation()}
      className={`px-3 py-1.5 flex items-center justify-between gap-2 border-t text-[11.5px] print:hidden ${
        isDark
          ? 'bg-[#1c1c1e]/95 border-white/10 text-white'
          : 'bg-slate-100/95 border-slate-200 text-slate-800'
      }`}
    >
      <div className="flex items-center gap-2 min-w-0 flex-1 border-l-2 border-purple-500 pl-2">
        <div className="flex flex-col min-w-0">
          <span className="font-semibold text-[10.5px] text-purple-500 truncate">
            {isId ? `Membalas ${replyToSender}` : `Replying to ${replyToSender}`}
          </span>
          <span className="text-[11px] opacity-75 truncate">{replyToText}</span>
        </div>
      </div>
      <button
        type="button"
        onClick={onCancel}
        className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 cursor-pointer ${
          isDark ? 'hover:bg-white/10 text-white/70' : 'hover:bg-slate-200 text-slate-500'
        }`}
        title={isId ? 'Batal balas' : 'Cancel reply'}
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
};

export const ChatTypingBubble: React.FC<{
  bgColor?: string;
  dotColor?: string;
  isDark?: boolean;
}> = ({ bgColor, dotColor, isDark = false }) => {
  const bg = bgColor || (isDark ? '#262629' : '#E9E9EB');
  const dot = dotColor || (isDark ? 'rgba(255,255,255,0.62)' : 'rgba(60,60,67,0.52)');
  return (
    <div
      style={{ backgroundColor: bg }}
      className="px-2.5 py-[5.5px] rounded-[14px] inline-flex items-center gap-[3px] shadow-2xs"
    >
      <span
        style={{ backgroundColor: dot }}
        className="w-[4.5px] h-[4.5px] rounded-full animate-bounce [animation-delay:-0.3s]"
      />
      <span
        style={{ backgroundColor: dot }}
        className="w-[4.5px] h-[4.5px] rounded-full animate-bounce [animation-delay:-0.15s]"
      />
      <span
        style={{ backgroundColor: dot }}
        className="w-[4.5px] h-[4.5px] rounded-full animate-bounce"
      />
    </div>
  );
};

