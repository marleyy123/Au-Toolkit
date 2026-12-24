import React from 'react';
import { TikTokDMData } from '../../../types';
import { User } from 'lucide-react';
import { TikTokVerifiedBadge } from '../../../components/Icons';
import { ResolvedTikTokDMTheme } from './TikTokDMIcons';

interface TikTokDMProfileCardProps {
  showProfileCard: boolean;
  isEmpty: boolean;
  theme: ResolvedTikTokDMTheme;
  isId: boolean;
  scaleFont: (px: number) => string;
  chatPartnerName: string;
  chatPartnerUsername: string;
  chatPartnerAvatar: string;
  groupAv1: string;
  isGroupChat: boolean;
  activeVerified: TikTokDMData['verified'];
  followingCount: string;
  followersCount: string;
  likesCount: string;
  profileSubtitle: string;
}

export const TikTokDMProfileCard: React.FC<TikTokDMProfileCardProps> = ({
  showProfileCard,
  isEmpty,
  theme,
  isId,
  scaleFont,
  chatPartnerName,
  chatPartnerUsername,
  chatPartnerAvatar,
  groupAv1,
  isGroupChat,
  activeVerified,
  followingCount,
  followersCount,
  likesCount,
  profileSubtitle,
}) => {
  const { isDark, customSecTextColor, mutedText } = theme;

  return (
    <>
      {showProfileCard && (
        <div className="flex flex-col items-center justify-center text-center py-5 px-4 select-none">
          <div className="mb-2.5">
            <div
              className={`w-20 h-20 rounded-full overflow-hidden flex items-center justify-center border ${
                isDark ? 'bg-neutral-900 border-neutral-800' : 'bg-neutral-100 border-neutral-200'
              }`}
            >
              {groupAv1 || chatPartnerAvatar ? (
                <img
                  src={groupAv1 || chatPartnerAvatar}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-8 h-8 opacity-45" />
              )}
            </div>
          </div>
          <div className="flex items-center justify-center gap-1">
            <span style={{ fontSize: scaleFont(16) }} className="font-bold tracking-tight">
              {chatPartnerName ||
                (isGroupChat
                  ? isId
                    ? 'Nama Grup'
                    : 'Group Name'
                  : isId
                  ? 'Nama Akun'
                  : 'Account Name')}
            </span>
            {activeVerified && activeVerified !== 'none' && (
              <TikTokVerifiedBadge className="w-3.5 h-3.5 shrink-0" />
            )}
          </div>
          {!isGroupChat && chatPartnerUsername && (
            <span
              style={{ color: customSecTextColor, fontSize: scaleFont(12) }}
              className={!customSecTextColor ? mutedText : ''}
            >
              @{chatPartnerUsername.replace(/^@+/, '')}
            </span>
          )}
          <span
            style={{ color: customSecTextColor, fontSize: scaleFont(12) }}
            className={`mt-1 ${!customSecTextColor ? mutedText : ''}`}
          >
            {followingCount || '184'} {isId ? 'Mengikuti' : 'Following'} ·{' '}
            {followersCount || '12.4K'} {isId ? 'Pengikut' : 'Followers'} ·{' '}
            {likesCount || '185K'} {isId ? 'Suka' : 'Likes'}
          </span>
          <p
            style={{ color: customSecTextColor, fontSize: scaleFont(11.5) }}
            className={`mt-1 max-w-[260px] ${!customSecTextColor ? mutedText : ''}`}
          >
            {profileSubtitle?.trim() ||
              (isId ? 'Anda saling mengikuti di TikTok' : 'You follow each other on TikTok')}
          </p>
          <button
            type="button"
            style={{ fontSize: scaleFont(12.5) }}
            className={`mt-3 px-4 py-1.5 rounded-lg font-semibold ${
              isDark ? 'bg-[#262629] text-white' : 'bg-[#F1F1F2] text-[#161823]'
            }`}
          >
            {isId ? 'Lihat profil' : 'View profile'}
          </button>
        </div>
      )}

      {isEmpty && !showProfileCard && (
        <div className="h-full min-h-[180px] flex flex-col items-center justify-center text-center px-4">
          <div
            className={`w-14 h-14 rounded-full flex items-center justify-center mb-2 border ${
              isDark
                ? 'bg-neutral-900 border-neutral-800 text-neutral-500'
                : 'bg-neutral-100 border-neutral-200 text-neutral-400'
            }`}
          >
            {chatPartnerAvatar ? (
              <img
                src={chatPartnerAvatar}
                alt=""
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              <User className="w-7 h-7 opacity-50" />
            )}
          </div>
          <p className="text-[14px] font-bold">
            {chatPartnerName?.trim() || (isId ? 'Nama Akun' : 'Account Name')}
          </p>
          {chatPartnerUsername && (
            <p className={`text-[12px] ${mutedText}`}>
              {chatPartnerUsername.startsWith('@')
                ? chatPartnerUsername
                : `@${chatPartnerUsername}`}
            </p>
          )}
          <p className={`text-[11.5px] mt-1.5 max-w-[230px] ${mutedText}`}>
            {isId
              ? 'Ketik di bawah atau gunakan panel editor untuk membuat pesan masuk & keluar.'
              : 'Type below or use the editor panel to compose incoming & outgoing messages.'}
          </p>
        </div>
      )}
    </>
  );
};

