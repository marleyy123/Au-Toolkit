import React from 'react';
import { User } from 'lucide-react';
import { NotificationAppPlatform } from '../../../../types';
import { renderIosEmojis } from '../../../../utils/emojiUtils';
import { getFontFamilyCss, getFontWeightNumber } from '../../../../components/FontSelectorDropdown';
import { InlineEditableText, stopCanvasDrag, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';
import { getPlatformMeta } from './pushNotificationHelpers';

interface PushNotificationBannerCardProps {
  keyIndex: number;
  language: string;
  itemSender: string;
  itemMessage: string;
  itemTime: string;
  itemAvatar: string;
  itemPlat: NotificationAppPlatform;
  itemAppName?: string;
  itemAvatarMode?: 'photo' | 'app-icon';
  itemIconPlatform?: NotificationAppPlatform;
  fallbackPlatform: NotificationAppPlatform;
  fallbackAppName?: string;
  shouldShowAppName: boolean;
  showAppIconBadge: boolean;
  showTimestamp: boolean;
  theme: string;
  customBgColor?: string;
  customTextColor?: string;
  bannerTheme: {
    bg: string;
    appNameColor: string;
    timeColor: string;
    senderColor: string;
    messageColor: string;
  };
  fontStyle: string;
  fontWeight: string;
  customFontName?: string;
  customFontUrl?: string;
  canEdit: boolean;
  onUpdateField: (bannerIdx: number, patch: Record<string, any>) => void;
}

export const PushNotificationBannerCard: React.FC<PushNotificationBannerCardProps> = ({
  keyIndex,
  language,
  itemSender,
  itemMessage,
  itemTime,
  itemAvatar,
  itemPlat,
  itemAppName,
  itemAvatarMode,
  itemIconPlatform,
  fallbackPlatform,
  fallbackAppName,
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
  canEdit,
  onUpdateField,
}) => {
  const effectivePlat = itemIconPlatform || itemPlat || fallbackPlatform || 'whatsapp';
  const meta = getPlatformMeta(effectivePlat);
  const displayAppName = (itemAppName !== undefined ? itemAppName : fallbackAppName) || '';
  const isAppIcon =
    itemAvatarMode === 'app-icon' ||
    !itemAvatar ||
    (typeof itemAvatar === 'string' && itemAvatar.trim() === '');

  const genericSenderFallback = language === 'id' ? 'Pengirim' : 'username';

  return (
    <div
      className={`w-full px-4 py-3.5 min-h-[76px] rounded-[24px] transition-all relative select-none flex items-center space-x-3.5 ${bannerTheme.bg}`}
      style={{
        backgroundColor: theme === 'custom' ? (customBgColor || '#FFFFFF') : undefined,
        color: theme === 'custom' ? (customTextColor || '#18181B') : undefined,
        fontFamily: getFontFamilyCss(fontStyle, customFontName, customFontUrl),
      }}
    >
      {/* Left Avatar Container or Full iOS App Squircle Icon (Uniform 44x44 across WA, IG, TikTok, X, LINE) */}
      <div
        onPointerDown={canEdit ? stopCanvasDrag : undefined}
        onMouseDown={canEdit ? stopCanvasDrag : undefined}
        onClick={(e) => {
          if (!canEdit) return;
          e.stopPropagation();
          triggerImageFilePicker((url) =>
            onUpdateField(keyIndex, { avatarUrl: url, avatarMode: 'photo' })
          );
        }}
        title={canEdit ? (language === 'id' ? 'Klik untuk upload foto pengirim' : 'Click to upload sender avatar') : undefined}
        className={`no-drag relative shrink-0 ${canEdit ? 'cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
      >
        {isAppIcon ? (
          <div className="shrink-0">
            {meta.fullIcon}
          </div>
        ) : (
          <div className="relative">
            <div
              className={`w-11 h-11 rounded-full overflow-hidden ${
                theme === 'glass-dark' || theme === 'solid-dark' ? 'bg-slate-700' : 'bg-slate-300'
              } flex items-center justify-center shadow-xs`}
            >
              {itemAvatar && typeof itemAvatar === 'string' && itemAvatar.trim() !== '' ? (
                <img
                  src={itemAvatar.trim()}
                  alt={itemSender || genericSenderFallback}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User
                  className={`w-5 h-5 ${
                    theme === 'glass-dark' || theme === 'solid-dark' ? 'text-slate-400' : 'text-slate-500'
                  }`}
                />
              )}
            </div>

            {showAppIconBadge && (
              <div
                className={`absolute -bottom-1 -right-1 w-[25px] h-[25px] rounded-[7.5px] flex items-center justify-center ${meta.badgeBg || ''} shadow-sm`}
                style={meta.badgeStyle}
              >
                {meta.icon}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right Content Column */}
      <div className="flex-1 min-w-0 flex flex-col justify-center">
        {shouldShowAppName ? (
          <>
            <div className="flex items-center justify-between leading-none mb-1">
              <InlineEditableText
                value={displayAppName}
                emptyDisplay={meta.defaultName}
                placeholder={meta.defaultName}
                onSave={canEdit ? (val) => onUpdateField(keyIndex, { appName: val }) : undefined}
                className={`text-[10.5px] font-extrabold tracking-wider uppercase truncate max-w-[170px] ${bannerTheme.appNameColor}`}
                inputClassName="text-[10.5px] font-extrabold uppercase"
              />

              {showTimestamp && (
                <InlineEditableText
                  value={itemTime}
                  emptyDisplay={language === 'id' ? 'sekarang' : 'now'}
                  placeholder={language === 'id' ? 'sekarang' : 'now'}
                  onSave={canEdit ? (val) => onUpdateField(keyIndex, { timestamp: val }) : undefined}
                  className={`text-[11.5px] font-medium ${bannerTheme.timeColor} shrink-0`}
                  inputClassName="text-[11.5px] w-14 text-right"
                />
              )}
            </div>

            <div
              className={`text-[14px] leading-tight truncate ${bannerTheme.senderColor}`}
              style={{
                fontWeight: getFontWeightNumber(fontWeight) > 600 ? 800 : 700,
              }}
            >
              <InlineEditableText
                value={itemSender}
                emptyDisplay={genericSenderFallback}
                placeholder={genericSenderFallback}
                onSave={canEdit ? (val) => onUpdateField(keyIndex, { senderName: val }) : undefined}
                inputClassName="text-[14px] font-bold"
                renderDisplay={(txt) => renderIosEmojis(txt)}
              />
            </div>
          </>
        ) : (
          <div className="flex items-center justify-between gap-2">
            <div
              className={`text-[14px] leading-tight truncate ${bannerTheme.senderColor}`}
              style={{
                fontWeight: getFontWeightNumber(fontWeight) > 600 ? 800 : 700,
              }}
            >
              <InlineEditableText
                value={itemSender}
                emptyDisplay={genericSenderFallback}
                placeholder={genericSenderFallback}
                onSave={canEdit ? (val) => onUpdateField(keyIndex, { senderName: val }) : undefined}
                inputClassName="text-[14px] font-bold"
                renderDisplay={(txt) => renderIosEmojis(txt)}
              />
            </div>

            {showTimestamp && (
              <InlineEditableText
                value={itemTime}
                emptyDisplay={language === 'id' ? 'sekarang' : 'now'}
                placeholder={language === 'id' ? 'sekarang' : 'now'}
                onSave={canEdit ? (val) => onUpdateField(keyIndex, { timestamp: val }) : undefined}
                className={`text-[11.5px] font-medium ${bannerTheme.timeColor} shrink-0 leading-none`}
                inputClassName="text-[11.5px] w-14 text-right"
              />
            )}
          </div>
        )}

        <div
          className={`text-[13.5px] leading-snug mt-0.5 break-words select-text ${bannerTheme.messageColor}`}
          style={{
            fontWeight: getFontWeightNumber(fontWeight),
          }}
        >
          <InlineEditableText
            multiline
            value={itemMessage}
            emptyDisplay={language === 'id' ? 'Halo' : 'Hello'}
            placeholder={language === 'id' ? 'Halo' : 'Hello'}
            onSave={canEdit ? (val) => onUpdateField(keyIndex, { messageText: val }) : undefined}
            inputClassName="text-[13.5px]"
            renderDisplay={(txt) => renderIosEmojis(txt)}
          />
        </div>
      </div>
    </div>
  );
};
