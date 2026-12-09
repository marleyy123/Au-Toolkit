import React from 'react';
import { DEFAULT_AVATAR } from '../../../../../data/defaultTemplates';
import { renderFormattedTextWithAppleEmojis } from '../../../../../utils/emojiUtils';
import { isDarkColor } from '../helpers/instagramStoryHelpers';

interface Props {
  showQuestionBox?: boolean;
  questionBoxMode?: string;
  showQuestionBoxAvatar?: boolean;
  questionBoxAvatar?: string;
  avatar?: string;
  questionBoxPrompt?: string;
  questionBoxResponseText?: string;
  questionBoxPlaceholder?: string;
  questionBoxBgColor?: string;
  questionBoxTheme?: string;
  questionBoxX?: number;
  questionBoxY?: number;
  questionBoxScale?: number;
  questionBoxAnswerBgColor?: string;
  questionBoxAnswerUser?: string;
  questionBoxAnswerText?: string;
  onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: React.PointerEvent<HTMLDivElement>) => void;
}

export const InstagramStoryQuestionBox: React.FC<Props> = ({
  showQuestionBox,
  questionBoxMode = 'ask',
  showQuestionBoxAvatar = true,
  questionBoxAvatar = '',
  avatar = '',
  questionBoxPrompt = '',
  questionBoxResponseText = '',
  questionBoxPlaceholder = 'Type something...',
  questionBoxBgColor = '#FFFFFF',
  questionBoxTheme = 'white',
  questionBoxX = 50,
  questionBoxY = 50,
  questionBoxScale = 100,
  questionBoxAnswerBgColor = '#FFFFFF',
  questionBoxAnswerUser = '',
  questionBoxAnswerText = '',
  onPointerDown,
  onPointerMove,
  onPointerUp,
}) => {
  if (!showQuestionBox) return null;
  const isAnswerMode = questionBoxMode === 'answer';
  const topBgColor = questionBoxBgColor || (
    questionBoxTheme === 'dark' ? '#1C1C1E' :
    questionBoxTheme === 'blue' ? '#0095F6' :
    questionBoxTheme === 'purple' ? '#8B5CF6' :
    questionBoxTheme === 'pink' ? '#EC4899' : '#FFFFFF'
  );
  const isTopDark = isDarkColor(topBgColor);
  const bottomBgColor = questionBoxAnswerBgColor || '#FFFFFF';
  const isBottomDark = isDarkColor(bottomBgColor);
  const promptText =
    questionBoxPrompt && questionBoxPrompt.trim() !== ''
      ? questionBoxPrompt
      : isAnswerMode
        ? 'Drop your thoughts here'
        : 'Ask me a question';
  const hasResponseDraft = Boolean(questionBoxResponseText && questionBoxResponseText.trim() !== '');
  const placeholderText =
    questionBoxPlaceholder && questionBoxPlaceholder.trim() !== '' ? questionBoxPlaceholder : 'Type something...';
  const currentX = questionBoxX ?? 50;
  const currentY = questionBoxY ?? 50;
  const currentScale = Math.max(0.4, Math.min(1.6, Number(questionBoxScale ?? 100) / 100));
  const stickerAvatarUrl =
    questionBoxAvatar && questionBoxAvatar.trim() !== ''
      ? questionBoxAvatar
      : avatar && avatar.trim() !== ''
        ? avatar
        : DEFAULT_AVATAR;

  return (
    <div
      id="ig-question-box-sticker"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      className="absolute z-35 w-[86%] max-w-[335px] select-none cursor-grab active:cursor-grabbing group transition-[transform] duration-75 active:scale-[1.015] touch-none"
      style={{
        left: `${currentX}%`,
        top: `${currentY}%`,
        transform: `translate(-50%, -50%) scale(${currentScale})`,
        transformOrigin: 'center center',
      }}
      title="Geser langsung untuk memindahkan stiker"
    >
      <div className="relative w-full">
        {showQuestionBoxAvatar !== false && (
          <div className="absolute -top-[22px] left-1/2 -translate-x-1/2 z-30 pointer-events-none">
            <img
              src={stickerAvatarUrl}
              alt="Avatar"
              className="w-11 h-11 rounded-full object-cover shadow-sm bg-neutral-800"
            />
          </div>
        )}

        {isAnswerMode ? (
          <div className="w-full rounded-[24px] overflow-hidden shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col">
            <div className="px-4 pt-7 pb-3 text-center" style={{ backgroundColor: topBgColor }}>
              <p className={`text-[13.5px] font-bold tracking-tight leading-snug ${isTopDark ? 'text-white' : 'text-black'}`}>
                {renderFormattedTextWithAppleEmojis(promptText)}
              </p>
            </div>
            <div
              className="px-4.5 py-4 text-center min-h-[64px] flex flex-col justify-center border-t border-black/5"
              style={{ backgroundColor: bottomBgColor }}
            >
              {questionBoxAnswerUser && questionBoxAnswerUser.trim() !== '' && (
                <span className={`text-[10.5px] font-semibold mb-1 opacity-80 ${isBottomDark ? 'text-white' : 'text-neutral-700'}`}>
                  {questionBoxAnswerUser.startsWith('@') ? questionBoxAnswerUser : `@${questionBoxAnswerUser}`}
                </span>
              )}
              <p className={`text-[14px] font-semibold tracking-tight leading-snug ${questionBoxAnswerText && questionBoxAnswerText.trim() !== '' ? '' : 'opacity-75'} ${isBottomDark ? 'text-white' : 'text-black'}`}>
                {renderFormattedTextWithAppleEmojis(
                  questionBoxAnswerText && questionBoxAnswerText.trim() !== ''
                    ? questionBoxAnswerText
                    : 'Can you share your skincare routine?'
                )}
              </p>
            </div>
          </div>
        ) : (
          <div
            className="w-full rounded-[24px] px-4.5 pt-7 pb-4.5 text-center shadow-[0_12px_32px_rgba(0,0,0,0.35)] flex flex-col items-center justify-center transition-colors"
            style={{ backgroundColor: topBgColor }}
          >
            <p className={`text-[14.5px] font-bold tracking-tight leading-snug max-w-[92%] break-words ${isTopDark ? 'text-white' : 'text-black'}`}>
              {renderFormattedTextWithAppleEmojis(promptText)}
            </p>

            <div className={`mt-3 w-full rounded-[14px] px-3.5 py-2.5 text-[12px] flex items-center justify-start text-left pointer-events-none transition-colors ${
              isTopDark
                ? 'bg-white/15 text-white/90 border border-white/10'
                : 'bg-black/5 text-neutral-800 border border-black/5'
            }`}>
              {hasResponseDraft ? (
                <span className="font-medium truncate">
                  {renderFormattedTextWithAppleEmojis(questionBoxResponseText!)}
                </span>
              ) : (
                <span className={isTopDark ? 'text-white/45' : 'text-black/40'}>
                  {placeholderText}
                </span>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
