import React from 'react';
import { PushNotificationData } from '../../../../types';
import { useLanguage } from '../../../../context/LanguageContext';
import { getBackgroundStyle, getBannerThemeClasses } from './pushNotificationHelpers';
import { PushNotificationBannerCard } from './PushNotificationBannerCard';
import { PushNotificationMusicCard } from './PushNotificationMusicCard';

interface Props {
  data: PushNotificationData;
  previewRef?: React.RefObject<HTMLDivElement>;
  onChange?: (updated: PushNotificationData) => void;
}

export const PushNotificationPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const { language } = useLanguage();

  const {
    notificationMode = 'banner',
    showMusicPlayer = false,
    musicTitle = '',
    musicArtist = '',
    musicAlbumCoverUrl = '',
    musicCover = '',
    musicCurrentTime = '',
    musicRemainingTime = '',
    musicProgressPercent = 43,
    musicIsPlaying = true,
    musicShowWaveform = true,
    musicWaveformColor = '#D6A84A',
    musicCardTheme = 'light',
    musicShowBannerBelow = false,
    senderName = '',
    messageText = '',
    timestamp = '',
    avatarUrl = '',
    platform = 'whatsapp',
    appName,
    theme = 'glass-light',
    customBgColor,
    customTextColor,
    showAppIconBadge = true,
    showTimestamp = true,
    aspectRatio = 'auto',
    customWallpaperUrl,
    notificationStackCount = 1,
    additionalNotifications = [],
    fontStyle = 'default',
    fontWeight = 'normal',
    customFontName,
    customFontUrl,
  } = (data || {}) as any;

  const bannerTheme = getBannerThemeClasses(theme);
  const shouldShowAppName = data?.showAppName !== false;

  const updateBannerField = (bannerIdx: number, patch: Record<string, any>) => {
    if (!onChange) return;
    if (bannerIdx === 0) {
      onChange({ ...data, ...patch });
      return;
    }
    const stackIdx = bannerIdx - 1;
    const currentStack = [...(additionalNotifications || [])];
    const defaults = {
      id: `notif-${bannerIdx + 1}`,
      senderName: '',
      messageText: '',
      timestamp: '',
      avatarUrl: '',
      platform,
    };
    while (currentStack.length <= stackIdx) {
      currentStack.push({ ...defaults });
    }
    currentStack[stackIdx] = { ...defaults, ...currentStack[stackIdx], ...patch };
    onChange({
      ...data,
      additionalNotifications: currentStack,
    });
  };

  const isMusicMode = notificationMode === 'music' || Boolean(showMusicPlayer) || platform === 'music';
  const showMessageBanners = !isMusicMode || Boolean(musicShowBannerBelow);

  const getContainerAspect = () => {
    switch (aspectRatio) {
      case '1:1':
        return 'aspect-square flex flex-col items-center justify-start px-4 pb-4';
      case '4:5':
        return 'aspect-[4/5] flex flex-col items-center justify-start px-4 pb-4';
      case '9:16':
        return 'aspect-[9/16] flex flex-col items-center justify-start px-4 pb-4';
      case 'auto':
      default:
        return 'min-h-[140px] flex flex-col items-center justify-start px-4 py-4';
    }
  };

  const bannerWidth = data?.bannerWidthPercent || 94;
  const verticalOffset =
    data?.verticalOffset !== undefined
      ? data.verticalOffset
      : aspectRatio === '9:16'
        ? 12
        : aspectRatio === '4:5'
          ? 8
          : aspectRatio === '1:1'
            ? 7
            : 4;

  const effectivePlatform = platform === 'music' ? 'whatsapp' : platform;

  const commonBannerProps = {
    language,
    fallbackPlatform: effectivePlatform,
    fallbackAppName: appName,
    shouldShowAppName,
    showAppIconBadge,
    showTimestamp,
    theme,
    customBgColor,
    customTextColor,
    bannerTheme,
    fontStyle,
    fontWeight,
    customFontName,
    customFontUrl,
    canEdit: Boolean(onChange),
    onUpdateField: updateBannerField,
  };

  return (
    <div
      ref={previewRef}
      id="preview-target"
      className={`w-[380px] min-w-[380px] max-w-[380px] shrink-0 mx-auto overflow-hidden shadow-2xl relative select-none flex flex-col transition-all ${getContainerAspect()}`}
      style={{
        ...getBackgroundStyle(customWallpaperUrl, isMusicMode ? 'music' : 'banner', musicCardTheme, theme),
        borderRadius: 'var(--preview-corner-radius, 24px)',
      }}
    >
      {customFontUrl && customFontName && (
        <style>{`
          @font-face {
            font-family: '${customFontName}';
            src: url('${customFontUrl}');
          }
        `}</style>
      )}

      <div
        className="w-full flex flex-col space-y-2.5 mx-auto transition-all"
        style={{
          width: `${bannerWidth}%`,
          maxWidth: '100%',
          marginTop: `${verticalOffset}%`,
        }}
      >
        {isMusicMode && (
          <PushNotificationMusicCard
            data={data}
            language={language}
            musicTitle={musicTitle}
            musicArtist={musicArtist}
            musicAlbumCoverUrl={musicAlbumCoverUrl || musicCover}
            musicCurrentTime={musicCurrentTime}
            musicRemainingTime={musicRemainingTime}
            musicProgressPercent={musicProgressPercent}
            musicIsPlaying={musicIsPlaying}
            musicShowWaveform={musicShowWaveform}
            musicWaveformColor={musicWaveformColor}
            musicCardTheme={musicCardTheme}
            fontStyle={fontStyle}
            customFontName={customFontName}
            customFontUrl={customFontUrl}
            onChange={onChange}
          />
        )}

        {showMessageBanners && (
          <>
            <PushNotificationBannerCard
              key={0}
              keyIndex={0}
              itemSender={senderName}
              itemMessage={messageText}
              itemTime={timestamp}
              itemAvatar={avatarUrl}
              itemPlat={effectivePlatform}
              itemAppName={appName}
              itemAvatarMode={data?.avatarMode}
              itemIconPlatform={data?.iconPlatform === 'music' ? 'whatsapp' : data?.iconPlatform}
              {...commonBannerProps}
            />

            {notificationStackCount >= 2 && (
              <PushNotificationBannerCard
                key={1}
                keyIndex={1}
                itemSender={additionalNotifications[0]?.senderName || ''}
                itemMessage={
                  additionalNotifications[0]?.messageText ||
                  (language === 'id' ? 'lagi dimana sekarang?' : 'where are you now?')
                }
                itemTime={additionalNotifications[0]?.timestamp || (language === 'id' ? '2 mnt lalu' : '2m ago')}
                itemAvatar={additionalNotifications[0]?.avatarUrl || ''}
                itemPlat={additionalNotifications[0]?.platform || effectivePlatform}
                itemAppName={additionalNotifications[0]?.appName}
                itemAvatarMode={additionalNotifications[0]?.avatarMode || data?.avatarMode}
                itemIconPlatform={
                  additionalNotifications[0]?.iconPlatform ||
                  additionalNotifications[0]?.platform ||
                  data?.iconPlatform ||
                  effectivePlatform
                }
                {...commonBannerProps}
              />
            )}

            {notificationStackCount >= 3 && (
              <PushNotificationBannerCard
                key={2}
                keyIndex={2}
                itemSender={additionalNotifications[1]?.senderName || ''}
                itemMessage={
                  additionalNotifications[1]?.messageText ||
                  (language === 'id' ? 'Cek ini deh! 🔥' : 'Check this out! 🔥')
                }
                itemTime={additionalNotifications[1]?.timestamp || (language === 'id' ? '5 mnt lalu' : '5m ago')}
                itemAvatar={additionalNotifications[1]?.avatarUrl || ''}
                itemPlat={additionalNotifications[1]?.platform || effectivePlatform}
                itemAppName={additionalNotifications[1]?.appName}
                itemAvatarMode={additionalNotifications[1]?.avatarMode || data?.avatarMode}
                itemIconPlatform={
                  additionalNotifications[1]?.iconPlatform ||
                  additionalNotifications[1]?.platform ||
                  data?.iconPlatform ||
                  effectivePlatform
                }
                {...commonBannerProps}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};
