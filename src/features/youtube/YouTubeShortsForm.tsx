import React from 'react';
import { CharacterPreset } from '../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../components/FormControls';
import { FormCategoryCard } from '../../components/FormSectionUI';
import { Clapperboard } from 'lucide-react';

export interface YouTubeShortsData {
  channelHandle: string;
  avatar: string;
  videoImage: string;
  title: string;
  soundTitle: string;
  likesCount: string;
  commentsCount: string;
  isLiked?: boolean;
  isSubscribed?: boolean;
}

interface Props {
  data: YouTubeShortsData;
  onChange: (updated: YouTubeShortsData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const YouTubeShortsForm: React.FC<Props> = ({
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

      <FormCategoryCard title="YouTube Shorts" icon={<Clapperboard className="w-4 h-4 text-purple-600" />}>
        <div className="grid grid-cols-2 gap-2">
          <input type="text" value={data?.channelHandle || ''} onChange={(e) => onChange({ ...data, channelHandle: e.target.value })} placeholder="@alex_au" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
          <input type="text" value={data?.soundTitle || ''} onChange={(e) => onChange({ ...data, soundTitle: e.target.value })} placeholder="Original Sound" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
        </div>
        <textarea rows={2} value={data?.title || ''} onChange={(e) => onChange({ ...data, title: e.target.value })} placeholder="Shorts title..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs" />
        <div className="grid grid-cols-2 gap-3">
          <ImageUploader label="Avatar" value={data?.avatar || ''} onChange={(url) => onChange({ ...data, avatar: url })} cropShape="round" />
          <ImageUploader label="Shorts Frame" value={data?.videoImage || ''} onChange={(url) => onChange({ ...data, videoImage: url })} allow916 />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <input type="text" value={data?.likesCount || ''} onChange={(e) => onChange({ ...data, likesCount: e.target.value })} placeholder="82K" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
          <input type="text" value={data?.commentsCount || ''} onChange={(e) => onChange({ ...data, commentsCount: e.target.value })} placeholder="920" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
        </div>
      </FormCategoryCard>

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
