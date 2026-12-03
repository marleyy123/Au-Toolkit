import React from 'react';
import { YouTubeWatchData, YouTubeWatchRecommendation } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { InlineEditableText } from '../../components/InlinePreviewControls';
import { formatHandle, parseTimeToSeconds, stopCanvasPan } from './youtube-watch/youtubeWatchHelpers';
import { YouTubeWatchPlayer } from './youtube-watch/YouTubeWatchPlayer';
import { YouTubeWatchActionRow } from './youtube-watch/YouTubeWatchActionRow';
import { YouTubeWatchCommentCard } from './youtube-watch/YouTubeWatchCommentCard';
import { YouTubeWatchRecommendationCard } from './youtube-watch/YouTubeWatchRecommendationCard';

interface Props {
  data: YouTubeWatchData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: YouTubeWatchData) => void;
}

export const YouTubeWatchPreview: React.FC<Props> = ({
  data,
  previewRef,
  onChange,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const {
    viewMode = 'mobile',
    aspectRatio = '9:16',
    showWatermark = false,
    watermarkText = '',

    thumbnailUrl = '',
    isPlaying = false,
    autoplayEnabled = false,
    currentTime = '',
    duration = '',
    progressPercent,
    showPlayerControls = false,
    isCaptionsOn = false,

    videoTitle = '',
    channelHandle = '',
    channelAvatar = '',
    subscriberCount = '',
    viewsCount = '',
    uploadTime = '',
    description = '',
    showDescriptionExpanded = false,
    moreButtonText = '',
    isSubscribed = false,

    likesCount = '',
    isLiked = false,
    isDisliked = false,
    shareLabel = '',
    remixLabel = '',

    commentsHeading = '',
    commentCount = '',
    commenterAvatar = '',
    commenterName = '',
    commentText = '',
    commentCarouselIndex = 0,

    recommendations = [],
    theme = 'light',
  } = (data || {}) as Partial<YouTubeWatchData>;

  const isDark = theme === 'dark';
  const isDesktop = viewMode === 'desktop';

  const computedProgress = React.useMemo(() => {
    if (typeof progressPercent === 'number' && !Number.isNaN(progressPercent) && progressPercent > 0) {
      return Math.min(100, Math.max(0, progressPercent));
    }
    const curSec = parseTimeToSeconds(currentTime);
    const durSec = parseTimeToSeconds(duration);
    if (curSec !== null && durSec !== null && durSec > 0) {
      return Math.min(100, Math.max(0, Math.round((curSec / durSec) * 100)));
    }
    return 0;
  }, [progressPercent, currentTime, duration]);

  const bufferedPercent = computedProgress > 0 ? Math.min(100, computedProgress + 15) : 0;

  const getMobileAspectClass = () => {
    switch (aspectRatio) {
      case '1:1':
        return 'aspect-square';
      case '4:5':
        return 'aspect-[4/5]';
      case '9:16':
      default:
        return 'aspect-[9/16]';
    }
  };

  const hasVideoTitle = Boolean(videoTitle && videoTitle.trim() !== '');
  const normalizedHandle = formatHandle(channelHandle);
  const hasHandle = Boolean(normalizedHandle);
  const hasSubscribers = Boolean(subscriberCount && subscriberCount.trim() !== '');
  const hasViews = Boolean(viewsCount && viewsCount.trim() !== '');
  const hasUploadTime = Boolean(uploadTime && uploadTime.trim() !== '');
  const hasLikes = Boolean(likesCount && likesCount.trim() !== '');
  const hasCommenterName = Boolean(commenterName && commenterName.trim() !== '');
  const hasCommentText = Boolean(commentText && commentText.trim() !== '');
  const hasTimestamp = Boolean((currentTime && currentTime.trim() !== '') || (duration && duration.trim() !== ''));

  const avatarSrc = channelAvatar && channelAvatar.trim() !== '' ? channelAvatar.trim() : '';
  const commenterSrc = commenterAvatar && commenterAvatar.trim() !== '' ? commenterAvatar.trim() : '';

  const defaultMoreLabel = isId ? 'selengkapnya' : '...more';
  const defaultViewsLabel = isId ? '0 x ditonton' : '0 views';
  const defaultUploadTimeLabel = isId ? 'baru saja' : 'just now';
  const defaultSubscribersLabel = isId ? '0 subscriber' : '0 subscribers';
  const defaultShareLabel = isId ? 'Bagikan' : 'Share';
  const defaultCommentsHeading = isId ? 'Komentar' : 'Comments';
  const defaultCommentPlaceholder = isId ? 'Tulis pratinjau komentar...' : 'Add a comment preview...';

  const placeholderRecommendations: YouTubeWatchRecommendation[] = [
    {
      id: 'rec-placeholder-1',
      title: '',
      channelName: '',
      views: '',
      uploadTime: '',
      duration: '',
      thumbnailUrl: '',
    },
    {
      id: 'rec-placeholder-2',
      title: '',
      channelName: '',
      views: '',
      uploadTime: '',
      duration: '',
      thumbnailUrl: '',
    },
  ];

  const hasCustomRecommendations = Array.isArray(recommendations) && recommendations.length > 0;
  const subscribeLabel = isSubscribed ? (isId ? 'Disubscribe' : 'Subscribed') : 'Subscribe';

  const handleUpdateRecField = (
    idx: number,
    isPlaceholder: boolean,
    patch: Partial<YouTubeWatchRecommendation>
  ) => {
    if (!onChange) return;
    if (isPlaceholder) {
      const baseList = placeholderRecommendations.map((p, pIdx) =>
        pIdx === idx ? { ...p, id: `rec-${Date.now()}-${pIdx}`, ...patch } : { ...p, id: `rec-${Date.now()}-${pIdx}` }
      );
      onChange({ ...data, recommendations: baseList });
    } else {
      onChange({
        ...data,
        recommendations: (recommendations || []).map((r, rIdx) =>
          rIdx === idx ? { ...r, ...patch } : r
        ),
      });
    }
  };

  return (
    <div
      ref={previewRef}
      id="preview-target"
      data-au-orig-id="export-youtube-watch"
      style={{
        width: isDesktop ? '720px' : '390px',
        borderRadius: isDesktop ? '16px' : 'var(--preview-corner-radius, 0px)',
      }}
      className={`
        relative
        ${
          isDesktop
            ? 'w-[720px] min-w-[720px] max-w-[720px]'
            : `w-[390px] min-w-[390px] max-w-[390px] ${getMobileAspectClass()}`
        }
        shrink-0
        mx-auto
        ${isDark ? 'bg-[#0F0F0F] text-white' : 'bg-white text-[#0F0F0F]'}
        flex
        flex-col
        overflow-hidden
        border-0
        outline-none
        shadow-2xl
        select-none
        font-sans
      `}
    >
      {/* B. VIDEO PLAYER */}
      <YouTubeWatchPlayer
        data={data}
        isId={isId}
        thumbnailUrl={thumbnailUrl}
        videoTitle={videoTitle}
        showPlayerControls={showPlayerControls}
        autoplayEnabled={autoplayEnabled}
        isCaptionsOn={isCaptionsOn}
        isPlaying={isPlaying}
        hasTimestamp={hasTimestamp}
        currentTime={currentTime}
        duration={duration}
        computedProgress={computedProgress}
        bufferedPercent={bufferedPercent}
        onChange={onChange}
      />

      {/* Lower Body Wrapper */}
      <div className={`flex-1 min-h-0 flex flex-col overflow-y-auto no-scrollbar ${isDark ? 'bg-[#0F0F0F]' : 'bg-white'}`}>
        {/* C. VIDEO INFORMATION */}
        <div className={`shrink-0 px-3.5 pt-3 pb-2.5 ${isDark ? 'bg-[#0F0F0F]' : 'bg-white'}`}>
          {/* 1. Video Title */}
          <h1
            className={`${
              isDesktop ? 'text-[19px]' : 'text-[16.5px]'
            } font-bold leading-[1.26] tracking-[-0.015em] break-words ${
              hasVideoTitle
                ? isDark
                  ? 'text-white'
                  : 'text-[#0F0F0F]'
                : isDark
                ? 'text-white/40'
                : 'text-black/40'
            }`}
          >
            <InlineEditableText
              multiline
              value={videoTitle}
              placeholder={isId ? 'Judul video...' : 'Video title...'}
              onSave={onChange ? (val) => onChange({ ...data, videoTitle: val }) : undefined}
            />
          </h1>

          {/* 2-5. Channel Handle, Subscribers, Views, Upload Time & More Button */}
          <div className={`mt-1.5 flex items-baseline flex-wrap gap-x-2 gap-y-0.5 text-[11.5px] leading-snug ${isDark ? 'text-[#AAAAAA]' : 'text-[#606060]'}`}>
            <span
              className={`font-medium ${
                hasHandle
                  ? isDark
                    ? 'text-[#CCCCCC]'
                    : 'text-[#0F0F0F]'
                  : isDark
                  ? 'text-[#717171]'
                  : 'text-neutral-500'
              }`}
            >
              <InlineEditableText
                value={channelHandle}
                prefix="@"
                stripPrefixOnEdit
                placeholder="username"
                emptyDisplay="@username"
                onSave={onChange ? (val) => onChange({ ...data, channelHandle: val.replace(/^@/, '') }) : undefined}
              />
            </span>
            {hasSubscribers && (
              <span>
                <InlineEditableText
                  value={subscriberCount}
                  placeholder={defaultSubscribersLabel}
                  onSave={onChange ? (val) => onChange({ ...data, subscriberCount: val }) : undefined}
                />
              </span>
            )}
            <span className={hasViews ? (isDark ? 'text-[#AAAAAA]' : 'text-[#606060]') : isDark ? 'text-[#717171]' : 'text-neutral-500'}>
              <InlineEditableText
                value={viewsCount}
                placeholder={defaultViewsLabel}
                onSave={onChange ? (val) => onChange({ ...data, viewsCount: val }) : undefined}
              />
            </span>
            <span className={hasUploadTime ? (isDark ? 'text-[#AAAAAA]' : 'text-[#606060]') : isDark ? 'text-[#717171]' : 'text-neutral-500'}>
              <InlineEditableText
                value={uploadTime}
                placeholder={defaultUploadTimeLabel}
                onSave={onChange ? (val) => onChange({ ...data, uploadTime: val }) : undefined}
              />
            </span>
            <button
              type="button"
              onPointerDown={stopCanvasPan}
              onMouseDown={stopCanvasPan}
              onClick={() => {
                if (onChange) {
                  onChange({ ...data, showDescriptionExpanded: !showDescriptionExpanded });
                }
              }}
              className={`no-drag font-semibold hover:underline cursor-pointer ml-auto whitespace-nowrap ${
                isDark ? 'text-white' : 'text-[#0F0F0F]'
              }`}
            >
              {(moreButtonText && moreButtonText.trim()) || defaultMoreLabel}
            </button>
          </div>

          {showDescriptionExpanded && (
            <div
              className={`mt-2 p-2.5 rounded-xl text-[11.5px] leading-relaxed break-words ${
                isDark ? 'bg-[#272727]/85' : 'bg-[#F2F2F2]'
              }`}
            >
              <InlineEditableText
                multiline
                value={description}
                placeholder={isId ? 'Deskripsi video akan tampil di sini...' : 'Video description will appear here...'}
                onSave={onChange ? (val) => onChange({ ...data, description: val }) : undefined}
                className={
                  description && description.trim() !== ''
                    ? isDark
                      ? 'text-white/90'
                      : 'text-[#0F0F0F]'
                    : isDark
                    ? 'text-white/40'
                    : 'text-black/40'
                }
              />
            </div>
          )}

          {/* 6, 7 & 8. Channel Avatar + Subscribe Button + Action Icons */}
          <YouTubeWatchActionRow
            data={data}
            isDesktop={isDesktop}
            isDark={isDark}
            isId={isId}
            avatarSrc={avatarSrc}
            normalizedHandle={normalizedHandle}
            channelHandle={channelHandle}
            hasHandle={hasHandle}
            subscriberCount={subscriberCount}
            defaultSubscribersLabel={defaultSubscribersLabel}
            isSubscribed={isSubscribed}
            subscribeLabel={subscribeLabel}
            isLiked={isLiked}
            isDisliked={isDisliked}
            likesCount={likesCount}
            hasLikes={hasLikes}
            shareLabel={shareLabel}
            defaultShareLabel={defaultShareLabel}
            remixLabel={remixLabel}
            onChange={onChange}
          />
        </div>

        {/* D. COMMENT PREVIEW CARD */}
        <YouTubeWatchCommentCard
          data={data}
          isDark={isDark}
          isId={isId}
          commentsHeading={commentsHeading}
          defaultCommentsHeading={defaultCommentsHeading}
          commentCount={commentCount}
          commentCarouselIndex={commentCarouselIndex}
          commenterSrc={commenterSrc}
          commenterName={commenterName}
          hasCommenterName={hasCommenterName}
          commentText={commentText}
          hasCommentText={hasCommentText}
          defaultCommentPlaceholder={defaultCommentPlaceholder}
          onChange={onChange}
        />

        {/* E. YOUTUBE VIDEO RECOMMENDATIONS FEED */}
        <div
          className={`flex-1 w-full border-t flex flex-col divide-y ${
            isDark
              ? 'bg-[#0F0F0F] border-white/[0.08] divide-white/[0.06]'
              : 'bg-white border-neutral-200 divide-neutral-200'
          }`}
        >
          {hasCustomRecommendations
            ? recommendations!.map((rec, idx) => (
                <YouTubeWatchRecommendationCard
                  key={rec.id || idx}
                  rec={rec}
                  idx={idx}
                  isPlaceholder={false}
                  isDark={isDark}
                  isId={isId}
                  defaultViewsLabel={defaultViewsLabel}
                  defaultUploadTimeLabel={defaultUploadTimeLabel}
                  canEdit={Boolean(onChange)}
                  onUpdateField={(patch) => handleUpdateRecField(idx, false, patch)}
                />
              ))
            : placeholderRecommendations.map((rec, idx) => (
                <YouTubeWatchRecommendationCard
                  key={rec.id || idx}
                  rec={rec}
                  idx={idx}
                  isPlaceholder={true}
                  isDark={isDark}
                  isId={isId}
                  defaultViewsLabel={defaultViewsLabel}
                  defaultUploadTimeLabel={defaultUploadTimeLabel}
                  canEdit={Boolean(onChange)}
                  onUpdateField={(patch) => handleUpdateRecField(idx, true, patch)}
                />
              ))}
        </div>
      </div>

      {/* Optional Watermark */}
      {showWatermark && watermarkText && (
        <div className="absolute bottom-3 left-0 right-0 text-center pointer-events-none z-30">
          <span className="text-[10.5px] font-medium text-neutral-400/70 tracking-wider">
            {watermarkText}
          </span>
        </div>
      )}
    </div>
  );
};
