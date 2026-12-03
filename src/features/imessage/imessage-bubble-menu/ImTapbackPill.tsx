import React from 'react';
import { X } from 'lucide-react';
import { IMessageTapback } from '../../../types';
import { getAppleEmojiImageUrl } from '../../../utils/emojiUtils';

export const EXTRA_REACTION_EMOJIS = [
  '❤️',
  '🩷',
  '😂',
  '😭',
  '😍',
  '🥹',
  '🔥',
  '✨',
  '💀',
  '🙏',
  '👀',
  '💯',
];

interface ImTapbackPillProps {
  isDark: boolean;
  isId: boolean;
  isOutgoing: boolean;
  entered: boolean;
  pillLeft: number;
  pillTop: number;
  pillWidth: number;
  pillHeight: number;
  containerHeight: number;
  pad: number;
  activeTapback?: IMessageTapback;
  activeReaction?: string;
  hasAnyReaction: boolean;
  showMoreEmojis: boolean;
  customReactionInput: string;
  subHeaderBtnHover: string;
  inputSurfaceClass: string;
  onToggleMoreEmojis: () => void;
  onCustomReactionChange: (val: string) => void;
  onToggleTapback: (tap: Exclude<IMessageTapback, 'none'>) => void;
  onToggleEmojiReaction: (emoji: string) => void;
  onClearAllReactions: () => void;
}

