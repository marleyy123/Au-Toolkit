import React from 'react';
import { FileText, MessageSquare, Palette } from 'lucide-react';
import { TwitterPostData, CharacterPreset } from '../../../../types';
import { CharacterSelector, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { useLanguage } from '../../../../context/LanguageContext';
import { useTwitterForm } from './hooks/useTwitterForm';
import { TwitterPostTab } from './form/TwitterPostTab';
import { TwitterRepliesTab } from './form/TwitterRepliesTab';
import { TwitterMetaTab } from './form/TwitterMetaTab';

interface Props {
  data: TwitterPostData;
  onChange: (updated: TwitterPostData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const TwitterForm: React.FC<Props> = ({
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
    activeSection,
    setActiveSection,
    updateField,
    handleAddReply,
    handleUpdateReply,
    handleRemoveReply,
  } = useTwitterForm(data, onChange);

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
        activeTab={activeSection}
        onChange={(id) => setActiveSection(id as 'post' | 'replace' | 'meta')}
        tabs={[
          { id: 'post', label: isId ? 'Tweet' : 'Post', icon: <FileText className="w-3.5 h-3.5" /> },
          { id: 'replace', label: isId ? 'Balasan' : 'Replies', icon: <MessageSquare className="w-3.5 h-3.5" />, badge: (data.replies || []).length || undefined },
          { id: 'meta', label: isId ? 'Meta & Tema' : 'Meta & Theme', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeSection === 'post' && (
        <TwitterPostTab data={data} onChange={onChange} updateField={updateField} />
      )}

      {activeSection === 'meta' && (
        <TwitterMetaTab data={data} onChange={onChange} updateField={updateField} />
      )}

      {activeSection === 'replace' && (
        <TwitterRepliesTab
          data={data}
          updateField={updateField}
          handleAddReply={handleAddReply}
          handleUpdateReply={handleUpdateReply}
          handleRemoveReply={handleRemoveReply}
        />
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
