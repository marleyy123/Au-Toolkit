import React, { useState } from 'react';
import { CharacterPreset, InstagramTheme } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { Search, Users, Palette, Plus, Trash2 } from 'lucide-react';

export interface InstagramSearchAccountItem {
  id: string;
  username: string;
  subtitle: string;
  avatar: string;
  verified?: boolean;
}

export interface InstagramSearchData {
  query: string;
  activeFilter?: 'top' | 'accounts' | 'audio' | 'tags' | 'places';
  recentSearches: InstagramSearchAccountItem[];
  exploreImages: string[];
  theme: 'light' | 'dark' | InstagramTheme;
  textScale?: number;
}

interface Props {
  data: InstagramSearchData;
  onChange: (updated: InstagramSearchData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const InstagramSearchForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'search' | 'results' | 'theme'>('search');
  const updateField = <K extends keyof InstagramSearchData>(key: K, value: InstagramSearchData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const results = data?.recentSearches || [];
  const addResult = () => {
    updateField('recentSearches', [
      ...results,
      { id: 'sr-' + Date.now(), username: '', subtitle: '', avatar: '', verified: false },
    ]);
  };
  const updateResult = (idx: number, patch: Partial<InstagramSearchAccountItem>) => {
    const next = [...results];
    next[idx] = { ...next[idx], ...patch };
    updateField('recentSearches', next);
  };
  const removeResult = (idx: number) => {
    updateField('recentSearches', results.filter((_, i) => i !== idx));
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
        onChange={(id) => setCat(id as 'search' | 'results' | 'theme')}
        tabs={[
          { id: 'search', label: 'Search Bar', icon: <Search className="w-3.5 h-3.5" /> },
          { id: 'results', label: 'Results', icon: <Users className="w-3.5 h-3.5" />, badge: results.length || undefined },
          { id: 'theme', label: 'Theme', icon: <Palette className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'search' && (
        <FormCategoryCard title="Search Query" icon={<Search className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Search Text</label>
            <input
              type="text"
              value={data?.query || ''}
              onChange={(e) => updateField('query', e.target.value)}
              placeholder="Search"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900"
            />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'results' && (
        <FormCategoryCard
          title="Search Results / Recent"
          icon={<Users className="w-4 h-4 text-purple-600" />}
          rightElement={
            <button
              type="button"
              onClick={addResult}
              className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add</span>
            </button>
          }
        >
          <div className="space-y-2.5">
            {results.map((item, idx) => (
              <div key={item.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={item.username}
                    onChange={(e) => updateResult(idx, { username: e.target.value })}
                    placeholder="username"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs"
                  />
                  <input
                    type="text"
                    value={item.subtitle}
                    onChange={(e) => updateResult(idx, { subtitle: e.target.value })}
                    placeholder="Display name / subtitle"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeResult(idx)}
                    className="p-1 text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <ImageUploader label="Avatar" value={item.avatar} onChange={(url) => updateResult(idx, { avatar: url })} cropShape="round" />
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      {cat === 'theme' && (
        <FormCategoryCard title="Theme" icon={<Palette className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-2">
            {(['light', 'dark'] as const).map((t) => {
              const safeCurrent = data?.theme === 'dark' ? 'dark' : 'light';
              return (
                <button
                  key={t}
                  type="button"
                  onClick={() => updateField('theme', t)}
                  className={`py-2 px-3 rounded-lg border text-xs font-bold capitalize cursor-pointer ${
                    safeCurrent === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
