import React from 'react';
import { Repeat } from 'lucide-react';
import { InstagramVerifiedBadge } from '../../shared/InstagramIcons';
import { DEFAULT_AVATAR } from '../../../../../data/defaultTemplates';

interface Props {
  isRepost?: boolean;
  repostSizePercent?: number;
  repostUsername?: string;
  repostTimeAgo?: string;
  repostAvatar?: string;
  repostVerified?: string;
  repostMedia?: string;
  mediaImage?: string;
  repostCornerRadius?: number;
}

export const InstagramStoryRepostCard: React.FC<Props> = ({
  isRepost,
  repostSizePercent = 78,
  repostUsername = '',
  repostTimeAgo = '',
  repostAvatar = '',
  repostVerified = 'none',
  repostMedia = '',
  mediaImage = '',
  repostCornerRadius = 24,
}) => {
  if (!isRepost) return null;
  const sizePercent = Math.max(50, Math.min(100, Number(repostSizePercent ?? 78)));
  const isFull = sizePercent >= 100;
  const originalUser = repostUsername && repostUsername.trim() !== '' ? repostUsername : 'username';
  const originalTime = repostTimeAgo || '';
  const originalAvatarUrl = repostAvatar && repostAvatar.trim() !== '' ? repostAvatar : DEFAULT_AVATAR;
  const innerMedia = repostMedia || mediaImage;
  const repostRadius = typeof repostCornerRadius === 'number' ? Math.max(0, Math.min(48, repostCornerRadius)) : 24;

  if (isFull) {
    return (
      <div className="absolute inset-0 w-full h-full z-10 overflow-hidden pointer-events-none">
        {innerMedia && innerMedia.trim() !== '' ? (
          <img src={innerMedia} alt="Repost media" className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex flex-col items-center justify-center text-neutral-400 p-6 text-center">
            <Repeat className="w-10 h-10 mb-2 opacity-50" />
            <span className="text-xs font-semibold">Foto Cerita Layar Penuh (100%)</span>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="w-full h-full flex items-center justify-center pointer-events-none p-1.5">
      <div
        id="ig-repost-story-card"
        className="relative overflow-hidden bg-neutral-900 flex flex-col shrink-0 shadow-none pointer-events-auto"
        style={{
          width: `${sizePercent}%`,
          maxWidth: '100%',
          maxHeight: '100%',
          aspectRatio: '9 / 16',
          borderRadius: `${repostRadius}px`,
        }}
      >
        <div className="absolute inset-0 w-full h-full bg-neutral-950 flex items-center justify-center">
          {innerMedia && innerMedia.trim() !== '' ? (
            <img src={innerMedia} alt="Repost media" className="w-full h-full object-cover" />
          ) : (
            <div className="flex flex-col items-center justify-center text-neutral-400 p-6 text-center">
              <Repeat className="w-8 h-8 mb-2 opacity-50" />
              <span className="text-xs font-semibold">Foto Cerita 9:16</span>
            </div>
          )}
        </div>

        <div className="absolute top-0 left-0 right-0 px-3 py-2 flex items-center justify-between z-10">
          <div className="flex items-center space-x-2 min-w-0">
            <img
              src={originalAvatarUrl}
              alt={originalUser}
              className="w-6 h-6 rounded-full object-cover shrink-0"
            />
            <div className="flex items-center space-x-1 min-w-0">
              <span className="text-[12px] font-bold text-white tracking-tight truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {originalUser}
              </span>
              {repostVerified === 'ig-blue' && <InstagramVerifiedBadge className="w-3 h-3 shrink-0" />}
              {originalTime && originalTime.trim() !== '' && (
                <span className="text-[11px] text-white/80 ml-0.5 shrink-0 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                  {originalTime}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
