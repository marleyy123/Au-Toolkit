import React, { useState } from 'react';
import { CharacterPreset } from '../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../components/FormSectionUI';
import { MessageCircle, User, Palette, Plus, Trash2 } from 'lucide-react';

export interface IMessageItem {
  id: string;
  sender: 'incoming' | 'outgoing';
  text: string;
  time?: string;
  isDelivered?: boolean;
  reaction?: string;
}

export interface IMessageData {
  contactName: string;
  contactAvatar: string;
  mode: 'imessage' | 'sms';
  theme: 'light' | 'dark';
  wallpaperImage?: string;
  inputText?: string;
  messages: IMessageItem[];
}

interface Props {
  data: IMessageData;
  onChange: (updated: IMessageData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const IMessageForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'messages' | 'contact' | 'theme'>('messages');
  const messages = data?.messages || [];

  const addMessage = (sender: 'incoming' | 'outgoing') => {
    onChange({
      ...data,
      messages: [
        ...messages,
        { id: 'im-' + Date.now(), sender, text: 'Hey there!', time: 'Today 10:42', isDelivered: true },
      ],
    });
  };

  const updateMsg = (idx: number, patch: Partial<IMessageItem>) => {
    const next = [...messages];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, messages: next });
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
        onChange={(id) => setCat(id as 'messages' | 'contact' | 'theme')}
        tabs={[
          { id: 'messages', label: 'Messages', icon: <MessageCircle className="w-3.5 h-3.5" />, badge: messages.length || undefined },
          { id: 'contact', label: 'Contact', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'theme', label: 'Theme & Wallpaper', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'contact' && (
        <FormCategoryCard title="Contact" icon={<User className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Contact Name</label>
            <input
              type="text"
              value={data?.contactName || ''}
              onChange={(e) => onChange({ ...data, contactName: e.target.value })}
              placeholder="Alex"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <ImageUploader label="Avatar" value={data?.contactAvatar || ''} onChange={(url) => onChange({ ...data, contactAvatar: url })} cropShape="round" />
        </FormCategoryCard>
      )}

      {cat === 'messages' && (
        <FormCategoryCard
          title="Messages"
          icon={<MessageCircle className="w-4 h-4 text-purple-600" />}
          rightElement={
            <div className="flex gap-1.5">
              <button type="button" onClick={() => addMessage('incoming')} className="px-2 py-1 rounded-lg bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1 cursor-pointer">
                <Plus className="w-3 h-3" /> You
              </button>
              <button type="button" onClick={() => addMessage('outgoing')} className="px-2 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer">
                <Plus className="w-3 h-3" /> Me
              </button>
            </div>
          }
        >
          <div className="space-y-2">
            {messages.map((m, idx) => (
              <div key={m.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => updateMsg(idx, { sender: m.sender === 'outgoing' ? 'incoming' : 'outgoing' })}
                    className={`px-2 py-0.5 rounded text-[11px] font-bold cursor-pointer ${
                      m.sender === 'outgoing' ? 'bg-sky-500 text-white' : 'bg-slate-300 text-slate-800'
                    }`}
                  >
                    {m.sender === 'outgoing' ? 'Me (Right)' : 'You (Left)'}
                  </button>
                  <input
                    type="text"
                    value={m.time || ''}
                    onChange={(e) => updateMsg(idx, { time: e.target.value })}
                    placeholder="10:42"
                    className="w-24 bg-white border border-slate-200 rounded px-2 py-0.5 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => onChange({ ...data, messages: messages.filter((_, i) => i !== idx) })}
                    className="p-1 text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={m.text}
                  onChange={(e) => updateMsg(idx, { text: e.target.value })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-xs"
                />
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      {cat === 'theme' && (
        <FormCategoryCard title="Theme & Mode" icon={<Palette className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-2">
            {(['imessage', 'sms'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => onChange({ ...data, mode: m })}
                className={`py-2 rounded-lg border text-xs font-bold uppercase cursor-pointer ${
                  (data?.mode || 'imessage') === m ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(['light', 'dark'] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => onChange({ ...data, theme: t })}
                className={`py-2 rounded-lg border text-xs font-bold capitalize cursor-pointer ${
                  (data?.theme || 'light') === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <ImageUploader label="Upload Wallpaper Foto" value={data?.wallpaperImage || ''} onChange={(url) => onChange({ ...data, wallpaperImage: url })} allow916 />
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
