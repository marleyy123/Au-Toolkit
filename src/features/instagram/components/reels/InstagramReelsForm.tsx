import React, { useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { Clapperboard, Music, Sliders } from 'lucide-react';

export interface InstagramReelsData {
  username: string;
  avatar: string;
  videoImage: string;
  caption: string;
  audioTitle: string;
  likesCount: string;
  commentsCount: string;
  sharesCount: string;
  isLiked?: boolean;
  isFollowing?: boolean;
}

interface Props {
  data: InstagramReelsData;
  onChange: (updated: InstagramReelsData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const InstagramReelsForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'content' | 'audio' | 'stats'>('content');
  const updateField = <K extends keyof InstagramReelsData>(key: K, value: InstagramReelsData[K]) => {
    onChange({ ...data, [key]: value });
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
        onChange={(id) => setCat(id as 'content' | 'audio' | 'stats')}
        tabs={[
          { id: 'content', label: 'Reel & Media', icon: <Clapperboard className="w-3.5 h-3.5" /> },
          { id: 'audio', label: 'Audio', icon: <Music className="w-3.5 h-3.5" /> },
          { id: 'stats', label: 'Stats', icon: <Sliders className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'content' && (
        <FormCategoryCard title="Reel Content" icon={<Clapperboard className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Username</label>
            <input
              type="text"
              value={data?.username || ''}
              onChange={(e) => updateField('username', e.target.value)}
              placeholder="username"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ImageUploader label="Avatar" value={data?.avatar || ''} onChange={(url) => updateField('avatar', url)} cropShape="round" />
            <ImageUploader label="Reel Cover / Frame" value={data?.videoImage || ''} onChange={(url) => updateField('videoImage', url)} allow916 />
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Caption</label>
            <textarea
              rows={2}
              value={data?.caption || ''}
              onChange={(e) => updateField('caption', e.target.value)}
              placeholder="Reel caption..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs"
            />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'audio' && (
        <FormCategoryCard title="Audio Track" icon={<Music className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Audio Title</label>
            <input
              type="text"
              value={data?.audioTitle || ''}
              onChange={(e) => updateField('audioTitle', e.target.value)}
              placeholder="Original audio"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'stats' && (
        <FormCategoryCard title="Engagement Stats" icon={<Sliders className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs font-semibold block mb-1">Likes</label>
              <input
                type="text"
                value={data?.likesCount || ''}
                onChange={(e) => updateField('likesCount', e.target.value)}
                placeholder="24.5K"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Comments</label>
              <input
                type="text"
                value={data?.commentsCount || ''}
                onChange={(e) => updateField('commentsCount', e.target.value)}
                placeholder="412"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Shares</label>
              <input
                type="text"
                value={data?.sharesCount || ''}
                onChange={(e) => updateField('sharesCount', e.target.value)}
                placeholder="1.8K"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
