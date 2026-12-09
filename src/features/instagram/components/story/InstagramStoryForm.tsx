import React from 'react';
import { Image as ImageIcon, MessageCircle, Music, Sparkles } from 'lucide-react';
import { InstagramStoryData, CharacterPreset } from '../../../../types';
import { CharacterSelector, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { useLanguage } from '../../../../context/LanguageContext';
import { useInstagramStoryForm } from './hooks/useInstagramStoryForm';
import { InstagramStoryMediaTab } from './form/InstagramStoryMediaTab';
import { InstagramStoryMusicTab } from './form/InstagramStoryMusicTab';
import { InstagramStoryReplyTab } from './form/InstagramStoryReplyTab';
import { InstagramStoryStickersTab } from './form/InstagramStoryStickersTab';

interface Props {
  data: InstagramStoryData;
  onChange: (updated: InstagramStoryData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const InstagramStoryForm: React.FC<Props> = ({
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
  const { isId } = useLanguage();
  const {
    activeTab,
    setActiveTab,
    musicLinkInput,
    setMusicLinkInput,
    isImportingMusic,
    musicImportStatus,
    updateField,
    handleImportMusicFromLink,
  } = useInstagramStoryForm(data, onChange, isId);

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
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'story', label: isId ? 'Cerita & Media' : 'Story & Media', icon: <ImageIcon className="w-3.5 h-3.5" /> },
          { id: 'music', label: isId ? 'Musik (4 Tipe)' : 'Music (4 Types)', icon: <Music className="w-3.5 h-3.5" /> },
          { id: 'stickers', label: isId ? 'Stiker & Repost' : 'Stickers & Repost', icon: <Sparkles className="w-3.5 h-3.5" /> },
          { id: 'reply', label: isId ? 'Balasan & Tema' : 'Reply & Theme', icon: <MessageCircle className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeTab === 'story' && (
        <InstagramStoryMediaTab data={data} onChange={onChange} updateField={updateField} />
      )}

      {activeTab === 'music' && (
        <InstagramStoryMusicTab
          data={data}
          onChange={onChange}
          updateField={updateField}
          musicLinkInput={musicLinkInput}
          setMusicLinkInput={setMusicLinkInput}
          isImportingMusic={isImportingMusic}
          musicImportStatus={musicImportStatus}
          handleImportMusicFromLink={handleImportMusicFromLink}
        />
      )}

      {activeTab === 'reply' && (
        <InstagramStoryReplyTab data={data} updateField={updateField} />
      )}

      {activeTab === 'stickers' && (
        <InstagramStoryStickersTab data={data} updateField={updateField} />
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
