import React from 'react';
import { Star, ChevronDown, Repeat } from 'lucide-react';
import { InstagramStoryData } from '../../../../types';
import {
  InstagramVerifiedBadge,
  InstagramHeartIcon,
  InstagramCommentIcon,
  InstagramSendIcon,
} from '../shared/InstagramIcons';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { renderEmojiReaction, renderFormattedTextWithAppleEmojis } from '../../../../utils/emojiUtils';
import { useInstagramStoryPreview } from './hooks/useInstagramStoryPreview';
import { InstagramStoryRepostCard } from './preview/InstagramStoryRepostCard';
import { InstagramStoryQuestionBox } from './preview/InstagramStoryQuestionBox';
import { InstagramStoryMusicPlayer } from './preview/InstagramStoryMusicPlayer';
import { InstagramStoryKeyboard } from './preview/InstagramStoryKeyboard';
import { InstagramStoryCommentOverlay } from './preview/InstagramStoryCommentOverlay';

interface Props {
  data: InstagramStoryData;
  onChange?: (updated: InstagramStoryData) => void;
  previewRef?: React.RefObject<HTMLDivElement | null>;
}

export const InstagramStoryPreview: React.FC<Props> = ({ data, onChange, previewRef }) => {
  const {
    isShift,
    setIsShift,
    is123,
    setIs123,
    setContainerRef,
    handleKeyPress,
    handleBackspace,
    handleSpace,
    handleStickerPointerDown,
    handleMusicPointerDown,
    handleStickerPointerMove,
    handleStickerPointerUp,
  } = useInstagramStoryPreview({ data, onChange, previewRef });

  const {
    username,
    avatar,
    timeAgo,
    verified,
    mediaImage,
    showReplyBar,
    storyCount = 4,
    activeStoryIndex = 1,
    activeStoryProgress = 50,
    isCloseFriends = false,
    musicTitle = '',
    musicArtist = '',
    musicCover = '',
    musicStyle = 'pill',
    musicLyrics = '',
    showMusicSticker,
    musicCardBg = 'rgba(0,0,0,0.62)',
    musicPosX = 50,
    musicPosY = 72,
    musicScale = 100,
    showCommentOverlay = false,
    commentOverlayText = '',
    commentOverlayAvatars = [],
    commentOverlayBubbleColor = 'dark',
    theme = 'dark',
    isStoryReplyMode = false,
    replyMessageText = 'Send message...',
    showQuickReactions = true,
    showKeyboard = true,
    keyboardTheme,
    emojis = ['😂', '😮', '😍', '😢', '👏', '🔥'],
    isRepost = false,
    repostUsername = '',
    repostTimeAgo = '',
    repostAvatar = '',
    repostVerified = 'none',
    repostMedia = '',
    repostBgColor = '#000000',
    repostSizePercent = 78,
    repostCornerRadius = 24,
    showQuestionBox = false,
    questionBoxMode = 'ask',
    showQuestionBoxAvatar = true,
    questionBoxAvatar = '',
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
  } = (data || {}) as any;

  const totalStories = storyCount <= 0 ? 0 : Math.min(20, storyCount);
  const activePos = activeStoryIndex <= 0 || totalStories === 0 ? 0 : Math.min(totalStories, activeStoryIndex);
  const progressBars = Array.from({ length: totalStories });
  const isLight = theme === 'light';

  const sfFontStyle: React.CSSProperties = {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "San Francisco", sans-serif',
  };

  const hasMusicInfo = Boolean(
    (musicTitle && musicTitle.trim()) ||
    (musicArtist && musicArtist.trim()) ||
    (musicCover && musicCover.trim()) ||
    (musicLyrics && musicLyrics.trim())
  );
  const shouldShowMusicPlayer = showMusicSticker === undefined ? hasMusicInfo : Boolean(showMusicSticker);

  const repostCardNode = (
    <InstagramStoryRepostCard
      isRepost={isRepost}
      repostSizePercent={repostSizePercent}
      repostUsername={repostUsername}
      repostTimeAgo={repostTimeAgo}
      repostAvatar={repostAvatar}
      repostVerified={repostVerified}
      repostMedia={repostMedia}
      mediaImage={mediaImage}
      repostCornerRadius={repostCornerRadius}
    />
  );

  const questionBoxNode = (
    <InstagramStoryQuestionBox
      showQuestionBox={showQuestionBox}
      questionBoxMode={questionBoxMode}
      showQuestionBoxAvatar={showQuestionBoxAvatar}
      questionBoxAvatar={questionBoxAvatar}
      avatar={avatar}
      questionBoxPrompt={questionBoxPrompt}
      questionBoxResponseText={questionBoxResponseText}
      questionBoxPlaceholder={questionBoxPlaceholder}
      questionBoxBgColor={questionBoxBgColor}
      questionBoxTheme={questionBoxTheme}
      questionBoxX={questionBoxX}
      questionBoxY={questionBoxY}
      questionBoxScale={questionBoxScale}
      questionBoxAnswerBgColor={questionBoxAnswerBgColor}
      questionBoxAnswerUser={questionBoxAnswerUser}
      questionBoxAnswerText={questionBoxAnswerText}
      onPointerDown={handleStickerPointerDown}
      onPointerMove={handleStickerPointerMove}
      onPointerUp={handleStickerPointerUp}
    />
  );

  const musicPlayerNode = (
    <InstagramStoryMusicPlayer
      shouldShowMusicPlayer={shouldShowMusicPlayer}
      musicTitle={musicTitle}
      musicArtist={musicArtist}
      musicCover={musicCover}
      musicStyle={musicStyle}
      musicLyrics={musicLyrics}
      musicCardBg={musicCardBg}
      musicPosX={musicPosX}
      musicPosY={musicPosY}
      musicScale={musicScale}
      canDrag={Boolean(onChange)}
      onPointerDown={handleMusicPointerDown}
      onPointerMove={handleStickerPointerMove}
      onPointerUp={handleStickerPointerUp}
    />
  );

  const effectiveKeyboardTheme = keyboardTheme || theme || 'dark';
  const isDarkKb = effectiveKeyboardTheme === 'dark';

  if (isStoryReplyMode) {
    return (
      <div
        ref={setContainerRef}
        id="preview-target"
        style={{
          ...sfFontStyle,
          borderRadius: 'var(--preview-corner-radius, 0px)',
        }}
        className="w-[380px] min-w-[380px] max-w-[380px] aspect-[9/16] mx-auto bg-black text-white overflow-hidden shadow-2xl border-0 relative select-none flex flex-col justify-between font-sans shrink-0"
      >
        <div
          className="relative w-full flex-1 overflow-hidden flex flex-col justify-between p-3.5 pt-3"
          style={{ backgroundColor: isRepost ? (repostBgColor || '#000000') : '#111111' }}
        >
          {isRepost ? (
            <div className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden">
              {repostCardNode}
            </div>
          ) : mediaImage ? (
            <>
              <img
                src={mediaImage}
                alt="Story Background"
                className="absolute inset-0 w-full h-full object-cover z-0"
                style={{
                  imageRendering: '-webkit-optimize-contrast',
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'translate3d(0, 0, 0)',
                }}
              />
              <div className="absolute inset-0 z-10 pointer-events-none bg-black/40" />
            </>
          ) : null}

          {questionBoxNode}
          {musicPlayerNode}

          <div className="relative z-20">
            {progressBars.length > 0 && (
              <div className="w-full h-[2px] mb-3 flex gap-1">
                {progressBars.map((_, idx) => {
                  const position = idx + 1;
                  const isCompleted = activePos > 0 && position < activePos;
                  const isActive = activePos > 0 && position === activePos;
                  const fillPercent = isActive ? Math.max(0, Math.min(100, activeStoryProgress)) : isCompleted ? 100 : 0;
                  return (
                    <div key={idx} className="h-full bg-white/30 flex-1 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white rounded-full transition-all duration-150"
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5 flex-1 min-w-0 mr-2">
                <div className="w-8 h-8 rounded-full bg-neutral-700/60 border border-white/20 overflow-hidden flex items-center justify-center shrink-0">
                  {avatar && avatar.trim() !== '' ? (
                    <img src={avatar} alt={username || 'username'} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full bg-neutral-700/60" />
                  )}
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <div className="flex items-center space-x-1.5 leading-normal min-w-0">
                    <span className="text-xs font-semibold text-white tracking-wide truncate">{renderFormattedTextWithAppleEmojis(username || 'username')}</span>
                    {verified === 'ig-blue' && <InstagramVerifiedBadge className="w-3.5 h-3.5 shrink-0" />}
                    {timeAgo && timeAgo.trim() !== '' && (
                      <span className="text-xs font-normal text-white/70 shrink-0">{timeAgo}</span>
                    )}
                  </div>

                  {isRepost && (
                    <div className="flex items-center gap-1.5 text-[11px] mt-0.5 text-white max-w-[240px] leading-normal drop-shadow-sm">
                      <Repeat className="w-3 h-3 text-white/90 shrink-0" />
                      <img
                        src={(repostAvatar && repostAvatar.trim() !== '') ? repostAvatar : DEFAULT_AVATAR}
                        alt={repostUsername || 'username'}
                        className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                      />
                      <span className="font-semibold text-white truncate">
                        {repostUsername || 'username'}
                      </span>
                      {repostVerified === 'ig-blue' && <InstagramVerifiedBadge className="w-2.5 h-2.5 shrink-0" />}
                    </div>
                  )}

                  {(musicArtist || musicTitle) && (
                    <div className="flex items-center gap-1 text-[10.5px] mt-0.5 text-white max-w-[210px] leading-tight">
                      <svg className="w-2 h-2.5 fill-white shrink-0" viewBox="0 0 10 12">
                        <rect x="0" y="0.5" width="2.2" height="11" rx="1" />
                        <rect x="3.9" y="3.5" width="2.2" height="5" rx="1" />
                        <rect x="7.8" y="0.5" width="2.2" height="11" rx="1" />
                      </svg>
                      <span className="truncate text-white inline-flex items-center leading-tight">
                        {musicTitle && <span className="font-bold text-white tracking-tight">{renderFormattedTextWithAppleEmojis(musicTitle)}</span>}
                        {musicArtist && musicTitle && <span className="mx-1 font-normal text-white/90">•</span>}
                        {musicArtist && <span className="font-normal text-white/90 tracking-tight">{renderFormattedTextWithAppleEmojis(musicArtist)}</span>}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <button className="text-white opacity-80 hover:opacity-100 transition-opacity shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {showQuickReactions !== false && (
            <div className="my-auto w-full px-6 flex flex-col gap-5 items-center z-20">
              <div className="flex justify-between items-center w-full max-w-[240px]">
                {['😂', '😮', '😍'].map((fallback, index) => (
                  <span key={index} className="w-11 h-11 text-[36px] leading-none flex items-center justify-center hover:scale-110 transition-transform cursor-pointer drop-shadow-md">
                    {renderEmojiReaction(emojis[index], fallback)}
                  </span>
                ))}
              </div>
              <div className="flex justify-between items-center w-full max-w-[240px]">
                {['😢', '👏', '🔥'].map((fallback, index) => (
                  <span key={index} className="w-11 h-11 text-[36px] leading-none flex items-center justify-center hover:scale-110 transition-transform cursor-pointer drop-shadow-md">
                    {renderEmojiReaction(emojis[index + 3], fallback)}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="relative z-20 w-full mb-1">
            <div className="w-full rounded-full border border-white/30 bg-black/40 px-4 py-2.5 flex items-center justify-between backdrop-blur-xs">
              <div className="flex items-center gap-0.5 text-sm text-white font-normal">
                <span>{renderFormattedTextWithAppleEmojis(replyMessageText || 'Your text goes here...')}</span>
                <span className="w-[1.5px] h-4 bg-white animate-pulse ml-0.5 inline-block" />
              </div>
            </div>
          </div>
        </div>

        {showKeyboard !== false && (
          <InstagramStoryKeyboard
            isDarkKb={isDarkKb}
            isShift={isShift}
            setIsShift={setIsShift}
            is123={is123}
            setIs123={setIs123}
            onKeyPress={handleKeyPress}
            onBackspace={handleBackspace}
            onSpace={handleSpace}
          />
        )}
      </div>
    );
  }

  const wrapperBgHex = isLight ? '#ffffff' : '#000000';
  const cardBgClass = isLight ? 'bg-slate-100 text-slate-900' : 'bg-neutral-900 text-white';
  const barActiveClass = isLight ? 'bg-slate-900' : 'bg-white';
  const barInactiveClass = isLight ? 'bg-slate-900/25' : 'bg-white/40';
  const textHeaderClass = isLight ? 'text-slate-900 font-semibold' : 'text-white font-semibold';
  const subtextClass = isLight ? 'text-slate-600' : 'text-white/70';
  const iconBtnClass = isLight ? 'text-slate-800 hover:text-black' : 'text-white/80 hover:text-white';
  const replyBarBg = isLight
    ? 'bg-slate-900/10 border border-slate-900/20 text-slate-800'
    : 'bg-black/40 border border-white/30 text-white/90';

  return (
    <div
      ref={setContainerRef}
      id="export-ig-story"
      className={`w-[380px] min-w-[380px] max-w-[380px] mx-auto aspect-[9/16] relative overflow-hidden flex flex-col justify-between font-sans select-none shadow-none outline-none transition-all shrink-0 ${cardBgClass}`}
      style={{
        borderRadius: 'var(--preview-corner-radius, 0px)',
        backgroundColor: wrapperBgHex,
      }}
    >
      {isRepost ? (
        <div
          className="absolute inset-0 z-0 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: repostBgColor || '#000000' }}
        >
          {repostCardNode}
        </div>
      ) : mediaImage && mediaImage.trim() !== '' ? (
        <div className="absolute inset-0 z-0">
          <img
            src={mediaImage}
            alt="Story media"
            className="w-full h-full object-cover"
            style={{
              imageRendering: '-webkit-optimize-contrast',
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'translate3d(0, 0, 0)',
            }}
          />
          <div className="absolute inset-0 pointer-events-none bg-transparent" />
        </div>
      ) : (
        <div
          className={`absolute inset-0 z-0 flex items-center justify-center text-xs ${
            isLight ? 'bg-slate-200 text-slate-500' : 'bg-neutral-800 text-neutral-400'
          }`}
        >
          No story image uploaded
        </div>
      )}

      {questionBoxNode}
      {musicPlayerNode}

      <div className="relative z-10 w-full pt-2">
        <div id="story-progress-container" className="flex items-center space-x-1 px-3 pt-1">
          {progressBars.map((_, idx) => {
            const position = idx + 1;
            const isPast = position < activePos;
            const isActive = position === activePos;
            const fillPercent = isActive ? Math.max(0, Math.min(100, activeStoryProgress)) : isPast ? 100 : 0;

            return (
              <div key={idx} className={`h-0.5 flex-1 rounded-full overflow-hidden ${barInactiveClass}`}>
                <div className={`h-full rounded-full transition-all ${barActiveClass}`} style={{ width: `${fillPercent}%` }} />
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between px-3 pt-2.5">
          <div className="flex items-center space-x-2 flex-1 min-w-0 mr-2">
            <img
              src={(avatar && avatar.trim() !== '') ? avatar : DEFAULT_AVATAR}
              alt={username || 'username'}
              className="w-8 h-8 rounded-full object-cover shrink-0 bg-slate-200"
            />

            <div className="flex flex-col flex-1 min-w-0">
              <div className="flex items-center space-x-1.5 leading-normal min-w-0">
                <span className={`text-[13px] font-semibold drop-shadow-xs truncate ${textHeaderClass}`}>
                  {renderFormattedTextWithAppleEmojis(username || 'username')}
                </span>
                {verified === 'ig-blue' && <InstagramVerifiedBadge className="w-3.5 h-3.5 shrink-0" />}
                {timeAgo && timeAgo.trim() !== '' && (
                  <span className={`text-[12px] font-normal shrink-0 ${subtextClass}`}>{timeAgo}</span>
                )}
              </div>

              {isRepost && (
                <div className="flex items-center gap-1.5 text-[11px] mt-0.5 text-white max-w-[240px] leading-normal drop-shadow-sm">
                  <Repeat className="w-3 h-3 text-white/90 shrink-0" />
                  <img
                    src={(repostAvatar && repostAvatar.trim() !== '') ? repostAvatar : DEFAULT_AVATAR}
                    alt={repostUsername || 'username'}
                    className="w-3.5 h-3.5 rounded-full object-cover shrink-0"
                  />
                  <span className="font-semibold text-white truncate">
                    {repostUsername || 'username'}
                  </span>
                  {repostVerified === 'ig-blue' && <InstagramVerifiedBadge className="w-2.5 h-2.5 shrink-0" />}
                </div>
              )}

              {(musicArtist || musicTitle) && (
                <div className="flex items-center gap-1 text-[11px] mt-0.5 text-white max-w-[240px] leading-tight">
                  <svg className="w-2.5 h-3 fill-white shrink-0" viewBox="0 0 10 12">
                    <rect x="0" y="0.5" width="2.2" height="11" rx="1" />
                    <rect x="3.9" y="3.5" width="2.2" height="5" rx="1" />
                    <rect x="7.8" y="0.5" width="2.2" height="11" rx="1" />
                  </svg>
                  <span className="truncate text-white inline-flex items-center leading-tight">
                    {musicTitle && <span className="font-bold text-white tracking-tight">{renderFormattedTextWithAppleEmojis(musicTitle)}</span>}
                    {musicArtist && musicTitle && <span className="mx-1 font-normal text-white/90">•</span>}
                    {musicArtist && <span className="font-normal text-white/90 tracking-tight">{renderFormattedTextWithAppleEmojis(musicArtist)}</span>}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-2 shrink-0">
            {isCloseFriends && (
              <div
                id="preview-close-friends-badge"
                className="bg-[#1cd14f] rounded-full px-2 py-0.5 flex items-center gap-1 select-none shadow-xs"
                title="Close Friends"
              >
                <Star className="w-3 h-3 text-white fill-white" />
                <ChevronDown className="w-2.5 h-2.5 text-white stroke-[3]" />
              </div>
            )}

            <button className={`p-1 ${iconBtnClass}`}>
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
              </svg>
            </button>

            <button className={`p-1 ${iconBtnClass}`}>
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-1 w-full" />

      {showCommentOverlay && (
        <InstagramStoryCommentOverlay
          commentOverlayAvatars={commentOverlayAvatars}
          commentOverlayBubbleColor={commentOverlayBubbleColor}
          commentOverlayText={commentOverlayText}
        />
      )}

      {showReplyBar && (
        <div className="relative z-10 w-full px-3 pb-4 pt-2 flex items-center space-x-3">
          <div className={`flex-1 rounded-full px-4 py-2.5 text-xs font-normal ${replyBarBg}`}>
            Send message...
          </div>
          <button className={`hover:scale-110 transition-transform ${iconBtnClass}`}>
            <InstagramHeartIcon className={`w-6 h-6 ${isLight ? 'text-slate-900' : 'text-white'}`} />
          </button>
          <button className={`hover:scale-110 transition-transform ${iconBtnClass}`}>
            <InstagramCommentIcon className={`w-6 h-6 ${isLight ? 'text-slate-900' : 'text-white'}`} />
          </button>
          <button className={`hover:scale-110 transition-transform ${iconBtnClass}`}>
            <InstagramSendIcon className={`w-6 h-6 ${isLight ? 'text-slate-900' : 'text-white'}`} />
          </button>
        </div>
      )}
    </div>
  );
};
