import React, { useState } from 'react';
import { DEFAULT_AVATAR } from '../../../../data/defaultTemplates';
import { TikTokCommentsData, TikTokCommentItem } from './TikTokCommentsForm';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import { renderEmojiText } from '../../../../utils/emojiUtils';
import { X, Heart, Send, Smile, AtSign } from 'lucide-react';

interface Props {
  data: TikTokCommentsData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (updated: TikTokCommentsData) => void;
}

export const TikTokCommentsPreview: React.FC<Props> = ({ data, previewRef, onChange }) => {
  const isDark = data?.theme === 'dark';
  const [draft, setDraft] = useState('');
  const comments = data?.comments?.length
    ? data.comments
    : [
        { id: '1', username: 'username_1', avatar: DEFAULT_AVATAR, text: 'Wait is this real?? 😭', time: '2m', likes: '412', isLiked: true },
        { id: '2', username: 'username_2', avatar: DEFAULT_AVATAR, text: 'Part 2 please!!', time: '10m', likes: '89', isLiked: false },
      ];

  const handleAddInlineComment = () => {
    if (!onChange || !draft.trim()) return;
    const next: TikTokCommentItem = {
      id: 'ttc-' + Date.now(),
      username: 'you',
      avatar: DEFAULT_AVATAR,
      text: draft.trim(),
      time: 'Just now',
      likes: '0',
      isLiked: false,
    };
    onChange({ ...data, comments: [...comments, next] });
    setDraft('');
  };

  return (
    <div
      ref={previewRef}
      id="export-tiktok-comments"
      className={`w-[380px] min-w-[380px] max-w-[380px] mx-auto font-sans select-none overflow-hidden flex flex-col ${
        isDark ? 'bg-[#121212] text-white' : 'bg-white text-neutral-900'
      }`}
      style={{ borderRadius: 'var(--preview-corner-radius, 0px)' }}
    >
      {/* Header */}
      <div className={`px-4 py-3 flex items-center justify-between border-b ${isDark ? 'border-white/10' : 'border-neutral-200'}`}>
        <div className="w-5" />
        <span className="text-[13px] font-bold">
          <InlineEditableText
            value={data?.totalComments ?? ''}
            emptyDisplay="comments"
            placeholder="comments"
            onChange={onChange ? (v) => onChange({ ...data, totalComments: v }) : undefined}
          />
        </span>
        <X className="w-5 h-5 opacity-75" />
      </div>

      {/* Comments List */}
      <div className="p-4 space-y-4 min-h-[300px]">
        {comments.map((cm, idx) => (
          <div key={cm.id || idx} className="flex items-start gap-3">
            <img src={cm.avatar || DEFAULT_AVATAR} alt="" className="w-9 h-9 rounded-full object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <div className={`text-[12px] font-semibold ${isDark ? 'text-neutral-400' : 'text-neutral-500'}`}>
                {renderEmojiText(cm.username || 'username')}
              </div>
              <div className="text-[13.5px] leading-snug mt-0.5">
                <InlineEditableText
                  value={cm.text}
                  emptyDisplay="Comment text..."
                  placeholder="Comment text..."
                  onChange={
                    onChange
                      ? (v) => {
                          const next = [...comments];
                          next[idx] = { ...next[idx], text: v };
                          onChange({ ...data, comments: next });
                        }
                      : undefined
                  }
                />
              </div>
              <div className={`text-[11px] mt-1 flex items-center gap-3 ${isDark ? 'text-neutral-500' : 'text-neutral-400'}`}>
                <span>{cm.time}</span>
                <span className="font-semibold">Reply</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (!onChange) return;
                const next = [...comments];
                next[idx] = { ...next[idx], isLiked: !next[idx].isLiked };
                onChange({ ...data, comments: next });
              }}
              className="flex flex-col items-center gap-0.5 pt-1 cursor-pointer shrink-0"
            >
              <Heart className={`w-4 h-4 ${cm.isLiked ? 'fill-rose-500 text-rose-500' : isDark ? 'text-neutral-400' : 'text-neutral-500'}`} />
              <span className="text-[11px] opacity-75">{cm.likes}</span>
            </button>
          </div>
        ))}
      </div>

      {/* Comment Input Bar */}
      <div className={`px-3 py-2.5 border-t flex items-center gap-2 ${isDark ? 'border-white/10 bg-[#181818]' : 'border-neutral-200 bg-neutral-50'}`}>
        <img src={DEFAULT_AVATAR} alt="" className="w-8 h-8 rounded-full object-cover shrink-0" />
        <div className={`flex-1 flex items-center gap-2 px-3 py-1.5 rounded-full ${isDark ? 'bg-white/10' : 'bg-neutral-200/70'}`}>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddInlineComment();
              }
            }}
            placeholder="Add comment..."
            className="flex-1 bg-transparent text-xs outline-none"
          />
          <AtSign className="w-4 h-4 opacity-60" />
          <Smile className="w-4 h-4 opacity-60" />
        </div>
        {draft.trim() && (
          <button
            type="button"
            onClick={handleAddInlineComment}
            className="w-8 h-8 rounded-full bg-rose-500 text-white flex items-center justify-center cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
