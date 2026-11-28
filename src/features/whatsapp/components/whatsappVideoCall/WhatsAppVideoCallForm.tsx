import React, { useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { Video, Sliders } from 'lucide-react';

export interface WhatsAppVideoCallData {
  callerName: string;
  durationOrStatus: string;
  remoteVideoImage: string;
  selfVideoImage: string;
  isMuted?: boolean;
  isCameraOff?: boolean;
}

interface Props {
  data: WhatsAppVideoCallData;
  onChange: (updated: WhatsAppVideoCallData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const WhatsAppVideoCallForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'caller' | 'controls'>('caller');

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
        onChange={(id) => setCat(id as 'caller' | 'controls')}
        tabs={[
          { id: 'caller', label: 'Video Feeds', icon: <Video className="w-3.5 h-3.5" /> },
          { id: 'controls', label: 'Call Status', icon: <Sliders className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'caller' && (
        <FormCategoryCard title="Caller & Video Feeds" icon={<Video className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold block mb-1">Caller Name</label>
              <input
                type="text"
                value={data?.callerName || ''}
                onChange={(e) => onChange({ ...data, callerName: e.target.value })}
                placeholder="Alex"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Duration / Status</label>
              <input
                type="text"
                value={data?.durationOrStatus || ''}
                onChange={(e) => onChange({ ...data, durationOrStatus: e.target.value })}
                placeholder="04:21"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ImageUploader label="Remote Video" value={data?.remoteVideoImage || ''} onChange={(url) => onChange({ ...data, remoteVideoImage: url })} allow916 />
            <ImageUploader label="Self PiP Video" value={data?.selfVideoImage || ''} onChange={(url) => onChange({ ...data, selfVideoImage: url })} />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'controls' && (
        <FormCategoryCard title="Call Controls" icon={<Sliders className="w-4 h-4 text-purple-600" />}>
          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!data?.isMuted}
                onChange={(e) => onChange({ ...data, isMuted: e.target.checked })}
                className="accent-purple-600"
              />
              <span>Muted</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={!!data?.isCameraOff}
                onChange={(e) => onChange({ ...data, isCameraOff: e.target.checked })}
                className="accent-purple-600"
              />
              <span>Camera Off</span>
            </label>
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
