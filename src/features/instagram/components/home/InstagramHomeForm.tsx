import React, { useState } from 'react';
import { CharacterPreset, InstagramTheme, PreviewTextSize } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { Image as ImageIcon, CircleDot, Monitor, Plus, Trash2, Type } from 'lucide-react';

export interface InstagramHomeStoryItem {
  id: string;
  username: string;
  avatar: string;
  isLive?: boolean;
  isSeen?: boolean;
}

export interface InstagramHomeData {
  username: string;
  avatar: string;
  location?: string;
  postImage: string;
  caption: string;
  likesCount: string;
  commentsCount: string;
  timestamp: string;
  isLiked?: boolean;
  isSaved?: boolean;
  stories: InstagramHomeStoryItem[];
  theme: 'light' | 'dark' | InstagramTheme;
  previewTextSize?: PreviewTextSize;
  textScale?: number;
  showBottomNav?: boolean;
}

interface Props {
  data: InstagramHomeData;
  onChange: (updated: InstagramHomeData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const InstagramHomeForm: React.FC<Props> = ({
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
  const [activeCategory, setActiveCategory] = useState<'feed' | 'stories' | 'display'>('feed');

  const updateField = <K extends keyof InstagramHomeData>(key: K, value: InstagramHomeData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const stories = data?.stories || [];

  const addStory = () => {
    const next: InstagramHomeStoryItem = {
      id: 'st-' + Date.now(),
      username: '',
      avatar: '',
      isSeen: false,
    };
    updateField('stories', [...stories, next]);
  };

  const updateStory = (idx: number, patch: Partial<InstagramHomeStoryItem>) => {
    const next = [...stories];
    next[idx] = { ...next[idx], ...patch };
    updateField('stories', next);
  };

  const removeStory = (idx: number) => {
    updateField('stories', stories.filter((_, i) => i !== idx));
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
        activeTab={activeCategory}
        onChange={(id) => setActiveCategory(id as 'feed' | 'stories' | 'display')}
        tabs={[
          { id: 'feed', label: 'Feed Post', icon: <ImageIcon className="w-3.5 h-3.5" /> },
          { id: 'stories', label: 'Stories', icon: <CircleDot className="w-3.5 h-3.5" />, badge: stories.length || undefined },
          { id: 'display', label: 'Display', icon: <Monitor className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeCategory === 'feed' && (
        <FormCategoryCard title="Feed Post" icon={<ImageIcon className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold block mb-1">Username</label>
              <input
                type="text"
                value={data?.username || ''}
                onChange={(e) => updateField('username', e.target.value)}
                placeholder="username"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Location</label>
              <input
                type="text"
                value={data?.location || ''}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="Jakarta, Indonesia"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <ImageUploader label="Avatar" value={data?.avatar || ''} onChange={(url) => updateField('avatar', url)} cropShape="round" />
            <ImageUploader label="Feed Photo" value={data?.postImage || ''} onChange={(url) => updateField('postImage', url)} />
          </div>

          <div>
            <label className="text-xs font-semibold block mb-1">Caption</label>
            <textarea
              rows={2}
              value={data?.caption || ''}
              onChange={(e) => updateField('caption', e.target.value)}
              placeholder="Write a caption..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs font-semibold block mb-1">Likes</label>
              <input
                type="text"
                value={data?.likesCount || ''}
                onChange={(e) => updateField('likesCount', e.target.value)}
                placeholder="1,240"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Comments</label>
              <input
                type="text"
                value={data?.commentsCount || ''}
                onChange={(e) => updateField('commentsCount', e.target.value)}
                placeholder="48"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Time</label>
              <input
                type="text"
                value={data?.timestamp || ''}
                onChange={(e) => updateField('timestamp', e.target.value)}
                placeholder="2 hours ago"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900"
              />
            </div>
          </div>
        </FormCategoryCard>
      )}

      {activeCategory === 'stories' && (
        <FormCategoryCard
          title="Stories Tray"
          icon={<CircleDot className="w-4 h-4 text-purple-600" />}
          rightElement={
            <button
              type="button"
              onClick={addStory}
              className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Story</span>
            </button>
          }
        >
          <div className="space-y-2.5">
            {stories.map((st, idx) => (
              <div key={st.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <input
                    type="text"
                    value={st.username}
                    onChange={(e) => updateStory(idx, { username: e.target.value })}
                    placeholder="username"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-900"
                  />
                  <label className="flex items-center gap-1 text-[11px] font-semibold cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!st.isSeen}
                      onChange={(e) => updateStory(idx, { isSeen: e.target.checked })}
                      className="accent-purple-600"
                    />
                    <span>Seen</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => removeStory(idx)}
                    className="p-1 text-rose-500 hover:bg-rose-50 rounded cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <ImageUploader label="Story Avatar" value={st.avatar} onChange={(url) => updateStory(idx, { avatar: url })} cropShape="round" />
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      {activeCategory === 'display' && (
        <FormCategoryCard title="Display" icon={<Monitor className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1.5">Theme</label>
            <div className="grid grid-cols-2 gap-2">
              {([
                { id: 'light', label: 'Light' },
                { id: 'dark', label: 'Dark' },
              ] as const).map((tOpt) => {
                const safeCurrent = data?.theme === 'dark' ? 'dark' : 'light';
                return (
                  <button
                    key={tOpt.id}
                    type="button"
                    onClick={() => updateField('theme', tOpt.id)}
                    className={`py-2 px-3 rounded-lg border text-xs font-bold cursor-pointer ${
                      safeCurrent === tOpt.id
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    {tOpt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Comprehensive Font Size Scale */}
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold flex items-center gap-1.5">
                <Type className="w-3.5 h-3.5 text-purple-600" />
                <span>Overall Font Size</span>
              </label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">
                {data?.textScale ?? (data?.previewTextSize === 'sm' ? 90 : data?.previewTextSize === 'lg' ? 115 : data?.previewTextSize === 'xl' ? 130 : 100)}%
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {([
                { value: 'sm', scale: 90, label: 'Small' },
                { value: 'md', scale: 100, label: 'Normal' },
                { value: 'lg', scale: 115, label: 'Large' },
                { value: 'xl', scale: 130, label: 'XL' },
              ] as { value: PreviewTextSize; scale: number; label: string }[]).map((opt) => {
                const currentScale = data?.textScale ?? (data?.previewTextSize === 'sm' ? 90 : data?.previewTextSize === 'lg' ? 115 : data?.previewTextSize === 'xl' ? 130 : 100);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => onChange({ ...data, previewTextSize: opt.value, textScale: opt.scale })}
                    className={`py-1.5 px-2 rounded-lg border text-xs font-bold cursor-pointer ${
                      currentScale === opt.scale
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-slate-50 text-slate-600 border-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
            <input
              type="range"
              min={85}
              max={140}
              step={5}
              value={data?.textScale ?? (data?.previewTextSize === 'sm' ? 90 : data?.previewTextSize === 'lg' ? 115 : data?.previewTextSize === 'xl' ? 130 : 100)}
              onChange={(e) => onChange({ ...data, textScale: Number(e.target.value) })}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <label className="flex items-center gap-2 pt-2 cursor-pointer text-xs font-semibold">
            <input
              type="checkbox"
              checked={data?.showBottomNav !== false}
              onChange={(e) => updateField('showBottomNav', e.target.checked)}
              className="accent-purple-600"
            />
            <span>Show Bottom Navigation Bar</span>
          </label>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
