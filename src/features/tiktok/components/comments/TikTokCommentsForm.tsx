import React, { useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { MessageSquare, Palette, Plus, Trash2 } from 'lucide-react';

export interface TikTokCommentItem {
  id: string;
  username: string;
  avatar: string;
  text: string;
  time: string;
  likes: string;
  isLiked?: boolean;
  isCreator?: boolean;
}

export interface TikTokCommentsData {
  totalComments: string;
  comments: TikTokCommentItem[];
  theme: 'light' | 'dark';
}

interface Props {
  data: TikTokCommentsData;
  onChange: (updated: TikTokCommentsData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const TikTokCommentsForm: React.FC<Props> = ({
  data,
  onChange,
  characters = [],
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const [cat, setCat] = useState<'comments' | 'display'>('comments');
  const comments = data?.comments || [];

  const addComment = () => {
    onChange({
      ...data,
      comments: [
        ...comments,
        {
          id: 'ttc-' + Date.now(),
          username: `user_${comments.length + 1}`,
          avatar: '',
          text: 'OMG this is so good!!',
          time: '2m',
          likes: '124',
          isLiked: false,
        },
      ],
    });
  };

  const updateComment = (idx: number, patch: Partial<TikTokCommentItem>) => {
    const next = [...comments];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, comments: next });
  };

  const removeComment = (idx: number) => {
    onChange({ ...data, comments: comments.filter((_, i) => i !== idx) });
  };

  return (
    <div className="space-y-4 text-slate-800">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSelect={onSelectCharacter}
        onSaveCurrent={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel="+ Add Folder"
      />

      <FormCategoryTabs
        activeTab={cat}
        onChange={(id) => setCat(id as 'comments' | 'display')}
        tabs={[
          { id: 'comments', label: 'Comments', icon: <MessageSquare className="w-3.5 h-3.5" />, badge: comments.length || undefined },
          { id: 'display', label: 'Display', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'comments' && (
        <FormCategoryCard
          title="Video Comments"
          icon={<MessageSquare className="w-4 h-4 text-purple-600" />}
          rightElement={
            <button
              type="button"
              onClick={addComment}
              className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          }
        >
          <div className="space-y-2.5">
            {comments.map((cm, idx) => (
              <div key={cm.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cm.username}
                    onChange={(e) => updateComment(idx, { username: e.target.value })}
                    placeholder="username"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={cm.likes}
                    onChange={(e) => updateComment(idx, { likes: e.target.value })}
                    placeholder="124"
                    className="w-16 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs"
                  />
                  <button type="button" onClick={() => removeComment(idx)} className="p-1 text-rose-500 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={cm.text}
                  onChange={(e) => updateComment(idx, { text: e.target.value })}
                  placeholder="Comment text..."
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs"
                />
                <ImageUploader label="Avatar" value={cm.avatar} onChange={(url) => updateComment(idx, { avatar: url })} cropShape="round" />
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      {cat === 'display' && (
        <FormCategoryCard title="Display & Theme" icon={<Palette className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Total Comments Label</label>
            <input
              type="text"
              value={data?.totalComments || '1,248 comments'}
              onChange={(e) => onChange({ ...data, totalComments: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(['light', 'dark'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ ...data, theme: t })}
                className={`py-2 rounded-lg border text-xs font-bold capitalize cursor-pointer ${
                  (data?.theme || 'light') === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
