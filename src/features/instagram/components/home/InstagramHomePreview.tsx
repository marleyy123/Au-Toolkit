import React from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { getInstagramThemeStyle } from '../../instagramThemes';
import { InstagramHomeData } from './InstagramHomeForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal, PlusSquare, Home, Search, Clapperboard, User } from 'lucide-react';

interface Props {
  data: InstagramHomeData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: InstagramHomeData) => void;
}

export const InstagramHomePreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const safeTheme = data?.theme === 'dark' ? 'dark' : 'light';
  const igTheme = getInstagramThemeStyle(safeTheme);
  const textSizeClass = 'text-[13.5px]';

  const updateField = <K extends keyof InstagramHomeData>(key: K, value: InstagramHomeData[K]) => {
    if (onChange) onChange({ ...data, [key]: value });
  };

  const stories = data?.stories?.length
    ? data.stories
    : [
        { id: '1', username: 'Your story', avatar: data?.avatar || DEFAULT_AVATAR, isSeen: true },
        { id: '2', username: 'story_1', avatar: DEFAULT_AVATAR, isSeen: false },
        { id: '3', username: 'story_2', avatar: DEFAULT_AVATAR, isSeen: false },
        { id: '4', username: 'story_3', avatar: DEFAULT_AVATAR, isSeen: false },
      ];

  const hasLikes = Boolean(data?.likesCount && data.likesCount.trim() !== '');
  const hasComments = Boolean(data?.commentsCount && data.commentsCount.trim() !== '');

  return (
    <div
      ref={previewRef}
      id="export-ig-home"
      className={`w-[390px] min-w-[390px] max-w-[390px] mx-auto font-sans select-none overflow-hidden ${igTheme.bgClass} ${igTheme.textClass}`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Top Header */}
      <div className={`px-4 py-3 flex items-center justify-between border-b ${igTheme.borderClass}`}>
        <span className="text-[21px] font-bold tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
          Instagram
        </span>
        <div className="flex items-center gap-4">
          <Heart className="w-6 h-6" />
          <Send className="w-6 h-6" />
        </div>
      </div>

      {/* Stories Tray */}
      <div className={`px-3 py-3 flex items-center gap-3 overflow-x-auto border-b ${igTheme.borderClass}`}>
        {stories.map((st, idx) => (
          <div key={st.id || idx} className="flex flex-col items-center gap-1 shrink-0 w-16">
            <div
              className={`w-16 h-16 rounded-full p-[2.5px] ${
                st.isSeen
                  ? 'bg-neutral-400/50'
                  : 'bg-gradient-to-tr from-amber-400 via-rose-500 to-fuchsia-600'
              }`}
            >
              <div className={`w-full h-full rounded-full p-[2px] ${igTheme.bgClass}`}>
                <img
                  src={st.avatar || DEFAULT_AVATAR}
                  alt={st.username || 'story'}
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
            </div>
            <span className="text-[11px] truncate w-full text-center">{st.username || 'username'}</span>
          </div>
        ))}
      </div>

      {/* Feed Post */}
      <div>
        <div className="px-3 py-2.5 flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0">
            <img src={data?.avatar || DEFAULT_AVATAR} alt="" className="w-8 h-8 rounded-full object-cover shrink-0" />
            <div className="min-w-0 leading-tight">
              <div className="text-[13px] font-bold truncate">
                <InlineEditableText
                  value={data?.username || ''}
                  placeholder="username"
                  onChange={onChange ? (v) => updateField('username', v) : undefined}
                />
              </div>
              {(data?.location || onChange) && (
                <div className={`text-[11px] truncate ${igTheme.subtextClass}`}>
                  <InlineEditableText
                    value={data?.location || ''}
                    placeholder="Add location"
                    onChange={onChange ? (v) => updateField('location', v) : undefined}
                  />
                </div>
              )}
            </div>
          </div>
          <MoreHorizontal className="w-5 h-5 shrink-0" />
        </div>

        {/* Media */}
        <div className="w-full aspect-square bg-neutral-900/20 overflow-hidden">
          {data?.postImage ? (
            <img src={data.postImage} alt="Post" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs opacity-50">
              Upload feed photo
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="px-3 pt-2.5 pb-1 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onChange && updateField('isLiked', !data?.isLiked)}
              className="cursor-pointer flex items-center gap-1.5"
            >
              <Heart className={`w-6 h-6 ${data?.isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
              {hasLikes && <span className="text-[13px] font-semibold">{data.likesCount}</span>}
            </button>
            <div className="flex items-center gap-1.5">
              <MessageCircle className="w-6 h-6" />
              {hasComments && <span className="text-[13px] font-semibold">{data.commentsCount}</span>}
            </div>
            <Send className="w-6 h-6" />
          </div>
          <button
            type="button"
            onClick={() => onChange && updateField('isSaved', !data?.isSaved)}
            className="cursor-pointer"
          >
            <Bookmark className={`w-6 h-6 ${data?.isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Caption & Time */}
        <div className={`px-3 pb-3 space-y-1 ${textSizeClass}`}>
          {hasLikes && (
            <div className="font-bold">
              <InlineEditableText
                value={data.likesCount}
                onChange={onChange ? (v) => updateField('likesCount', v) : undefined}
              />{' '}
              likes
            </div>
          )}
          <div>
            <span className="font-bold mr-1.5">{data?.username || 'username'}</span>
            <InlineEditableText
              value={data?.caption || ''}
              placeholder="Write a caption..."
              multiline
              onChange={onChange ? (v) => updateField('caption', v) : undefined}
            />
          </div>
          <div className={`text-[11px] uppercase ${igTheme.subtextClass}`}>
            <InlineEditableText
              value={data?.timestamp || '2 hours ago'}
              onChange={onChange ? (v) => updateField('timestamp', v) : undefined}
            />
          </div>
        </div>
      </div>

      {/* Bottom Nav */}
      {data?.showBottomNav !== false && (
        <div className={`px-6 py-2.5 border-t ${igTheme.borderClass} flex items-center justify-between`}>
          <Home className="w-6 h-6" />
          <Search className="w-6 h-6 opacity-75" />
          <PlusSquare className="w-6 h-6 opacity-75" />
          <Clapperboard className="w-6 h-6 opacity-75" />
          <User className="w-6 h-6 opacity-75" />
        </div>
      )}
    </div>
  );
};
