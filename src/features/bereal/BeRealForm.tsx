import React from 'react';
import { CharacterPreset } from '../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../components/FormControls';
import { FormCategoryCard } from '../../components/FormSectionUI';
import { Camera } from 'lucide-react';

export interface BeRealData {
  username: string;
  avatar: string;
  location: string;
  timeAgo: string;
  backCameraImage: string;
  frontCameraImage: string;
  caption: string;
  isLate?: boolean;
}

interface Props {
  data: BeRealData;
  onChange: (updated: BeRealData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const BeRealForm: React.FC<Props> = ({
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

      <FormCategoryCard title="BeReal Post" icon={<Camera className="w-4 h-4 text-purple-600" />}>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-xs font-semibold block mb-1">Username</label>
            <input
              type="text"
              value={data?.username || ''}
              onChange={(e) => onChange({ ...data, username: e.target.value })}
              placeholder="alex_au"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Location</label>
            <input
              type="text"
              value={data?.location || ''}
              onChange={(e) => onChange({ ...data, location: e.target.value })}
              placeholder="Jakarta"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Time</label>
            <input
              type="text"
              value={data?.timeAgo || ''}
              onChange={(e) => onChange({ ...data, timeAgo: e.target.value })}
              placeholder="2m late"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
            />
          </div>
        </div>

        <ImageUploader label="Avatar" value={data?.avatar || ''} onChange={(url) => onChange({ ...data, avatar: url })} cropShape="round" />
        <div className="grid grid-cols-2 gap-3">
          <ImageUploader label="Back Camera" value={data?.backCameraImage || ''} onChange={(url) => onChange({ ...data, backCameraImage: url })} />
          <ImageUploader label="Front Camera (Selfie)" value={data?.frontCameraImage || ''} onChange={(url) => onChange({ ...data, frontCameraImage: url })} />
        </div>

        <div>
          <label className="text-xs font-semibold block mb-1">Caption</label>
          <input
            type="text"
            value={data?.caption || ''}
            onChange={(e) => onChange({ ...data, caption: e.target.value })}
            placeholder="Add a caption..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
          />
        </div>
      </FormCategoryCard>

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
