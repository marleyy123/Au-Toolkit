import React from 'react';
import { InstagramDMData } from '../../../../../types';
import { IOSEmojiText } from '../../../../../utils/iosEmoji';
import { splitEmojiGraphemes } from '../../../../../utils/emojiUtils';
import { normalizeColor } from '../../../../../utils/colorUtils';
import { useLanguage } from '../../../../../context/LanguageContext';
import {
  InlineEditableText,
  stopCanvasDrag,
  triggerImageFilePicker,
} from '../../../../../components/InlinePreviewControls';
import { VerifiedBadge } from './InstagramDMIcons';

export const ProfileHeaderCard: React.FC<{
  data: InstagramDMData;
  isDark: boolean;
  onChange?: (data: InstagramDMData) => void;
}> = ({ data, isDark, onChange }) => {
  const { language } = useLanguage();
  const displayName = data.name || data.username || (language === 'id' ? 'Nama' : 'Name');
  const rawUser = data.username || '';
  const cleanUser = rawUser ? (rawUser.startsWith('@') ? rawUser.substring(1) : rawUser) : 'username';
  const followers = data.followersCount || '1.2K';
  const posts = data.postsCount || '42';
  const followersLabel = language === 'id' ? 'pengikut' : 'followers';
  const postsLabel = language === 'id' ? 'postingan' : 'posts';
  const defaultSubtitle =
    language === 'id'
      ? 'Anda tidak saling mengikuti di Instagram'
      : "You don't follow each other on Instagram";
  const statusLine = data.profileSubtitle || defaultSubtitle;
  const viewProfileBtn = language === 'id' ? 'Lihat profil' : 'View profile';

  const customTextColor =
    data.useCustomTheme && data.customTextColor ? normalizeColor(data.customTextColor) : undefined;

  const secondaryColorStyle =
    data.useCustomTheme && data.customSecondaryTextColor
      ? { color: normalizeColor(data.customSecondaryTextColor) }
      : undefined;

  return (
    <div className="flex flex-col items-center justify-center pt-6 pb-6 px-4 text-center select-none mb-2 w-full">
      <div className="relative mb-3">
        {data.isGroupChat && (data.groupAvatarLayout || 'double') === 'double' ? (
          <div className="relative w-20 h-20 select-none">
            <div
              onPointerDown={onChange ? stopCanvasDrag : undefined}
              onMouseDown={onChange ? stopCanvasDrag : undefined}
              onClick={(e) => {
                if (!onChange) return;
                e.stopPropagation();
                triggerImageFilePicker((url) => {
                  const av2 = data.groupAvatars?.[1] || '';
                  onChange({ ...data, groupAvatars: [url, av2], avatar: url });
                });
              }}
              style={{
                maskImage: 'radial-gradient(circle at 54px 54px, transparent 28.5px, black 29.5px)',
                WebkitMaskImage: 'radial-gradient(circle at 54px 54px, transparent 28.5px, black 29.5px)',
              }}
              className={`absolute top-0 left-0 w-[52px] h-[52px] rounded-full overflow-hidden flex items-center justify-center ${
                isDark ? 'bg-neutral-800' : 'bg-slate-200'
              } ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
            >
              {(data.groupAvatars?.[0] || data.avatar || '').trim() ? (
                <img src={data.groupAvatars?.[0] || data.avatar} alt={displayName} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-neutral-600 to-neutral-700 flex items-center justify-center text-neutral-200 font-bold text-lg">
                  <IOSEmojiText text={(splitEmojiGraphemes(displayName)[0] || 'G').toUpperCase()} />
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
                  const av1 = data.groupAvatars?.[0] || data.avatar || '';
                  onChange({ ...data, groupAvatars: [av1, url] });
                });
              }}
              className={`absolute bottom-0 right-0 z-10 w-[52px] h-[52px] rounded-full overflow-hidden flex items-center justify-center ${
                isDark ? 'bg-neutral-700' : 'bg-slate-300'
              } ${onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''}`}
            >
              {(data.groupAvatars?.[1] || '').trim() ? (
                <img src={data.groupAvatars?.[1]} alt="" className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full bg-gradient-to-tr from-neutral-500 to-neutral-600 flex items-center justify-center text-neutral-100 font-bold text-lg">
                  <svg className="w-6 h-6 fill-current opacity-85" viewBox="0 0 24 24">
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
            className={`w-20 h-20 rounded-full overflow-hidden ${
              isDark ? 'bg-neutral-800' : 'bg-slate-200'
            } flex items-center justify-center shrink-0 ${
              onChange ? 'no-drag cursor-pointer hover:opacity-85 transition-opacity' : ''
            }`}
          >
            {data.avatar && data.avatar.trim() !== '' ? (
              <img src={data.avatar} alt={displayName} className="w-full h-full object-cover block" />
            ) : (
              <div className="w-full h-full bg-gradient-to-tr from-neutral-700 to-neutral-800 flex items-center justify-center text-neutral-200 font-bold text-2xl">
                <IOSEmojiText text={(splitEmojiGraphemes(displayName)[0] || 'IG').toUpperCase()} />
              </div>
            )}
          </div>
        )}
        {data.isActiveNow !== false && !data.isGroupChat && (
          <div className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-500 z-10" />
        )}
      </div>

      <h2
        className={`text-[16px] font-bold tracking-tight flex items-center justify-center space-x-1 ${
          !data.useCustomTheme ? (isDark ? 'text-white' : 'text-slate-900') : ''
        }`}
        style={{ color: customTextColor }}
      >
        <InlineEditableText
          value={data.name || ''}
          emptyDisplay={displayName}
          placeholder={language === 'id' ? 'Nama' : 'Name'}
          onSave={onChange ? (val) => onChange({ ...data, name: val }) : undefined}
        />
        <VerifiedBadge type={data.verified} />
      </h2>

      {!data.isGroupChat && (
        <p
          className={`text-[12px] font-normal mt-0.5 ${!data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''}`}
          style={secondaryColorStyle}
        >
          <InlineEditableText
            value={rawUser ? cleanUser : ''}
            emptyDisplay="@username"
            placeholder="username"
            prefix="@"
            stripPrefixOnEdit
            onSave={onChange ? (val) => onChange({ ...data, username: val.replace(/^@+/, '') }) : undefined}
          />
        </p>
      )}

      <p
        className={`text-[12px] font-normal mt-0.5 ${!data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''}`}
        style={secondaryColorStyle}
      >
        Instagram
      </p>

      {!data.isGroupChat && (
        <>
          <p
            className={`text-[12px] font-normal mt-0.5 ${!data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''}`}
            style={secondaryColorStyle}
          >
            <IOSEmojiText text={`${followers} ${followersLabel} · ${posts} ${postsLabel}`} />
          </p>

          <p
            className={`text-[11.5px] mt-1 max-w-[280px] leading-snug ${!data.useCustomTheme ? (isDark ? 'text-neutral-400' : 'text-slate-500') : ''}`}
            style={secondaryColorStyle}
          >
            <IOSEmojiText text={statusLine} />
          </p>

          <button
            type="button"
            className={`mt-3.5 px-4 py-1.5 rounded-lg text-[12.5px] font-semibold transition-opacity cursor-pointer shadow-xs ${
              isDark
                ? 'bg-[#262626] text-white hover:bg-[#333333]'
                : 'bg-gray-200 text-slate-900 hover:bg-gray-300'
            }`}
          >
            {viewProfileBtn}
          </button>
        </>
      )}
    </div>
  );
};