export const ImTapbackPill: React.FC<ImTapbackPillProps> = ({
  isDark,
  isId,
  isOutgoing,
  entered,
  pillLeft,
  pillTop,
  pillWidth,
  pillHeight,
  containerHeight,
  pad,
  activeTapback,
  activeReaction,
  hasAnyReaction,
  showMoreEmojis,
  customReactionInput,
  subHeaderBtnHover,
  inputSurfaceClass,
  onToggleMoreEmojis,
  onCustomReactionChange,
  onToggleTapback,
  onToggleEmojiReaction,
  onClearAllReactions,
}) => {
  const quickEmoji = activeReaction && activeReaction.trim() !== '' ? activeReaction : '😂';
  const hasQuickEmojiActive = Boolean(activeReaction && activeReaction.trim() !== '');

  const tapbackCircleBtn = (isActive: boolean) =>
    `w-[34px] h-[34px] sm:w-[36px] sm:h-[36px] rounded-full flex items-center justify-center transition-transform hover:scale-115 active:scale-95 cursor-pointer shrink-0 ${
      isActive ? 'bg-[#0A84FF] shadow-[0_2px_10px_rgba(10,132,255,0.45)]' : ''
    }`;

  return (
    <>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          left: `${pillLeft}px`,
          top: `${pillTop}px`,
          width: `${pillWidth}px`,
          height: `${pillHeight}px`,
          transition:
            'top 180ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms cubic-bezier(0.16, 1, 0.3, 1), opacity 160ms ease',
          transform: entered ? 'scale(1) translateY(0)' : 'scale(0.92) translateY(4px)',
          opacity: entered ? 1 : 0,
          transformOrigin: isOutgoing ? 'right center' : 'left center',
        }}
        className={`absolute z-53 rounded-full px-2 flex items-center justify-between backdrop-blur-2xl ${
          isDark
            ? 'bg-[#262628]/92 border border-white/14 shadow-[0_14px_34px_rgba(0,0,0,0.52)]'
            : 'bg-white/95 border border-black/[0.08] shadow-[0_12px_30px_rgba(0,0,0,0.15)]'
        }`}
      >
        <div className="flex items-center flex-1 justify-between pr-5">
          <button
            type="button"
            onClick={() => onToggleTapback('love')}
            className={tapbackCircleBtn(activeTapback === 'love')}
            title={isId ? 'Suka (Hati)' : 'Love'}
          >
            <img
              src={getAppleEmojiImageUrl('🩷')}
              alt="🩷"
              className="w-[22px] h-[22px] object-contain pointer-events-none"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleTapback('like')}
            className={tapbackCircleBtn(activeTapback === 'like')}
            title={isId ? 'Suka' : 'Like'}
          >
            <img
              src={getAppleEmojiImageUrl('👍')}
              alt="👍"
              className="w-[21px] h-[21px] object-contain pointer-events-none"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleTapback('dislike')}
            className={tapbackCircleBtn(activeTapback === 'dislike')}
            title={isId ? 'Tidak Suka' : 'Dislike'}
          >
            <img
              src={getAppleEmojiImageUrl('👎')}
              alt="👎"
              className="w-[21px] h-[21px] object-contain pointer-events-none"
            />
          </button>

          <button
            type="button"
            onClick={() => onToggleTapback('haha')}
            className={tapbackCircleBtn(activeTapback === 'haha')}
            title="Haha"
          >
            <span
              className={`font-black text-[10.5px] leading-[0.86] tracking-tighter flex flex-col items-center select-none ${
                activeTapback === 'haha' ? 'text-white' : 'text-[#38BDF8]'
              }`}
              style={{
                fontStyle: 'italic',
                textShadow: activeTapback === 'haha' ? 'none' : '0 1px 2px rgba(0,0,0,0.28)',
              }}
            >
              <span>HA</span>
              <span>HA</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleTapback('exclamation')}
            className={tapbackCircleBtn(activeTapback === 'exclamation')}
            title={isId ? 'Tekankan' : 'Emphasize'}
          >
            <span
              className={`font-black text-[20px] leading-none tracking-[-2px] select-none ${
                activeTapback === 'exclamation' ? 'text-white' : 'text-[#FF5A4E]'
              }`}
              style={{
                fontStyle: 'italic',
                textShadow: activeTapback === 'exclamation' ? 'none' : '0 1px 3px rgba(0,0,0,0.35)',
              }}
            >
              !!
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleTapback('question')}
            className={tapbackCircleBtn(activeTapback === 'question')}
            title={isId ? 'Pertanyaan' : 'Question'}
          >
            <span
              className={`font-black text-[20px] leading-none select-none ${
                activeTapback === 'question' ? 'text-white' : 'text-[#A78BFA]'
              }`}
              style={{
                fontStyle: 'italic',
                textShadow: activeTapback === 'question' ? 'none' : '0 1px 3px rgba(0,0,0,0.35)',
              }}
            >
              ?
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleEmojiReaction(quickEmoji)}
            className={tapbackCircleBtn(hasQuickEmojiActive)}
            title={isId ? 'Reaksi dengan emoji' : 'React with emoji'}
          >
            {/\p{Extended_Pictographic}/u.test(quickEmoji) ? (
              <img
                src={getAppleEmojiImageUrl(quickEmoji)}
                alt={quickEmoji}
                className="w-[22px] h-[22px] object-contain pointer-events-none"
              />
            ) : (
              <span className="text-[12px] font-bold text-white truncate max-w-[26px]">
                {quickEmoji}
              </span>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={onToggleMoreEmojis}
          title={isId ? 'Emoji lainnya atau catatan reaksi' : 'More emoji or note reactions'}
          className={`absolute -bottom-[17px] ${
            isOutgoing ? '-left-1' : '-right-1'
          } w-[30px] h-[30px] rounded-full flex items-center justify-center transition-transform hover:scale-110 active:scale-95 cursor-pointer shadow-lg ${
            isDark
              ? 'bg-[#2C2C2E] border border-white/15 text-white/75 hover:text-white'
              : 'bg-white border border-black/10 text-neutral-600 hover:text-black'
          }`}
        >
          <svg
            viewBox="0 0 24 24"
            className="w-[17px] h-[17px]"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 17.25 6.75 21.5 12 21.5C17.25 21.5 21.5 17.25 21.5 12C21.5 6.75 17.25 2.5 12 2.5ZM8.75 9.25C9.44 9.25 10 9.81 10 10.5C10 11.19 9.44 11.75 8.75 11.75C8.06 11.75 7.5 11.19 7.5 10.5C7.5 9.81 8.06 9.25 8.75 9.25ZM15.25 9.25C15.94 9.25 16.5 9.81 16.5 10.5C16.5 11.19 15.94 11.75 15.25 11.75C14.56 11.75 14 11.19 14 10.5C14 9.81 14.56 9.25 15.25 9.25ZM16.35 14.45C15.42 16.08 13.79 17 12 17C10.21 17 8.58 16.08 7.65 14.45C7.44 14.09 7.57 13.63 7.93 13.42C8.29 13.21 8.75 13.34 8.96 13.7C9.62 14.86 10.76 15.5 12 15.5C13.24 15.5 14.38 14.86 15.04 13.7C15.25 13.34 15.71 13.21 16.07 13.42C16.43 13.63 16.56 14.09 16.35 14.45Z" />
          </svg>
          <span
            className={`absolute -bottom-[6px] ${
              isOutgoing ? 'left-0.5' : 'right-0.5'
            } w-[6px] h-[6px] rounded-full ${
              isDark ? 'bg-[#2C2C2E] border border-white/15' : 'bg-white border border-black/10'
            }`}
          />
        </button>
      </div>

      {showMoreEmojis && (
        <div
          onClick={(e) => e.stopPropagation()}
          style={{
            left: `${pillLeft}px`,
            top: `${
              pillTop + pillHeight + 104 <= containerHeight - pad
                ? pillTop + pillHeight + 16
                : Math.max(pad, pillTop - 98)
            }px`,
            width: `${pillWidth}px`,
          }}
          className={`absolute z-55 rounded-[18px] shadow-2xl p-2.5 flex flex-col gap-2 backdrop-blur-2xl ${
            isDark
              ? 'bg-[#252528]/96 border border-white/16 text-white'
              : 'bg-white/96 border border-black/[0.09] text-[#111111]'
          }`}
        >
          <div className="grid grid-cols-6 gap-1">
            {EXTRA_REACTION_EMOJIS.map((emoji) => (
              <button
                key={emoji}
                type="button"
                onClick={() => onToggleEmojiReaction(emoji)}
                className={`h-8 rounded-full flex items-center justify-center cursor-pointer transition-transform hover:scale-115 ${
                  activeReaction === emoji
                    ? 'bg-[#0A84FF]/25 ring-1 ring-[#0A84FF]'
                    : subHeaderBtnHover
                }`}
              >
                <img
                  src={getAppleEmojiImageUrl(emoji)}
                  alt={emoji}
                  className="w-5 h-5 object-contain pointer-events-none"
                />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1.5">
            <input
              type="text"
              value={customReactionInput}
              onChange={(e) => onCustomReactionChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && customReactionInput.trim()) {
                  onToggleEmojiReaction(customReactionInput.trim());
                }
              }}
              placeholder={isId ? 'Ketik emoji / catatan singkat...' : 'Type emoji / short note...'}
              className={`flex-1 rounded-xl px-2.5 py-1 text-[11.5px] outline-none ${inputSurfaceClass}`}
            />
            <button
              type="button"
              onClick={() => {
                if (customReactionInput.trim()) {
                  onToggleEmojiReaction(customReactionInput.trim());
                }
              }}
              className="px-2.5 py-1 rounded-xl bg-[#007AFF] hover:bg-[#006AE0] text-white text-[11px] font-semibold cursor-pointer"
            >
              {isId ? 'Pakai' : 'Use'}
            </button>
            {hasAnyReaction && (
              <button
                type="button"
                onClick={onClearAllReactions}
                className="p-1.5 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-400 cursor-pointer"
                title={isId ? 'Hapus reaksi' : 'Remove reaction'}
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

