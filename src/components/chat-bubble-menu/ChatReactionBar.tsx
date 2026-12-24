import React from 'react';
import { Plus } from 'lucide-react';
import { getAppleEmojiImageUrl } from '../../utils/emojiUtils';

export const DEFAULT_REACTIONS = ['👍', '❤️', '😂', '😮', '😢', '🙏', '🔥'];
export const EXTRA_REACTIONS = ['😭', '🥰', '🥺', '💀', '👀', '✨', '💯', '🤝'];

interface ChatReactionBarProps {
  pillLeft: number;
  stackTop: number;
  pillWidth: number;
  pillHeight: number;
  activeReaction?: string;
  showMoreEmojis: boolean;
  customEmojiInput: string;
  isId: boolean;
  onToggleMoreEmojis: () => void;
  onCustomEmojiChange: (val: string) => void;
  onPickEmoji: (emoji: string) => void;
}

export const ChatReactionBar: React.FC<ChatReactionBarProps> = ({
  pillLeft,
  stackTop,
  pillWidth,
  pillHeight,
  activeReaction,
  showMoreEmojis,
  customEmojiInput,
  isId,
  onToggleMoreEmojis,
  onCustomEmojiChange,
  onPickEmoji,
}) => (
  <>
    <div
      onClick={(e) => e.stopPropagation()}
      style={{
        left: `${pillLeft}px`,
        top: `${stackTop}px`,
        width: `${pillWidth}px`,
      }}
      className="absolute z-52 rounded-full bg-[#242426]/95 border border-white/15 shadow-2xl px-2 py-1 flex items-center justify-between gap-0.5 backdrop-blur-xl"
    >
      <div className="flex items-center gap-0.5 flex-1 justify-around">
        {DEFAULT_REACTIONS.map((emoji) => {
          const isActive = activeReaction === emoji;
          return (
            <button
              key={emoji}
              type="button"
              onClick={() => onPickEmoji(emoji)}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-transform hover:scale-120 active:scale-95 cursor-pointer ${
                isActive ? 'bg-white/22 ring-1 ring-white/50 scale-110' : 'hover:bg-white/10'
              }`}
              title={`${isId ? 'Reaksi' : 'React'} ${emoji}`}
            >
              <img
                src={getAppleEmojiImageUrl(emoji)}
                alt={emoji}
                className="w-5 h-5 object-contain pointer-events-none select-none"
              />
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onToggleMoreEmojis}
        className="w-7 h-7 rounded-full bg-white/14 hover:bg-white/25 text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
        title={isId ? 'Emoji lainnya' : 'More emojis'}
      >
        <Plus className="w-4 h-4 stroke-[2.3]" />
      </button>
    </div>

    {showMoreEmojis && (
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          left: `${pillLeft}px`,
          top: `${stackTop + pillHeight + 4}px`,
          width: `${pillWidth}px`,
        }}
        className="absolute z-54 rounded-2xl bg-[#242426]/98 border border-white/15 shadow-2xl p-2 flex flex-col gap-1.5 backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-1">
          {EXTRA_REACTIONS.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => onPickEmoji(emoji)}
              className={`w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/15 cursor-pointer transition-transform hover:scale-115 ${
                activeReaction === emoji ? 'bg-white/25 ring-1 ring-white/40' : ''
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
            value={customEmojiInput}
            onChange={(e) => onCustomEmojiChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && customEmojiInput.trim()) {
                onPickEmoji(customEmojiInput.trim());
              }
            }}
            placeholder={isId ? 'Ketik emoji...' : 'Type emoji...'}
            className="flex-1 bg-white/10 border border-white/15 rounded-lg px-2 py-1 text-[11px] text-white placeholder:text-white/45 outline-none"
          />
          <button
            type="button"
            onClick={() => {
              if (customEmojiInput.trim()) {
                onPickEmoji(customEmojiInput.trim());
              }
            }}
            className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-[11px] font-semibold cursor-pointer"
          >
            {isId ? 'Tambah' : 'Add'}
          </button>
          {activeReaction && (
            <button
              type="button"
              onClick={() => onPickEmoji(activeReaction)}
              className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 text-[10px] font-medium cursor-pointer"
            >
              {isId ? 'Hapus' : 'Clear'}
            </button>
          )}
        </div>
      </div>
    )}
  </>
);
