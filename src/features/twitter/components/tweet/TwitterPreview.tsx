import React, { useState } from 'react';
import { TwitterPostData, ReplyItem } from '../../../../types';
import { renderFormattedTextWithAppleEmojis } from '../../../../utils/emojiUtils';
import {
  VerifiedBadgeBlue,
  VerifiedBadgeGold,
  VerifiedBadgeGray,
  TwitterLockIcon,
  TwitterReplyIcon,
  TwitterRetweetIcon,
  TwitterHeartIcon,
  TwitterShareIcon,
  TwitterBookmarkIcon,
} from '../shared/TwitterIcons';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { ArrowLeft, ChevronDown, Lock, Play, Send, X } from 'lucide-react';
import { useLanguage } from '../../../../context/LanguageContext';
import { useTwitterInteractions } from '../../hooks/useTwitterInteractions';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';

interface Props {
  data: TwitterPostData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: TwitterPostData) => void;
}

export const TwitterPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const { language } = useLanguage();
  const {
    name,
    handle,
    avatar,
    verified,
    isLocked = false,
    replyingTo,
    content,
    mediaImages,
    showPlayButton = false,
    showQuoteTweet = false,
    quoteTweetName = '',
    quoteTweetHandle = '',
    quoteTweetAvatar,
    quoteTweetVerified = 'none',
    quoteTweetDate = '',
    quoteTweetContent = '',
    quoteTweetImages,
    quoteTweetShowPlayButton = true,
    time,
    date,
    clientApp,
    retweets,
    likes,
    isLikedByMe,
    isRetweetedByMe,
    isBookmarkedByMe,
    isSavedByMe,
    theme,
    replies,
    previewTextSize = 'md',
  } = data || {};

  const [showInlineReplyBox, setShowInlineReplyBox] = useState(false);
  const [inlineReplyName, setInlineReplyName] = useState('');
  const [inlineReplyHandle, setInlineReplyHandle] = useState('');
  const [inlineReplyText, setInlineReplyText] = useState('');

  const updateField = <K extends keyof TwitterPostData>(key: K, value: TwitterPostData[K]) => {
    if (onChange) {
      onChange({ ...data, [key]: value });
    }
  };

  const handleQuickAddReply = () => {
    if (!onChange || !inlineReplyText.trim()) return;
    const newReply: ReplyItem = {
      id: 'rep-' + Date.now(),
      name: inlineReplyName.trim() || 'User',
      handle: inlineReplyHandle.trim().replace(/^@/, '') || 'username',
      avatar: DEFAULT_AVATAR,
      verified: 'none',
      content: inlineReplyText.trim(),
      timestamp: '1m',
      likes: '',
      isLiked: false,
      replyingTo: (handle || 'username').replace(/^@/, ''),
    };
    onChange({
      ...data,
      replies: [...(replies || []), newReply],
    });
    setInlineReplyText('');
    setShowInlineReplyBox(false);
  };

  const bodyTextSizeClass = 'text-[16px] sm:text-[17px]';

  const isBookmarked = !!(isBookmarkedByMe || isSavedByMe);

  const {
    handleToggleLike,
    handleToggleRetweet,
    handleToggleBookmark,
    handleToggleReplyLike,
    handleToggleReplyRetweet,
    handleToggleReplyBookmark
  } = useTwitterInteractions(data, onChange);

  const safeTheme = (theme === 'dim' || theme === 'dark') ? theme : 'light';

  // Theme styles
  const themeClasses = {
    light: 'bg-white text-[#0f1419] border-neutral-200',
    dim: 'bg-[#15202b] text-[#f7f9f9] border-[#38444d]',
    dark: 'bg-black text-[#e7e9ea] border-[#2f3336]',
  }[safeTheme];

  const subtextClass = {
    light: 'text-[#536471]',
    dim: 'text-[#8b98a5]',
    dark: 'text-[#71767b]',
  }[safeTheme];

  const borderClass = {
    light: 'border-[#eff3f4]',
    dim: 'border-[#38444d]',
    dark: 'border-[#2f3336]',
  }[safeTheme];

  const threadLineClass = {
    light: 'bg-[#cfd9de]',
    dim: 'bg-[#38444d]',
    dark: 'bg-[#333639]',
  }[safeTheme];

  const avatarRingClass = {
    light: 'ring-white',
    dim: 'ring-[#15202b]',
    dark: 'ring-black',
  }[safeTheme];

  // Format Tweet Text to highlight @mentions and #hashtags
  const renderFormattedText = (text: string) => {
    if (!text) return null;
    const parts = text.split(/(\s+)/);
    return parts.map((part, idx) => {
      if (part.startsWith('@') || part.startsWith('#') || part.startsWith('http://') || part.startsWith('https://')) {
        return (
          <span key={idx} className="text-[#1d9bf0] hover:underline cursor-pointer">
            {part}
          </span>
        );
      }
      return <React.Fragment key={idx}>{renderFormattedTextWithAppleEmojis(part)}</React.Fragment>;
    });
  };

  // Render Verified Badge
  const renderBadge = (type: typeof verified) => {
    if (type === 'blue' || type === 'ig-blue') return <VerifiedBadgeBlue className="w-4 h-4 shrink-0" />;
    if (type === 'gold') return <VerifiedBadgeGold className="w-4 h-4 shrink-0" />;
    if (type === 'gray') return <VerifiedBadgeGray className="w-4 h-4 shrink-0" />;
    return null;
  };

  const tweetBgHex = { light: '#ffffff', dim: '#15202b', dark: '#000000' }[safeTheme];
  const containerBgHex = { light: '#f0f2f5', dim: '#1e2732', dark: '#16181c' }[safeTheme];
  const aspectRatio = data?.aspectRatio;
  const currentAspectRatio = aspectRatio === '4:5' || aspectRatio === '9:16' || aspectRatio === 'auto' ? aspectRatio : '1:1';
  const fixedAspect = currentAspectRatio !== 'auto';
  const hasThreadLine = data?.showReplyThreadLine !== false;

  const validMediaImages = (Array.isArray(mediaImages) ? mediaImages : []).filter(
    (img: any) => typeof img === 'string' && img.trim() !== ''
  );
  const validQuoteTweetImages = (Array.isArray(quoteTweetImages) ? quoteTweetImages : []).filter(
    (img: any) => typeof img === 'string' && img.trim() !== ''
  );
  const safeAvatar = (avatar && typeof avatar === 'string' && avatar.trim() !== '') ? avatar.trim() : DEFAULT_AVATAR;
  const safeQuoteTweetAvatar = (quoteTweetAvatar && typeof quoteTweetAvatar === 'string' && quoteTweetAvatar.trim() !== '') ? quoteTweetAvatar.trim() : DEFAULT_AVATAR;

  return (
    <div
      ref={previewRef}
      id="export-twitter"
      className={`w-[480px] min-w-[480px] max-w-[480px] mx-auto p-0 m-0 border-0 shadow-none outline-none transition-all font-sans leading-normal select-none overflow-hidden shrink-0 flex flex-col ${themeClasses}`}
      style={{
        borderRadius: 'var(--preview-corner-radius, 0px)',
        backgroundColor: fixedAspect ? containerBgHex : tweetBgHex,
        aspectRatio: fixedAspect ? currentAspectRatio.replace(':', ' / ') : undefined,
      }}
    >
      <div data-twitter-content="true" className="shrink-0" style={{ backgroundColor: tweetBgHex }}>
      {/* Top Header */}
      <div className={`px-4 sm:px-5 py-3 flex items-center justify-between border-b ${borderClass}`}>
        <div className="flex items-center">
          <ArrowLeft className="w-5 h-5 text-[#1d9bf0] cursor-pointer" />
        </div>
        <span className="font-bold text-[17px] text-center flex-1 pr-5">Tweet</span>
      </div>

      {/* Main Tweet Content Area */}
      <div className="w-full px-4 sm:px-5 pt-3.5 pb-0">
        {/* User Info Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center space-x-3 min-w-0">
            <img
              src={safeAvatar}
              alt={name}
              className="w-11 h-11 sm:w-12 sm:h-12 rounded-full object-cover shrink-0 bg-slate-200"
            />
            <div className="flex flex-col min-w-0 justify-center">
              <div className="flex items-center gap-1 font-bold text-[15px] sm:text-[16px] truncate leading-tight">
                <InlineEditableText
                  value={name || ''}
                  placeholder="Name"
                  onChange={onChange ? (val) => updateField('name', val) : undefined}
                  className="truncate"
                />

                {/* Lock Icon next to Display Name */}
                {isLocked && (
                  <TwitterLockIcon
                    className={`w-[15px] h-[15px] sm:w-4 sm:h-4 shrink-0 inline-block ${
                      theme === 'dark' || theme === 'dim'
                        ? 'text-white'
                        : 'text-[#0f1419]'
                    }`}
                  />
                )}

                {renderBadge(verified)}
              </div>
              <span className={`text-[14px] sm:text-[15px] truncate ${subtextClass} mt-0.5`}>
                @<InlineEditableText
                  value={handle || ''}
                  placeholder="username"
                  onChange={onChange ? (val) => updateField('handle', val.replace(/^@/, '')) : undefined}
                />
              </span>
            </div>
          </div>

          {/* Chevron-down icon top right */}
          <button type="button" className={`p-1.5 rounded-full ${subtextClass} hover:bg-neutral-500/10 transition-colors cursor-pointer`}>
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>

        {/* Replying to indicator */}
        {replyingTo && (
          <div className={`text-[14px] sm:text-[15px] -mt-1 mb-3 ${subtextClass}`}>
            {language === 'id' ? 'Membalas ke' : 'Replying to'} <span className="text-[#1d9bf0] hover:underline cursor-pointer">@{renderFormattedTextWithAppleEmojis(String(replyingTo).replace(/^@/, ''))}</span>
          </div>
        )}

        {/* Tweet Content Text */}
        <div className={`${bodyTextSizeClass} whitespace-pre-wrap break-words leading-relaxed mb-3.5 text-inherit`}>
          {onChange ? (
            <InlineEditableText
              value={content || ''}
              placeholder="Your text goes here..."
              multiline
              onChange={(val) => updateField('content', val)}
              renderDisplay={(val) => renderFormattedText(val)}
              className="block w-full"
            />
          ) : (
            renderFormattedText(content || 'Your text goes here...')
          )}
        </div>

        {/* Media Attachments Grid */}
        {validMediaImages.length > 0 && (
          <div className="relative mb-3.5 overflow-hidden rounded-2xl border border-neutral-500/20">
            {validMediaImages.length === 1 && (
              <img
                src={validMediaImages[0]}
                alt="Tweet attachment"
                className="w-full max-h-[380px] object-cover"
              />
            )}

            {validMediaImages.length === 2 && (
              <div className="grid grid-cols-2 gap-0.5 max-h-[300px]">
                <img src={validMediaImages[0]} alt="Attachment 1" className="w-full h-full object-cover" />
                <img src={validMediaImages[1]} alt="Attachment 2" className="w-full h-full object-cover" />
              </div>
            )}

            {validMediaImages.length === 3 && (
              <div className="grid grid-cols-2 gap-0.5 max-h-[320px]">
                <img src={validMediaImages[0]} alt="Attachment 1" className="w-full h-full object-cover" />
                <div className="grid grid-rows-2 gap-0.5 h-full">
                  <img src={validMediaImages[1]} alt="Attachment 2" className="w-full h-full object-cover" />
                  <img src={validMediaImages[2]} alt="Attachment 3" className="w-full h-full object-cover" />
                </div>
              </div>
            )}

            {validMediaImages.length >= 4 && (
              <div className="grid grid-cols-2 gap-0.5 max-h-[320px]">
                <img src={validMediaImages[0]} alt="Attachment 1" className="w-full h-full object-cover" />
                <img src={validMediaImages[1]} alt="Attachment 2" className="w-full h-full object-cover" />
                <img src={validMediaImages[2]} alt="Attachment 3" className="w-full h-full object-cover" />
                <img src={validMediaImages[3]} alt="Attachment 4" className="w-full h-full object-cover" />
              </div>
            )}

            {showPlayButton && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-black/75 flex items-center justify-center shadow-lg">
                  <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                </div>
              </div>
            )}
          </div>
        )}

        {/* Quote Tweet Box */}
        <div
          id="quote-tweet-box"
          className={`mb-3.5 border ${borderClass} rounded-2xl p-3.5 space-y-2 ${
            showQuoteTweet ? 'block' : 'hidden'
          }`}
        >
          {/* Mini Profile Header */}
          <div className="flex items-center gap-1.5 flex-wrap text-[14px]">
            <img
              src={safeQuoteTweetAvatar}
              alt="Quote avatar"
              className="w-5 h-5 rounded-full object-cover shrink-0 bg-slate-200"
            />
            <span className="font-bold text-[14px] truncate">{renderFormattedTextWithAppleEmojis(quoteTweetName || 'Name')}</span>
            {renderBadge(quoteTweetVerified)}
            <span className={`${subtextClass} text-[13px] truncate`}>@{renderFormattedTextWithAppleEmojis(quoteTweetHandle || 'username')}</span>
            <span className={`${subtextClass} text-[13px]`}>· {renderFormattedTextWithAppleEmojis(quoteTweetDate || '15/07/26')}</span>
          </div>

          {/* Quote Text */}
          <div className="text-[14px] leading-snug">
            {renderFormattedText(quoteTweetContent || 'Your text goes here...')}
          </div>

          {/* Quote Images Grid with Play icon */}
          {validQuoteTweetImages.length > 0 && (
            <div className="relative overflow-hidden rounded-xl border border-neutral-500/20 mt-2">
              {validQuoteTweetImages.length === 1 ? (
                <img src={validQuoteTweetImages[0]} alt="Quote attachment" className="w-full max-h-[250px] object-cover" />
              ) : (
                <div className="grid grid-cols-2 gap-0.5 max-h-[220px]">
                  {validQuoteTweetImages.map((img, idx) => (
                    <img key={idx} src={img} alt={`Quote attachment ${idx + 1}`} className="w-full h-44 object-cover" />
                  ))}
                </div>
              )}
              {quoteTweetShowPlayButton && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="w-12 h-12 rounded-full bg-black/75 flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Metadata & Timestamp */}
        <div className={`flex flex-wrap items-center space-x-1.5 text-[14px] sm:text-[15px] py-3.5 border-t ${borderClass} ${subtextClass}`}>
          <span>{renderFormattedTextWithAppleEmojis(time || '14.17')}</span>
          <span>·</span>
          <span>{renderFormattedTextWithAppleEmojis(date || '22/07/26')}</span>
          {clientApp && (
            <>
              <span>·</span>
              <span className="text-[#1d9bf0] hover:underline cursor-pointer">{renderFormattedTextWithAppleEmojis(clientApp)}</span>
            </>
          )}
        </div>

        {/* Stats Line (only shown when user enters interaction counts) */}
        {((retweets && retweets.trim() !== '') || (likes && likes.trim() !== '')) && (
          <div className={`py-3.5 border-t ${borderClass} text-[14px] sm:text-[15px] flex flex-wrap gap-x-6 gap-y-1`}>
            {retweets && retweets.trim() !== '' && (
              <div>
                <span className="font-bold text-inherit">{retweets}</span> <span className={subtextClass}>{language === 'id' ? 'Posting Ulang' : 'Retweets'}</span>
              </div>
            )}
            {likes && likes.trim() !== '' && (
              <div>
                <span className="font-bold text-inherit">{likes}</span> <span className={subtextClass}>{language === 'id' ? 'Suka' : 'Likes'}</span>
              </div>
            )}
          </div>
        )}

        {/* Action Bar: 5 evenly distributed columns across the full width */}
        <div className={`grid grid-cols-5 items-center w-full py-2.5 px-0 border-t ${borderClass} text-[#6E7A89] bg-transparent`}>
          {/* 1. Reply */}
          <div className="flex justify-center items-center">
            <button
              type="button"
              onClick={() => onChange && setShowInlineReplyBox((prev) => !prev)}
              className={`p-2 cursor-pointer bg-transparent rounded-full transition-colors border-0 outline-none flex items-center justify-center ${
                showInlineReplyBox ? 'text-[#1d9bf0] bg-[#1d9bf0]/15' : 'text-[#6E7A89] hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10'
              }`}
              title="Reply directly in live preview"
            >
              <TwitterReplyIcon className="w-[22px] h-[22px] shrink-0 aspect-square" />
            </button>
          </div>

          {/* 2. Repost */}
          <div className="flex justify-center items-center">
            <button
              type="button"
              onClick={handleToggleRetweet}
              className={`p-2 cursor-pointer bg-transparent hover:bg-[#00ba7c]/10 rounded-full transition-colors border-0 outline-none flex items-center justify-center ${
                isRetweetedByMe ? 'text-[#00ba7c]' : 'text-[#6E7A89] hover:text-[#00ba7c]'
              }`}
              title="Repost"
            >
              <TwitterRetweetIcon className="w-[22px] h-[22px] shrink-0 aspect-square" />
            </button>
          </div>

          {/* 3. Like */}
          <div className="flex justify-center items-center">
            <button
              type="button"
              onClick={handleToggleLike}
              className={`p-2 cursor-pointer bg-transparent hover:bg-[#f91880]/10 rounded-full transition-colors border-0 outline-none flex items-center justify-center ${
                isLikedByMe ? 'text-[#f91880]' : 'text-[#6E7A89] hover:text-[#f91880]'
              }`}
              title="Like"
            >
              <TwitterHeartIcon filled={isLikedByMe} className="w-5 h-5 shrink-0 aspect-square" />
            </button>
          </div>

          {/* 4. Bookmark / Saved */}
          <div className="flex justify-center items-center">
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`p-2 cursor-pointer bg-transparent hover:bg-[#1d9bf0]/10 rounded-full transition-colors border-0 outline-none flex items-center justify-center ${
                isBookmarked ? 'text-[#1d9bf0]' : 'text-[#6E7A89] hover:text-[#1d9bf0]'
              }`}
              title="Bookmark"
            >
              <TwitterBookmarkIcon filled={isBookmarked} className="w-5 h-5 shrink-0 aspect-square" />
            </button>
          </div>

          {/* 5. Share */}
          <div className="flex justify-center items-center">
            <button
              type="button"
              className="p-2 cursor-pointer bg-transparent text-[#6E7A89] hover:text-[#1d9bf0] hover:bg-[#1d9bf0]/10 rounded-full transition-colors border-0 outline-none flex items-center justify-center"
              title="Share"
            >
              <TwitterShareIcon className="w-[22px] h-[22px] shrink-0 aspect-square" />
            </button>
          </div>
        </div>

        {/* Inline Quick Reply Box (Point #3: click comment icon -> reply to add username -> appears in live preview immediately) */}
        {showInlineReplyBox && onChange && (
          <div
            data-html2canvas-ignore="true"
            className={`mt-2 mb-3 p-3 rounded-xl border ${borderClass} bg-[#1d9bf0]/5 space-y-2`}
          >
            <div className="flex items-center justify-between text-xs">
              <span className={subtextClass}>
                Replying to <span className="text-[#1d9bf0] font-semibold">@{(handle || 'username').replace(/^@/, '')}</span>
              </span>
              <button
                type="button"
                onClick={() => setShowInlineReplyBox(false)}
                className="p-1 rounded-full hover:bg-neutral-500/15 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={inlineReplyName}
                onChange={(e) => setInlineReplyName(e.target.value)}
                placeholder="Display Name"
                className="px-2.5 py-1.5 rounded-lg text-xs bg-transparent border border-neutral-500/30 outline-none focus:border-[#1d9bf0]"
              />
              <input
                type="text"
                value={inlineReplyHandle}
                onChange={(e) => setInlineReplyHandle(e.target.value)}
                placeholder="@username"
                className="px-2.5 py-1.5 rounded-lg text-xs bg-transparent border border-neutral-500/30 outline-none focus:border-[#1d9bf0]"
              />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={inlineReplyText}
                onChange={(e) => setInlineReplyText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleQuickAddReply();
                  }
                }}
                placeholder="Write a reply directly..."
                className="flex-1 px-2.5 py-1.5 rounded-lg text-xs bg-transparent border border-neutral-500/30 outline-none focus:border-[#1d9bf0]"
              />
              <button
                type="button"
                onClick={handleQuickAddReply}
                disabled={!inlineReplyText.trim()}
                className="px-3 py-1.5 rounded-full bg-[#1d9bf0] hover:bg-[#1a8cd8] disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <Send className="w-3 h-3" />
                <span>Reply</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Replies Section for AU Threading */}
      {replies && replies.length > 0 && (
        <div className={`border-t border-b ${borderClass} pt-1 pb-2`}>
          {replies.map((reply, index) => (
            <div key={reply.id} data-twitter-reply={reply.id} className={`px-4 sm:px-5 flex space-x-3.5 relative text-[14px] sm:text-[15px] ${hasThreadLine ? 'items-stretch' : `items-start ${index > 0 ? `border-t ${borderClass}` : ''}`}`}>
              {/* Left Column: Avatar + Continuous Vertical Thread Connector Line */}
              <div className="relative flex flex-col items-center shrink-0 w-10 sm:w-11 pt-2.5 pb-2.5">
                {/* Continuous Thread Line Logic: 0px gap between consecutive rows */}
                {hasThreadLine && replies.length > 1 && (
                  <>
                    {/* For all replies except the last: line extends from avatar center down through the bottom edge of the row */}
                    {index < replies.length - 1 && (
                      <div data-twitter-thread-line="true" className={`absolute top-[30px] sm:top-[32px] -bottom-px w-[2px] left-1/2 -translate-x-1/2 ${threadLineClass}`} />
                    )}
                    {/* For all replies except the first: line enters from top edge down to avatar center */}
                    {index > 0 && (
                      <div data-twitter-thread-line="true" className={`absolute -top-px h-[31px] sm:h-[33px] w-[2px] left-1/2 -translate-x-1/2 ${threadLineClass}`} />
                    )}
                  </>
                )}

                {/* Avatar with theme background ring */}
                <img
                  src={(reply.avatar && typeof reply.avatar === 'string' && reply.avatar.trim() !== '') ? reply.avatar.trim() : DEFAULT_AVATAR}
                  alt={reply.name}
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full object-cover shrink-0 bg-slate-200 relative z-10 ring-4 ${avatarRingClass}`}
                />
              </div>

              {/* Right Column: Reply Content & Hierarchy */}
              <div className="flex-1 min-w-0 pt-2 pb-3">
                {/* Author Name, Badge, Handle, Timestamp */}
                <div className="flex items-center space-x-1.5 flex-wrap leading-tight">
                  <span className="font-bold text-[15px] sm:text-[16px] text-inherit">
                    {renderFormattedTextWithAppleEmojis(reply.name || 'Name')}
                  </span>
                  {reply.isLocked && <span data-twitter-reply-lock="true" className="inline-flex shrink-0" aria-label={language === 'id' ? 'Akun privat' : 'Private account'}><TwitterLockIcon className="w-3.5 h-3.5" /></span>}
                  {renderBadge(reply.verified)}
                  <span className={`${subtextClass} text-[14px]`}>@{renderFormattedTextWithAppleEmojis(reply.handle || 'username')}</span>
                  <span className={`${subtextClass} text-[14px]`}>· {renderFormattedTextWithAppleEmojis(reply.timestamp || '12m')}</span>
                </div>

                {/* "Replying to @username" Tag */}
                <div className={`text-[13px] sm:text-[14px] mt-0.5 mb-1 ${subtextClass}`}>
                  {language === 'id' ? 'Membalas ke ' : 'Replying to '}
                  <span className="text-[#1d9bf0] hover:underline cursor-pointer">
                    @{renderFormattedTextWithAppleEmojis(reply.replyingTo ? String(reply.replyingTo).replace(/^@/, '') : (handle ? String(handle).replace(/^@/, '') : 'username'))}
                  </span>
                </div>

                {/* Text Body */}
                <div className="text-[15px] sm:text-[16px] mt-1 whitespace-pre-wrap leading-relaxed break-words text-inherit">
                  {renderFormattedText(reply.content || 'Your text goes here...')}
                </div>

                {/* Action Bar for Replies: 5 evenly spaced, medium-weight action icons */}
                <div className="flex items-center justify-between max-w-[340px] pt-2.5 text-[#6E7A89]">
                  {/* Reply */}
                  <button
                    type="button"
                    className="p-1.5 -ml-1.5 bg-transparent hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] rounded-full transition-colors border-0 outline-none flex items-center justify-center cursor-pointer"
                    title="Reply"
                  >
                    <TwitterReplyIcon className="w-4 h-4 shrink-0" />
                  </button>

                  {/* Retweet */}
                  <button
                    type="button"
                    onClick={(e) => handleToggleReplyRetweet(index, e)}
                    className={`p-1.5 bg-transparent hover:bg-[#00ba7c]/10 rounded-full transition-colors border-0 outline-none flex items-center space-x-1 cursor-pointer ${
                      reply.isRetweeted ? 'text-[#00ba7c]' : 'hover:text-[#00ba7c]'
                    }`}
                    title="Repost"
                  >
                    <TwitterRetweetIcon className="w-4 h-4 shrink-0" />
                    {reply.retweets !== undefined && reply.retweets.trim() !== '' && (
                      <span className="text-[12px] font-medium">
                        {reply.retweets}
                      </span>
                    )}
                  </button>

                  {/* Like */}
                  <button
                    type="button"
                    onClick={(e) => handleToggleReplyLike(index, e)}
                    className={`p-1.5 bg-transparent hover:bg-[#f91880]/10 rounded-full transition-colors border-0 outline-none flex items-center space-x-1 cursor-pointer ${
                      reply.isLiked ? 'text-[#f91880]' : 'hover:text-[#f91880]'
                    }`}
                    title="Like"
                  >
                    <TwitterHeartIcon filled={!!reply.isLiked} className="w-4 h-4 shrink-0" />
                    {reply.likes !== undefined && reply.likes.trim() !== '' && (
                      <span className="text-[12px] font-medium">
                        {reply.likes}
                      </span>
                    )}
                  </button>

                  {/* Bookmark */}
                  <button
                    type="button"
                    onClick={(e) => handleToggleReplyBookmark(index, e)}
                    className={`p-1.5 bg-transparent hover:bg-[#1d9bf0]/10 rounded-full transition-colors border-0 outline-none flex items-center space-x-1 cursor-pointer ${
                      reply.isBookmarked ? 'text-[#1d9bf0]' : 'hover:text-[#1d9bf0]'
                    }`}
                    title="Bookmark"
                  >
                    <TwitterBookmarkIcon filled={!!reply.isBookmarked} className="w-4 h-4 shrink-0" />
                    {reply.bookmarks !== undefined && reply.bookmarks.trim() !== '' && (
                      <span className="text-[12px] font-medium">
                        {reply.bookmarks}
                      </span>
                    )}
                  </button>

                  {/* Share */}
                  <button
                    type="button"
                    className="p-1.5 bg-transparent hover:bg-[#1d9bf0]/10 hover:text-[#1d9bf0] rounded-full transition-colors border-0 outline-none flex items-center justify-center cursor-pointer"
                    title="Share"
                  >
                    <TwitterShareIcon className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
      </div>
    </div>
  );
};
