import React, { useState } from 'react';
import {
  SpotifyPlaylistData,
  SpotifyPlaylistTrack,
  CharacterPreset,
} from '../../../../types';
import {
  CharacterSelector,
  SaveProfileButton,
} from '../../../../components/FormControls';
import { FormCategoryTabs } from '../../../../components/FormSectionUI';
import { useLanguage } from '../../../../context/LanguageContext';
import { Disc, Music2, Palette } from 'lucide-react';
import { SpotifyPlaylistSongsTab } from './SpotifyPlaylistSongsTab';
import { SpotifyPlaylistInfoTab } from './SpotifyPlaylistInfoTab';
import { SpotifyPlaylistDisplayTab } from './SpotifyPlaylistDisplayTab';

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

type PlaylistTab = 'songs' | 'info' | 'display';

export const SpotifyPlaylistForm: React.FC<Props> = ({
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
  const { language } = useLanguage();
  const isId = language === 'id';

  const safeData = data || ({} as SpotifyPlaylistData);
  const songs: SpotifyPlaylistTrack[] = Array.isArray(safeData.songs) && safeData.songs.length > 0
    ? safeData.songs
    : Array.isArray(safeData.tracks)
    ? safeData.tracks
    : [];

  const [activeTab, setActiveTab] = useState<PlaylistTab>('songs');
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    songs.forEach((s, idx) => {
      if (idx > 0) initial[s.id] = true;
    });
    return initial;
  });

  const updateField = <K extends keyof SpotifyPlaylistData>(
    field: K,
    value: SpotifyPlaylistData[K]
  ) => {
    onChange({
      ...safeData,
      theme: 'dark',
      [field]: value,
    });
  };

  const handleUpdateSong = (
    trackId: string,
    patch: Partial<SpotifyPlaylistTrack>
  ) => {
    const updatedSongs = songs.map((s) =>
      s.id === trackId ? { ...s, ...patch } : s
    );
    onChange({
      ...safeData,
      theme: 'dark',
      songs: updatedSongs,
      tracks: updatedSongs,
    });
  };

  const handleAddSong = () => {
    const newTrack: SpotifyPlaylistTrack = {
      id: `sp-track-${Date.now()}`,
      title: '',
      artist: '',
      coverUrl: '',
      duration: '',
      hasLyrics: true,
      isExplicit: false,
      isLiked: false,
    };
    const updated = [...songs, newTrack];
    onChange({
      ...safeData,
      theme: 'dark',
      songs: updated,
      tracks: updated,
      activeTrackId: safeData.activeTrackId || newTrack.id,
    });
    setCollapsedIds((prev) => ({ ...prev, [newTrack.id]: false }));
  };

  const handleDeleteSong = (trackId: string) => {
    const next = songs.filter((s) => s.id !== trackId);
    const nextActive =
      safeData.activeTrackId === trackId
        ? next[0]?.id || ''
        : safeData.activeTrackId;
    onChange({
      ...safeData,
      theme: 'dark',
      songs: next,
      tracks: next,
      activeTrackId: nextActive,
    });
  };

  const handleMoveSong = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= songs.length) return;
    const next = [...songs];
    const [item] = next.splice(index, 1);
    next.splice(target, 0, item);
    onChange({ ...safeData, theme: 'dark', songs: next, tracks: next });
  };

  const handleReorderSongs = (fromIndex: number, toIndex: number) => {
    const next = [...songs];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    onChange({ ...safeData, theme: 'dark', songs: next, tracks: next });
  };

  const toggleAllCollapse = () => {
    const allCollapsed = songs.length > 0 && songs.every((s) => Boolean(collapsedIds[s.id]));
    if (allCollapsed) {
      setCollapsedIds({});
    } else {
      const next: Record<string, boolean> = {};
      songs.forEach((s) => {
        next[s.id] = true;
      });
      setCollapsedIds(next);
    }
  };

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-100">
      {characters && characters.length > 0 && (
        <CharacterSelector
          characters={characters}
          activeCharacterId={activeCharacterId}
          onSelect={onSelectCharacter}
          onSaveCurrent={onSaveCharacter}
          onDeleteCharacter={onDeleteCharacter}
          onRenameCharacter={onRenameCharacter}
          addLabel="+ Add Folder"
        />
      )}

      <FormCategoryTabs<PlaylistTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'songs',
            label: 'Songs',
            icon: <Music2 className="w-3.5 h-3.5" />,
            count: songs.length || undefined,
          },
          {
            id: 'info',
            label: 'Playlist Info',
            icon: <Disc className="w-3.5 h-3.5" />,
          },
          {
            id: 'display',
            label: 'Layout & Theme',
            icon: <Palette className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'songs' && (
        <SpotifyPlaylistSongsTab
          data={safeData}
          songs={songs}
          isId={isId}
          collapsedIds={collapsedIds}
          onToggleCollapse={(trackId) =>
            setCollapsedIds((prev) => ({ ...prev, [trackId]: !prev[trackId] }))
          }
          onToggleAllCollapse={toggleAllCollapse}
          onAddSong={handleAddSong}
          onUpdateSong={handleUpdateSong}
          onDeleteSong={handleDeleteSong}
          onMoveSong={handleMoveSong}
          onReorderSongs={handleReorderSongs}
          onChange={(updated) => onChange({ ...updated, theme: 'dark' })}
          onUpdateField={updateField}
        />
      )}

      {activeTab === 'info' && (
        <SpotifyPlaylistInfoTab
          data={safeData}
          isId={isId}
          onChange={(updated) => onChange({ ...updated, theme: 'dark' })}
          onUpdateField={updateField}
        />
      )}

      {activeTab === 'display' && (
        <SpotifyPlaylistDisplayTab
          data={safeData}
          isId={isId}
          onChange={(updated) => onChange({ ...updated, theme: 'dark' })}
          onUpdateField={updateField}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSaveProfile={onSaveProfile} />}
    </div>
  );
};
