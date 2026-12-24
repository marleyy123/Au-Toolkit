import React from 'react';
import { InstagramDMData } from '../../../../../types';
import { IOSEmojiText } from '../../../../../utils/iosEmoji';
import { splitEmojiGraphemes } from '../../../../../utils/emojiUtils';
import { normalizeColor } from '../../../../../utils/colorUtils';
import { INSTAGRAM_DM_PRESETS } from '../../../../../data/instagramPresets';
import { useLanguage } from '../../../../../context/LanguageContext';
import {
  InlineEditableText,
  stopCanvasDrag,
  triggerImageFilePicker,
} from '../../../../../components/InlinePreviewControls';
import {
  ChevronLeftIcon,
  PhoneCallIcon,
  VerifiedBadge,
  VideoCamIcon,
} from './InstagramDMIcons';

export const InstagramDMHeader: React.FC<{
  data: InstagramDMData;
  isDark: boolean;
  onChange?: (data: InstagramDMData) => void;
}> = ({ data, isDark, onChange }) => {
  const { language } = useLanguage();
  const isGroup = Boolean(data.isGroupChat);
  const displayName = isGroup
    ? (data.name || (language === 'id' ? 'Nama Grup' : 'Group Name'))
    : (data.name || data.username || (language === 'id' ? 'Nama' : 'Name'));
  const cleanUsername = data.username ? (data.username.startsWith('@') ? data.username : `@${data.username}`) : '@username';
  const activeNowLabel = language === 'id' ? 'Sedang aktif' : 'Active now';
  const subtitleText = isGroup
    ? (data.groupMembers?.trim() || 'username, username, username')
    : (data.activeStatusText || (data.isActiveNow !== false ? activeNowLabel : cleanUsername));

  const isCustomActive = Boolean(data.useCustomTheme);
  const activePreset = data.activeThemePreset
    ? INSTAGRAM_DM_PRESETS.find((p) => p.id === data.activeThemePreset)
    : undefined;

  const customHeaderBg = isCustomActive && data.customHeaderBg ? normalizeColor(data.customHeaderBg) : undefined;
  const customHeaderTextColor = isCustomActive && data.customHeaderTextColor
    ? normalizeColor(data.customHeaderTextColor)
    : (isCustomActive && data.customTextColor ? normalizeColor(data.customTextColor) : (isDark ? '#ffffff' : '#000000'));
  const customIconColor = isCustomActive && data.customIconColor
    ? normalizeColor(data.customIconColor)
    : (isCustomActive && activePreset?.iconColor
        ? normalizeColor(activePreset.iconColor)
        : (isDark ? '#ffffff' : '#000000'));

  const secondaryColorStyle = isCustomActive && data.customSecondaryTextColor
    ? { color: normalizeColor(data.customSecondaryTextColor) }
    : (customHeaderTextColor ? { color: customHeaderTextColor, opacity: 0.75 } : undefined);

  const groupAv1 = (data.groupAvatars?.[0] || data.avatar || '').trim();
  const groupAv2 = (data.groupAvatars?.[1] || '').trim();

  return (
    <div
      style={{ backgroundColor: customHeaderBg }}
      className={`flex items-center justify-between px-3 py-2.5 shrink-0 overflow-x-hidden ${
        (!data.useCustomTheme || !data.customHeaderBg) &&
        (isDark ? 'bg-black text-white' : 'bg-white text-slate-900 border-b border-slate-100')
      } z-10 select-none`}
    >
      <div className="flex items-center space-x-2.5 min-w-0">
        <button
          type="button"
          className="p-0.5 hover:opacity-75 transition-opacity cursor-pointer"
          style={{ color: customIconColor }}
        >
          <ChevronLeftIcon />
        </button>

        <div className="flex items-center space-x-2.5 min-w-0">
          {isGroup && (data.groupAvatarLayout || 'double') !== 'single' ? (
            <div className="relative w-10 h-10 shrink-0 select-none">
              <div
                onPointerDown={onChange ? stopCanvasDrag : undefined}
                onMouseDown={onChange ? stopCanvasDrag : undefined}
                onClick={(e) => {
                  if (!onChange) return;
                  e.stopPropagation();
                  triggerImageFilePicker((url) => {
                    onChange({ ...data, groupAvatars: [url, groupAv2], avatar: url });
                  });
                }}
                style={{
                  maskImage: 'radial-gradient(circle at 27px 27px, transparent 15px, black 16px)',
                  WebkitMaskImage: 'radial-gradient(circle at 27px 27px, transparent 15px, black 16px)',
                }}
                className={`absolute top-0 left-0 w-[26px] h-[26px] rounded-full overflow-hidden flex items-center justify-center ${
                  isDark ? 'bg-neutral-800' : 'bg-slate-200'
                } ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
              >
                {groupAv1 ? (
                  <img src={groupAv1} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-neutral-600 to-neutral-700 flex items-center justify-center text-neutral-200 font-bold text-[10px]">
                    <svg className="w-3.5 h-3.5 fill-current opacity-80" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                )}
              </div>
              <div
                onPointerDown={onChange ? stopCanvasDrag : undefined}
                onMouseDown={onChange ? stopCanvasDrag : undefined}
                onClick={(e) => {
                  if (!onChange) return;
                  e.stopPropagation();
                  triggerImageFilePicker((url) => {
                    onChange({ ...data, groupAvatars: [groupAv1, url] });
                  });
                }}
                className={`absolute bottom-0 right-0 z-10 w-[26px] h-[26px] rounded-full overflow-hidden flex items-center justify-center ${
                  isDark ? 'bg-neutral-700' : 'bg-slate-300'
                } ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
              >
                {groupAv2 ? (
                  <img src={groupAv2} alt="" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-neutral-500 to-neutral-600 flex items-center justify-center text-neutral-100 font-bold text-[10px]">
                    <svg className="w-3.5 h-3.5 fill-current opacity-85" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                triggerImageFilePicker((url) => onChange({ ...data, avatar: url }));
              }}
              className={`relative shrink-0 ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
            >
              <div
                className={`w-9 h-9 rounded-full overflow-hidden ${
                  isDark ? 'bg-neutral-800' : 'bg-slate-200'
                } flex items-center justify-center`}
              >
                {data.avatar && data.avatar.trim() !== '' ? (
                  <img src={data.avatar} alt={displayName} className="w-full h-full object-cover block" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-tr from-neutral-700 to-neutral-800 flex items-center justify-center text-neutral-300 font-bold text-xs">
                    <IOSEmojiText
                      text={isGroup ? '👥' : (splitEmojiGraphemes(displayName)[0] || 'IG').toUpperCase()}
                    />
                  </div>
                )}
              </div>
              {!isGroup && data.isActiveNow !== false && (
                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-500 z-10" />
              )}
            </div>
          )}

          <div className="flex flex-col min-w-0 leading-tight">
            <div className="flex items-center space-x-1 min-w-0">
              <span className="text-[15px] font-bold tracking-tight truncate" style={{ color: customHeaderTextColor }}>
                <InlineEditableText
                  value={data.name || ''}
                  emptyDisplay={displayName}
                  placeholder={isGroup ? (language === 'id' ? 'Nama Grup' : 'Group Name') : (language === 'id' ? 'Nama' : 'Name')}
                  onSave={onChange ? (val) => onChange({ ...data, name: val }) : undefined}
                />
              </span>
              <VerifiedBadge type={data.verified} />
            </div>
            {subtitleText && (
              <span
                className={`text-[11px] font-normal tracking-tight leading-normal whitespace-normal ${
                  !data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''
                }`}
                style={secondaryColorStyle}
              >
                <InlineEditableText
                  value={isGroup ? (data.groupMembers || '') : (data.activeStatusText || '')}
                  emptyDisplay={subtitleText}
                  placeholder={isGroup ? 'username, username' : activeNowLabel}
                  onSave={
                    onChange
                      ? (val) =>
                          onChange(
                            isGroup ? { ...data, groupMembers: val } : { ...data, activeStatusText: val }
                          )
                      : undefined
                  }
                />
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Action Buttons — Solid Phone Icon + Video Camera Icon */}
      <div className="flex items-center space-x-4 shrink-0 pr-1" style={{ color: customIconColor }}>
        <button type="button" className="hover:opacity-70 transition-opacity cursor-pointer" title="Audio Call">
          <PhoneCallIcon />
        </button>
        <button type="button" className="hover:opacity-70 transition-opacity cursor-pointer" title="Video Call">
          <VideoCamIcon />
        </button>
      </div>
    </div>
  );
};
