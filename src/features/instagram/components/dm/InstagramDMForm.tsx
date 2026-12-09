import React from 'react';
import { MessageSquare, Palette, Users } from 'lucide-react';
import { InstagramDMData, CharacterPreset } from '../../../../types';
import { CharacterSelector, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { useLanguage } from '../../../../context/LanguageContext';
import { useInstagramDMForm } from './hooks/useInstagramDMForm';
import { InstagramDMHeaderTab } from './form/InstagramDMHeaderTab';
import { InstagramDMThemeTab } from './form/InstagramDMThemeTab';
import { InstagramDMMessagesTab } from './form/InstagramDMMessagesTab';

interface Props {
  data: InstagramDMData;
  onChange: (data: InstagramDMData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const InstagramDMForm: React.FC<Props> = ({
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
  const { isId } = useLanguage();
  const {
    activeTab,
    setActiveTab,
    savedCustomThemes,
    newThemeName,
    setNewThemeName,
    saveSuccessMsg,
    updateField,
    handleSaveCustomTheme,
    handleDeleteCustomTheme,
    handleResetColors,
    handleApplyPresetTheme,
    handleToggleCustomTheme,
    handleAddMessageWithSender,
    handleUpdateMessage,
    handleDeleteMessage,
  } = useInstagramDMForm(data, onChange);

  const isCustomThemeActive = Boolean(data.useCustomTheme);

  return (
    <div className="space-y-6">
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
          {
            id: 'messages',
            label: isId ? 'Pesan' : 'Messages',
            icon: <MessageSquare className="w-3.5 h-3.5" />,
            badge: data.messages?.length || undefined,
          },
          {
            id: 'header',
            label: isId ? 'Profil & Mode' : 'Profile & Modes',
            icon: <Users className="w-3.5 h-3.5" />,
          },
          {
            id: 'theme',
            label: isId ? 'Tema & Tata Letak' : 'Theme & Layout',
            icon: <Palette className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'header' && (
        <InstagramDMHeaderTab
          data={data}
          onChange={onChange}
          updateField={updateField}
          isCustomThemeActive={isCustomThemeActive}
        />
      )}

      {activeTab === 'theme' && (
        <InstagramDMThemeTab
          data={data}
          updateField={updateField}
          isCustomThemeActive={isCustomThemeActive}
          savedCustomThemes={savedCustomThemes}
          newThemeName={newThemeName}
          setNewThemeName={setNewThemeName}
          saveSuccessMsg={saveSuccessMsg}
          handleSaveCustomTheme={handleSaveCustomTheme}
          handleDeleteCustomTheme={handleDeleteCustomTheme}
          handleResetColors={handleResetColors}
          handleApplyPresetTheme={handleApplyPresetTheme}
          handleToggleCustomTheme={handleToggleCustomTheme}
        />
      )}

      {activeTab === 'messages' && (
        <InstagramDMMessagesTab
          data={data}
          onChange={onChange}
          handleAddMessageWithSender={handleAddMessageWithSender}
          handleUpdateMessage={handleUpdateMessage}
          handleDeleteMessage={handleDeleteMessage}
        />
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
