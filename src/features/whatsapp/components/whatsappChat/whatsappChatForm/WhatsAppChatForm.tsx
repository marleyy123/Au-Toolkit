import React, { useState } from 'react';
import { WhatsAppChatData, CharacterPreset } from '../../../../../types';
import { CharacterSelector, SaveProfileButton } from '../../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../../components/FormSectionUI';
import { WhatsAppChatHeaderSettings } from './WhatsAppChatHeaderSettings';
import { WhatsAppChatThemeSettings } from './WhatsAppChatThemeSettings';
import { WhatsAppChatMessagesEditor } from './WhatsAppChatMessagesEditor';
import { MessageSquare, Palette, User } from 'lucide-react';
interface Props {
  data: WhatsAppChatData;
  onChange: (updated: WhatsAppChatData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const WhatsAppChatForm: React.FC<Props> = ({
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
  const [activeSection, setActiveSection] = useState<'messages' | 'header' | 'theme'>('messages');
  const messageCount = data.messages?.length || 0;

  return (
    <div className="space-y-4 text-slate-800">
      {/* Quick AU Character Presets */}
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
        onChange={(section) => setActiveSection(section as 'messages' | 'header' | 'theme')}
        tabs={[
          {
            id: 'messages',
            label: 'Chat',
            icon: <MessageSquare className="w-3.5 h-3.5" />,
            badge: messageCount || undefined,
          },
          {
            id: 'header',
            label: 'Profil & Header',
            icon: <User className="w-3.5 h-3.5" />,
          },
          {
            id: 'theme',
            label: 'Tema & Tata Letak',
            icon: <Palette className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeSection === 'header' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
          <WhatsAppChatHeaderSettings data={data} onChange={onChange} />
        </div>
      )}

      {activeSection === 'theme' && (
        <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
          <WhatsAppChatThemeSettings data={data} onChange={onChange} />
        </div>
      )}

      {activeSection === 'messages' && <WhatsAppChatMessagesEditor data={data} onChange={onChange} />}
      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
