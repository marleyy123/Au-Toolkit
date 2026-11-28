import React, { useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { MessageSquare, Palette, Plus, Trash2 } from 'lucide-react';

export interface WhatsAppChatListItem {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unreadCount?: number;
  isPinned?: boolean;
  isMuted?: boolean;
  isRead?: boolean;
}

export interface WhatsAppChatListData {
  headerTitle: string;
  searchPlaceholder?: string;
  chats: WhatsAppChatListItem[];
  theme: 'light' | 'dark';
}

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
  const [cat, setCat] = useState<'chats' | 'theme'>('chats');
  const chats = data?.chats || [];

  const addChat = () => {
    onChange({
      ...data,
      chats: [
        ...chats,
        {
          id: 'wcl-' + Date.now(),
          name: `Contact ${chats.length + 1}`,
          avatar: '',
          lastMessage: 'Hey! Are you free tonight?',
          time: '10:42',
          unreadCount: 1,
        },
      ],
    });
  };

  const updateChat = (idx: number, patch: Partial<WhatsAppChatListItem>) => {
    const next = [...chats];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, chats: next });
  };

  const removeChat = (idx: number) => {
    onChange({ ...data, chats: chats.filter((_, i) => i !== idx) });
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
        onChange={(id) => setCat(id as 'chats' | 'theme')}
        tabs={[
          { id: 'chats', label: 'Chat List', icon: <MessageSquare className="w-3.5 h-3.5" />, badge: chats.length || undefined },
          { id: 'theme', label: 'Display', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'chats' && (
        <FormCategoryCard
          title="Conversations"
          icon={<MessageSquare className="w-4 h-4 text-purple-600" />}
          rightElement={
            <button
              type="button"
              onClick={addChat}
              className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Chat</span>
            </button>
          }
        >
          <div className="space-y-2.5">
            {chats.map((c, idx) => (
              <div key={c.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={c.name}
                    onChange={(e) => updateChat(idx, { name: e.target.value })}
                    placeholder="Contact Name"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={c.time}
                    onChange={(e) => updateChat(idx, { time: e.target.value })}
                    placeholder="10:42"
                    className="w-20 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs"
                  />
                  <input
                    type="number"
                    min={0}
                    value={c.unreadCount ?? 0}
                    onChange={(e) => updateChat(idx, { unreadCount: parseInt(e.target.value || '0', 10) })}
                    className="w-14 bg-white border border-slate-200 rounded-lg px-2 py-1 text-xs"
                    title="Unread count"
                  />
                  <button type="button" onClick={() => removeChat(idx)} className="p-1 text-rose-500 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={c.lastMessage}
                  onChange={(e) => updateChat(idx, { lastMessage: e.target.value })}
                  placeholder="Last message preview..."
                  className="w-full bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs"
                />
                <ImageUploader label="Avatar" value={c.avatar} onChange={(url) => updateChat(idx, { avatar: url })} cropShape="round" />
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      {cat === 'theme' && (
        <FormCategoryCard title="Theme & Header" icon={<Palette className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Header Title</label>
            <input
              type="text"
              value={data?.headerTitle || 'Chats'}
              onChange={(e) => onChange({ ...data, headerTitle: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(['light', 'dark'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ ...data, theme: t })}
                className={`py-2 rounded-lg border text-xs font-bold capitalize cursor-pointer ${
                  (data?.theme || 'dark') === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
