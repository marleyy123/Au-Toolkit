import React, { useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { ListMusic, Music, Plus, Trash2 } from 'lucide-react';

export interface SpotifyTrackItem {
  id: string;
  title: string;
  artist: string;
  cover?: string;
  duration?: string;
}

export interface SpotifyPlaylistData {
  title: string;
  description: string;
  creatorName: string;
  coverImage: string;
  statsText: string;
  accentColor?: string;
  tracks: SpotifyTrackItem[];
}

interface Props {
  data: SpotifyPlaylistData;
  onChange: (updated: SpotifyPlaylistData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const SpotifyPlaylistForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'info' | 'tracks'>('info');
  const tracks = data?.tracks || [];

  const addTrack = () => {
    onChange({
      ...data,
      tracks: [...tracks, { id: 'sp-' + Date.now(), title: `Track ${tracks.length + 1}`, artist: 'Artist', duration: '3:24' }],
    });
  };

  const updateTrack = (idx: number, patch: Partial<SpotifyTrackItem>) => {
    const next = [...tracks];
    next[idx] = { ...next[idx], ...patch };
    onChange({ ...data, tracks: next });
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
        onChange={(id) => setCat(id as 'info' | 'tracks')}
        tabs={[
          { id: 'info', label: 'Playlist Info', icon: <ListMusic className="w-3.5 h-3.5" /> },
          { id: 'tracks', label: 'Tracks', icon: <Music className="w-3.5 h-3.5" />, badge: tracks.length || undefined },
        ]}
      />

      {cat === 'info' && (
        <FormCategoryCard title="Playlist Info" icon={<ListMusic className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold block mb-1">Playlist Title</label>
              <input
                type="text"
                value={data?.title || ''}
                onChange={(e) => onChange({ ...data, title: e.target.value })}
                placeholder="Late Night Drive"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Creator</label>
              <input
                type="text"
                value={data?.creatorName || ''}
                onChange={(e) => onChange({ ...data, creatorName: e.target.value })}
                placeholder="alex_au"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Description</label>
            <input
              type="text"
              value={data?.description || ''}
              onChange={(e) => onChange({ ...data, description: e.target.value })}
              placeholder="Songs for 2am thoughts..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Stats</label>
            <input
              type="text"
              value={data?.statsText || ''}
              onChange={(e) => onChange({ ...data, statsText: e.target.value })}
              placeholder="14 saves • 1h 12m"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <ImageUploader label="Playlist Cover" value={data?.coverImage || ''} onChange={(url) => onChange({ ...data, coverImage: url })} />
        </FormCategoryCard>
      )}

      {cat === 'tracks' && (
        <FormCategoryCard
          title="Tracks"
          icon={<Music className="w-4 h-4 text-purple-600" />}
          rightElement={
            <button type="button" onClick={addTrack} className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer">
              <Plus className="w-3.5 h-3.5" /> Add Track
            </button>
          }
        >
          <div className="space-y-2">
            {tracks.map((tr, idx) => (
              <div key={tr.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={tr.title}
                    onChange={(e) => updateTrack(idx, { title: e.target.value })}
                    placeholder="Song Title"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold"
                  />
                  <input
                    type="text"
                    value={tr.artist}
                    onChange={(e) => updateTrack(idx, { artist: e.target.value })}
                    placeholder="Artist"
                    className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs"
                  />
                  <button type="button" onClick={() => onChange({ ...data, tracks: tracks.filter((_, i) => i !== idx) })} className="p-1 text-rose-500 cursor-pointer">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
