import React, { useState } from 'react';
import {
  WhatsAppChatListData,
  WhatsAppChatListItem,
  CharacterPreset,
} from '../../../../types';
import {
  CharacterSelector,
  SaveProfileButton,
} from '../../../../components/FormControls';
import { useLanguage } from '../../../../context/LanguageContext';
import { MessageSquare, Palette, Search } from 'lucide-react';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { WhatsAppChatListChatsTab } from './WhatsAppChatListChatsTab';
import { WhatsAppChatListHeaderTab } from './WhatsAppChatListHeaderTab';
import { WhatsAppChatListThemeTab } from './WhatsAppChatListThemeTab';

export type { WhatsAppChatListData, WhatsAppChatListItem };

interface Props {
  data: WhatsAppChatListData;
  onChange: (updated: WhatsAppChatListData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

type ChatListTab = 'chats' | 'header' | 'theme';

export const WhatsAppChatListForm: React.FC<Props> = ({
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
  const { language } = useLanguage();
  const isId = language === 'id';

  const safeData = data || ({} as WhatsAppChatListData);
  const chats = Array.isArray(safeData.chats) ? safeData.chats : [];

  const [activeTab, setActiveTab] = useState<ChatListTab>('chats');
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    chats.forEach((c, idx) => {
      if (idx > 0) initial[c.id] = true;
    });
    return initial;
  });

  const updateField = <K extends keyof WhatsAppChatListData>(
    key: K,
    value: WhatsAppChatListData[K]
  ) => {
    const patch: Partial<WhatsAppChatListData> = { [key]: value };
    if (key === 'pageTitle') {
      patch.headerTitle = value as string;
    }
    onChange({
      ...safeData,
      ...patch,
    });
  };

  const handleUpdateChat = (
    chatId: string,
    patch: Partial<WhatsAppChatListItem>
  ) => {
    const updatedChats = chats.map((c) =>
      c.id === chatId ? { ...c, ...patch } : c
    );
    updateField('chats', updatedChats);
  };

  const handleAddChat = (isGroup: boolean) => {
    const newChat: WhatsAppChatListItem = {
      id: `wacl-${Date.now()}`,
      name: '',
      avatar: '',
      isGroup,
      lastSenderName: '',
      lastMessage: '',
      messageStatus: isGroup ? 'none' : 'read',
      isIncoming: isGroup,
      timestamp: '',
      unreadCount: undefined,
      isPinned: false,
      isFavorite: false,
      isMuted: false,
      isTyping: false,
    };
    const updated = [...chats, newChat];
    onChange({
      ...safeData,
      chats: updated,
    });
    setCollapsedIds((prev) => ({ ...prev, [newChat.id]: false }));
  };

  const handleRemoveChat = (chatId: string) => {
    const updated = chats.filter((c) => c.id !== chatId);
    onChange({
      ...safeData,
      chats: updated,
    });
  };

  const handleMoveChat = (index: number, direction: 'up' | 'down') => {
    const targetIdx = direction === 'up' ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= chats.length) return;
    const updated = [...chats];
    const [item] = updated.splice(index, 1);
    updated.splice(targetIdx, 0, item);
    updateField('chats', updated);
  };

  const handleReorderChats = (fromIndex: number, toIndex: number) => {
    const updated = [...chats];
    const [moved] = updated.splice(fromIndex, 1);
    updated.splice(toIndex, 0, moved);
    updateField('chats', updated);
  };

  const toggleAllCollapse = () => {
    const allCollapsed = chats.length > 0 && chats.every((c) => collapsedIds[c.id]);
    if (allCollapsed) {
      setCollapsedIds({});
    } else {
      const next: Record<string, boolean> = {};
      chats.forEach((c) => {
        next[c.id] = true;
      });
      setCollapsedIds(next);
    }
  };

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-100">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSaveCharacter={onSaveCharacter}
        onSelectCharacter={onSelectCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel="+ Add Folder"
      />

      <FormCategoryTabs<ChatListTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'chats',
            label: isId ? 'Daftar Chat' : 'Chats',
            icon: <MessageSquare className="w-3.5 h-3.5" />,
            count: chats.length || undefined,
          },
          {
            id: 'header',
            label: 'Header & Nav',
            icon: <Search className="w-3.5 h-3.5" />,
          },
          {
            id: 'theme',
            label: isId ? 'Tema & Warna' : 'Theme',
            icon: <Palette className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'chats' && (
        <WhatsAppChatListChatsTab
          chats={chats}
          isId={isId}
          onAddChat={handleAddChat}
          onUpdateChat={handleUpdateChat}
          onRemoveChat={handleRemoveChat}
          onMoveChat={handleMoveChat}
          onReorderChats={handleReorderChats}
          collapsedIds={collapsedIds}
          onToggleCollapse={(chatId) =>
            setCollapsedIds((prev) => ({ ...prev, [chatId]: !prev[chatId] }))
          }
          onToggleAllCollapse={toggleAllCollapse}
        />
      )}

      {activeTab === 'header' && (
        <WhatsAppChatListHeaderTab
          data={safeData}
          isId={isId}
          onUpdateField={updateField}
        />
      )}

      {activeTab === 'theme' && (
        <WhatsAppChatListThemeTab
          data={safeData}
          isId={isId}
          onChange={onChange}
          onUpdateField={updateField}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};
