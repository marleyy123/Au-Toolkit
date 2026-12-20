import React from 'react';
import { TwitterProfileData } from '../../../../types';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { ArrowLeft, Search, MoreHorizontal, Calendar, Lock } from 'lucide-react';
import { InlineEditableText, stopCanvasDrag, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';
import { renderFormattedTextWithAppleEmojis } from '../../../../utils/emojiUtils';
import {
  VerifiedBadgeBlue,
  VerifiedBadgeGold,
  VerifiedBadgeGray,
  TwitterReplyIcon,
  TwitterRetweetIcon,
  TwitterHeartIcon,
  TwitterBookmarkIcon,
  TwitterShareIcon,
} from '../shared/TwitterIcons';

interface Props {
  data: TwitterProfileData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: TwitterProfileData) => void;
}

export const TwitterProfilePreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const safeTheme = data?.theme === 'dim' || data?.theme === 'dark' ? data.theme : 'light';
  const themeClasses = {
    light: 'bg-white text-[#0f1419]',
    dim: 'bg-[#15202b] text-[#f7f9f9]',
    dark: 'bg-black text-[#e7e9ea]',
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
  const avatarBorderClass =
    safeTheme === 'light'
      ? 'border-white bg-[#eff3f4]'
      : safeTheme === 'dim'
      ? 'border-[#15202b] bg-[#1e2732]'
      : 'border-black bg-[#16181c]';

  const updateField = <K extends keyof TwitterProfileData>(key: K, value: TwitterProfileData[K]) => {
    if (onChange) onChange({ ...data, [key]: value });
  };

  const renderBadge = (type: TwitterProfileData['verified'], sizeClass = 'w-4 h-4') => {
    if (type === 'blue' || type === 'ig-blue') return <VerifiedBadgeBlue className={`${sizeClass} shrink-0`} />;
    if (type === 'gold') return <VerifiedBadgeGold className={`${sizeClass} shrink-0`} />;
    if (type === 'gray') return <VerifiedBadgeGray className={`${sizeClass} shrink-0`} />;
    return null;
  };

  const tabs: Array<{ id: TwitterProfileData['activeTab']; label: string }> = [
    { id: 'posts', label: 'Posts' },
    { id: 'replies', label: 'Replies' },
    { id: 'highlights', label: 'Highlights' },
    { id: 'media', label: 'Media' },
    { id: 'likes', label: 'Likes' },
  ];

  const cleanAvatar = (data?.avatar || '').trim();
  const cleanBanner = (data?.banner || '').trim();

  return (
    <div
      ref={previewRef}
      id="export-twitter-profile"
      className={`w-[480px] min-w-[480px] max-w-[480px] mx-auto font-sans select-none overflow-hidden ${themeClasses}`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Top Bar */}
      {data?.showTopBar !== false && (
      <div className={`px-4 py-2.5 flex items-center justify-between border-b ${borderClass}`}>
        <div className="flex items-center gap-5 min-w-0">
          <ArrowLeft className="w-5 h-5 shrink-0" />
          <div className="min-w-0">
            <div className="flex items-center gap-1 font-bold text-[17px] leading-tight">
              <InlineEditableText
                value={data?.name || ''}
                placeholder="Name"
                onChange={onChange ? (v) => updateField('name', v) : undefined}
              />
              {data?.isLocked && <Lock className="w-4 h-4 shrink-0" />}
              {renderBadge(data?.verified, 'w-4 h-4')}
            </div>
            {(data?.postsCount?.trim() || onChange) && (
              <div className={`text-xs ${subtextClass}`}>
                <InlineEditableText
                  value={data?.postsCount || ''}
                  placeholder="0"
                  onChange={onChange ? (v) => updateField('postsCount', v) : undefined}
                />{' '}
                posts
              </div>
            )}
          </div>
        </div>
        <Search className="w-5 h-5 shrink-0" />
      </div>
      )}

      {/* Header Banner */}
      <div
        onPointerDown={onChange ? stopCanvasDrag : undefined}
        onClick={
          onChange
            ? (e) => {
                e.stopPropagation();
                triggerImageFilePicker((url) => updateField('banner', url));
              }
            : undefined
        }
        className={`w-full h-36 overflow-hidden ${
          safeTheme === 'light' ? 'bg-[#cfd9de]' : 'bg-[#2f3336]'
        } ${onChange ? 'no-drag cursor-pointer hover:opacity-90 transition-opacity' : ''}`}
        title={onChange ? 'Click to change banner' : undefined}
      >
        {cleanBanner ? (
          <img src={cleanBanner} alt="Banner" className="w-full h-full object-cover object-center block" />
        ) : (
          <div className="w-full h-full bg-gradient-to-r from-[#1d9bf0]/70 via-indigo-500/60 to-purple-600/70" />
        )}
      </div>

      {/* Avatar & Action Row — avatar overlaps banner cleanly with z-10 while action buttons stay below banner */}
      <div className="px-4 pb-3">
        <div className="flex items-start justify-between mb-2.5">
          <div
            onPointerDown={onChange ? stopCanvasDrag : undefined}
            onClick={
              onChange
                ? (e) => {
                    e.stopPropagation();
                    triggerImageFilePicker((url) => updateField('avatar', url));
                  }
                : undefined
            }
            className={`-mt-11 relative z-10 w-[88px] h-[88px] aspect-square rounded-full border-4 overflow-hidden shrink-0 flex items-center justify-center ${avatarBorderClass} ${
              onChange ? 'no-drag cursor-pointer hover:opacity-90 transition-opacity' : ''
            }`}
            title={onChange ? 'Click to change profile photo' : undefined}
          >
            <img
              src={cleanAvatar || DEFAULT_AVATAR}
              alt={data?.name || 'Avatar'}
              className="w-full h-full rounded-full object-cover object-center block"
            />
          </div>
          <div className="flex items-center gap-2 pt-3">
            <button type="button" className={`p-2 rounded-full border ${borderClass}`}>
              <MoreHorizontal className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onChange && updateField('isFollowing', !data?.isFollowing)}
              className={`px-4 py-1.5 rounded-full text-sm font-bold cursor-pointer transition-colors ${
                data?.isFollowing
                  ? `border ${borderClass} bg-transparent`
                  : safeTheme === 'light'
                  ? 'bg-[#0f1419] text-white'
                  : 'bg-white text-black'
              }`}
            >
              {data?.isFollowing ? 'Following' : 'Follow'}
            </button>
          </div>
        </div>

        {/* Name & Handle */}
        <div className="mb-2">
          <div className="flex items-center gap-1 text-[20px] font-extrabold leading-tight">
            <InlineEditableText
              value={data?.name || ''}
              placeholder="Name"
              onChange={onChange ? (v) => updateField('name', v) : undefined}
            />
            {data?.isLocked && <Lock className="w-4 h-4 shrink-0" />}
            {renderBadge(data?.verified, 'w-5 h-5')}
          </div>
          <div className={`text-[15px] ${subtextClass}`}>
            @<InlineEditableText
              value={(data?.handle || '').replace(/^@/, '')}
              placeholder="username"
              onChange={onChange ? (v) => updateField('handle', v.replace(/^@/, '')) : undefined}
            />
          </div>
        </div>

        {/* Bio */}
        {(data?.bio?.trim() || onChange) && (
          <div className="text-[15px] leading-snug whitespace-pre-wrap mb-3">
            <InlineEditableText
              value={data?.bio || ''}
              placeholder="Write your bio..."
              multiline
              onChange={onChange ? (v) => updateField('bio', v) : undefined}
            />
          </div>
        )}

        {/* Meta Info (Joined date only; Location & Website hidden) */}
        {(data?.joinedDate?.trim() || onChange) && (
          <div className={`flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] ${subtextClass} mb-3`}>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-4 h-4 shrink-0" />
              Joined{' '}
              <InlineEditableText
                value={data?.joinedDate || ''}
                placeholder="March 2026"
                onChange={onChange ? (v) => updateField('joinedDate', v) : undefined}
              />
            </span>
          </div>
        )}

        {/* Stats — only shown when user enters a non-empty, non-zero value */}
        {((data?.followingCount?.trim() && data.followingCount.trim() !== '0') ||
          (data?.followersCount?.trim() && data.followersCount.trim() !== '0')) && (
          <div className="flex items-center gap-4 text-[14px]">
            {data?.followingCount?.trim() && data.followingCount.trim() !== '0' && (
              <span>
                <strong className="font-bold">
                  <InlineEditableText
                    value={data.followingCount}
                    placeholder=""
                    onChange={onChange ? (v) => updateField('followingCount', v) : undefined}
                  />
                </strong>{' '}
                <span className={subtextClass}>Following</span>
              </span>
            )}
            {data?.followersCount?.trim() && data.followersCount.trim() !== '0' && (
              <span>
                <strong className="font-bold">
                  <InlineEditableText
                    value={data.followersCount}
                    placeholder=""
                    onChange={onChange ? (v) => updateField('followersCount', v) : undefined}
                  />
                </strong>{' '}
                <span className={subtextClass}>Followers</span>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Tabs */}
      {data?.showProfileTabs !== false && (
      <div className={`grid grid-cols-5 border-b ${borderClass} text-[14px] font-bold`}>
        {tabs.map((tab) => {
          const isActive = (data?.activeTab || 'posts') === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onChange && updateField('activeTab', tab.id)}
              className={`py-3 text-center relative cursor-pointer ${
                isActive ? 'text-inherit' : subtextClass
              }`}
            >
              {tab.label}
              {isActive && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-1 rounded-full bg-[#1d9bf0]" />
              )}
            </button>
          );
        })}
      </div>
      )}

      {/* Sample Pinned Post */}
      <div className={`p-4 border-b ${borderClass} flex gap-3`}>
        <img
          src={cleanAvatar || DEFAULT_AVATAR}
          alt=""
          className="w-10 h-10 aspect-square rounded-full object-cover object-center shrink-0"
        />
        <div className="flex-1 min-w-0 space-y-1.5">
          <div className="flex items-center gap-1 text-[14px] flex-wrap">
            {data?.showPinnedPostName !== false && (
              <>
                <span className="font-bold truncate">
                  {renderFormattedTextWithAppleEmojis(data?.name || 'Name')}
                </span>
                {renderBadge(data?.verified, 'w-3.5 h-3.5')}
              </>
            )}
            <span className={subtextClass}>
              @{(data?.handle || 'username').replace(/^@/, '')} · {data?.pinnedPost?.time || '2h'}
            </span>
          </div>
          <div className="text-[15px] leading-snug">
            <InlineEditableText
              value={data?.pinnedPost?.content || ''}
              placeholder="Pinned tweet or latest update goes here..."
              multiline
              onChange={
                onChange
                  ? (v) =>
                      updateField('pinnedPost', {
                        ...(data?.pinnedPost || {
                          time: '2h',
                          likes: '',
                          retweets: '',
                          replies: '',
                          views: '',
                        }),
                        content: v,
                      })
                  : undefined
              }
            />
          </div>
          <div className={`grid grid-cols-5 items-center pt-2 text-xs text-[#6E7A89]`}>
            <span className="inline-flex items-center gap-1.5 justify-start">
              <TwitterReplyIcon className="w-[19px] h-[19px] shrink-0" />
              {data?.pinnedPost?.replies?.trim() ? data.pinnedPost.replies : null}
            </span>
            <span className="inline-flex items-center gap-1.5 justify-center">
              <TwitterRetweetIcon className="w-[19px] h-[19px] shrink-0" />
              {data?.pinnedPost?.retweets?.trim() ? data.pinnedPost.retweets : null}
            </span>
            <span className="inline-flex items-center gap-1.5 justify-center">
              <TwitterHeartIcon className="w-[18px] h-[18px] shrink-0" />
              {data?.pinnedPost?.likes?.trim() ? data.pinnedPost.likes : null}
            </span>
            <span className="inline-flex items-center gap-1.5 justify-center">
              <TwitterBookmarkIcon className="w-[18px] h-[18px] shrink-0" />
            </span>
            <span className="inline-flex items-center gap-1.5 justify-end">
              <TwitterShareIcon className="w-[19px] h-[19px] shrink-0" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
