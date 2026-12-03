import React, { useState } from 'react';
import { BeRealData, CharacterPreset } from '../../types';
import { CharacterSelector, SaveProfileButton } from '../../components/FormControls';
import { FormSectionTabs } from '../../components/FormSectionUI';
import { useLanguage } from '../../context/LanguageContext';
import { Camera, Clock, Layout } from 'lucide-react';
import { BeRealPhotosTab } from './BeRealPhotosTab';
import { BeRealHeaderTab } from './BeRealHeaderTab';
import { BeRealLayoutTab } from './BeRealLayoutTab';

interface Props {
  data: BeRealData;
  onChange: (updated: BeRealData) => void;
  previewRef?: React.RefObject<HTMLDivElement>;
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
  characters,
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const safeData = data || ({} as BeRealData);
  const [activeTab, setActiveTab] = useState<'photos' | 'header' | 'layout'>('photos');
  const [friendInput, setFriendInput] = useState('');

  const updateField = <K extends keyof BeRealData>(field: K, value: BeRealData[K]) => {
    onChange({ ...safeData, [field]: value });
  };

  const updateFields = (patch: Partial<BeRealData>) => {
    onChange({ ...safeData, ...patch });
  };

  const addedFriends = Array.isArray(safeData.addedFriends) ? safeData.addedFriends : [];

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-100">
      {characters && onSelectCharacter && (
        <CharacterSelector
          characters={characters}
          activeCharacterId={activeCharacterId}
          onSaveCharacter={onSaveCharacter}
          onSelectCharacter={onSelectCharacter}
          onDeleteCharacter={onDeleteCharacter}
          onRenameCharacter={onRenameCharacter}
        />
      )}

      <FormSectionTabs
        activeTab={activeTab}
        onChange={(id) => setActiveTab(id as 'photos' | 'header' | 'layout')}
        tabs={[
          { id: 'photos', label: isId ? 'Foto & Crop' : 'Photos & Crop', icon: <Camera className="w-3.5 h-3.5" /> },
          { id: 'header', label: isId ? 'Timer & Musik' : 'Timer & Music', icon: <Clock className="w-3.5 h-3.5" /> },
          { id: 'layout', label: isId ? 'Audiens & Layout' : 'Audience & Layout', icon: <Layout className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeTab === 'photos' && (
        <BeRealPhotosTab
          safeData={safeData}
          isId={isId}
          updateField={updateField}
          updateFields={updateFields}
        />
      )}

      {activeTab === 'header' && (
        <BeRealHeaderTab
          safeData={safeData}
          isId={isId}
          updateField={updateField}
          updateFields={updateFields}
        />
      )}

      {activeTab === 'layout' && (
        <BeRealLayoutTab
          safeData={safeData}
          isId={isId}
          addedFriends={addedFriends}
          friendInput={friendInput}
          setFriendInput={setFriendInput}
          updateField={updateField}
          updateFields={updateFields}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};
