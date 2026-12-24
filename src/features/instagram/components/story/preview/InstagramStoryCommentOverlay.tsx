import React from 'react';
import { renderFormattedTextWithAppleEmojis } from '../../../../../utils/emojiUtils';

interface Props {
  commentOverlayAvatars?: string[];
  commentOverlayBubbleColor?: string;
  commentOverlayText?: string;
}

const renderClusterAvatar = (url?: string) => {
  if (url && url.trim() !== '') {
    return <img src={url} alt="Avatar" className="w-full h-full object-cover" />;
  }
  return (
    <div className="w-full h-full bg-neutral-600 flex items-center justify-center text-neutral-300">
      <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24">
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
      </svg>
    </div>
  );
};

export const InstagramStoryCommentOverlay: React.FC<Props> = ({
  commentOverlayAvatars = [],
  commentOverlayBubbleColor = 'dark',
  commentOverlayText = '',
}) => {
  const avatars = commentOverlayAvatars || [];
  const count = Math.max(1, Math.min(3, avatars.length || 1));
  const isWhiteBubble = commentOverlayBubbleColor === 'light';
  const bubbleBg = isWhiteBubble ? 'bg-white' : 'bg-[#262626]';
  const bubbleTextColor = isWhiteBubble ? 'text-black' : 'text-white';
  const bubbleTailColor = isWhiteBubble ? 'text-white' : 'text-[#262626]';

  return (
    <div id="story-comment-overlay" className="relative z-20 w-full px-3 pb-2 pt-1">
      <div className="flex items-end gap-1.5 min-w-0">
        {count === 1 && (
          <div className="relative w-7 h-7 shrink-0 select-none">
            <div className="w-7 h-7 rounded-full border border-black/80 overflow-hidden shadow-xs bg-neutral-600">
              {renderClusterAvatar(avatars[0])}
            </div>
          </div>
        )}

        {count === 2 && (
          <div className="relative w-8.5 h-8 shrink-0 select-none">
            <div className="absolute top-0 left-0 w-5 h-5 rounded-full border border-black/80 overflow-hidden shadow-xs bg-neutral-600 z-10">
              {renderClusterAvatar(avatars[0])}
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full border border-black/80 overflow-hidden shadow-xs bg-neutral-500 z-20">
              {renderClusterAvatar(avatars[1])}
            </div>
          </div>
        )}

        {count === 3 && (
          <div className="relative w-10 h-9 shrink-0 select-none">
            <div className="absolute top-1 left-0 w-5 h-5 rounded-full border border-black/80 overflow-hidden shadow-xs bg-neutral-600 z-10">
              {renderClusterAvatar(avatars[0])}
            </div>
            <div className="absolute top-0 left-2.5 w-5 h-5 rounded-full border border-black/80 overflow-hidden shadow-xs bg-neutral-500 z-20">
              {renderClusterAvatar(avatars[1])}
            </div>
            <div className="absolute bottom-0 right-0 w-6 h-6 rounded-full border border-black/80 overflow-hidden shadow-xs bg-neutral-400 z-30">
              {renderClusterAvatar(avatars[2])}
            </div>
          </div>
        )}

        <div className={`relative inline-flex items-center min-w-0 max-w-[calc(100%-2.5rem)] ${bubbleBg} ${bubbleTextColor} px-3.5 py-1.5 sm:py-2 rounded-[20px] shadow-lg`}>
          <svg
            className={`absolute -left-2.5 bottom-0.5 w-3.5 h-3.5 ${bubbleTailColor} fill-current pointer-events-none`}
            viewBox="0 0 14 14"
          >
            <path d="M14 0 C14 7 8 12 0 14 C7 13 12 10 14 4 Z" />
          </svg>
          <span className={`text-xs sm:text-[13px] font-normal ${bubbleTextColor} truncate tracking-tight leading-snug`}>
            {renderFormattedTextWithAppleEmojis(commentOverlayText || 'Your text goes here...')}
          </span>
        </div>
      </div>
    </div>
  );
};
