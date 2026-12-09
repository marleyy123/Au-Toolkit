import React, { useState } from 'react';
import {
  GripVertical,
  Heart,
  Monitor,
  Music2,
  Play,
  Plus,
  Smartphone,
  Video,
} from 'lucide-react';
import { SpotifyPlaylistData, SpotifyPlaylistTrack } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import {
  FormCollapseAllButton,
  FormListItemCard,
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SELECT_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../../components/FormSectionUI';
import { FORM_TRACK_PLACEHOLDERS } from './spotifyPlaylistHelpers';

interface Props {
  data: SpotifyPlaylistData;
  songs: SpotifyPlaylistTrack[];
  isId: boolean;
  collapsedIds: Record<string, boolean>;
  onToggleCollapse: (trackId: string) => void;
  onToggleAllCollapse: () => void;
  onAddSong: () => void;
  onUpdateSong: (trackId: string, patch: Partial<SpotifyPlaylistTrack>) => void;
  onDeleteSong: (trackId: string) => void;
  onMoveSong: (index: number, delta: -1 | 1) => void;
  onReorderSongs: (fromIndex: number, toIndex: number) => void;
  onChange: (updated: SpotifyPlaylistData) => void;
  onUpdateField: <K extends keyof SpotifyPlaylistData>(
    field: K,
    value: SpotifyPlaylistData[K]
  ) => void;
}

export const SpotifyPlaylistSongsTab: React.FC<Props> = ({
  data,
  songs,
  isId,
  collapsedIds,
  onToggleCollapse,
  onToggleAllCollapse,
  onAddSong,
  onUpdateSong,
  onDeleteSong,
  onMoveSong,
  onReorderSongs,
  onChange,
  onUpdateField,
}) => {
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const allCollapsed = songs.length > 0 && songs.every((s) => Boolean(collapsedIds[s.id]));
  const isMiniPlayerEnabled = data.showMiniPlayer !== false;
  const mediaType = data.nowPlayingMediaType || 'song';

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? `Daftar Lagu (${songs.length})` : `Song List (${songs.length})`}
        subtitle={
          isId
            ? 'Seret atau gunakan panah untuk mengatur urutan'
            : 'Drag or use arrows to reorder tracks'
        }
        icon={<Music2 className="w-3.5 h-3.5" />}
        rightSlot={
          <div className="flex items-center gap-1.5">
            {songs.length > 0 && (
              <FormCollapseAllButton
                allCollapsed={allCollapsed}
                onToggle={onToggleAllCollapse}
                isId={isId}
              />
            )}
            <button
              type="button"
              onClick={onAddSong}
              className="px-2.5 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isId ? 'Tambah Lagu' : 'Add Song'}</span>
            </button>
          </div>
        }
      >
        <div className="space-y-2.5">
          {songs.length === 0 ? (
            <div className="text-center py-6 border border-dashed border-slate-200 dark:border-slate-700 rounded-xl bg-slate-50 dark:bg-slate-800/40 text-xs text-slate-400">
              {isId
                ? 'Belum ada lagu. Klik "Tambah Lagu" untuk mulai.'
                : 'No tracks yet. Click "Add Song" to begin.'}
            </div>
          ) : (
            songs.map((track, idx) => {
              const isCollapsed = Boolean(collapsedIds[track.id]);
              const isActiveTrack = isMiniPlayerEnabled && data.activeTrackId === track.id;
              const placeholderTrack = FORM_TRACK_PLACEHOLDERS[idx] || {
                title: isId ? 'Judul Lagu' : 'Song Title',
                artist: isId ? 'Nama Artis' : 'Artist Name',
                duration: '3:40',
              };
              const displayTitle = track.title?.trim() || placeholderTrack.title;
              const displayArtist = track.artist?.trim() || placeholderTrack.artist;
              const displayDur = track.duration?.trim() || placeholderTrack.duration;
              const coverSrc = track.coverUrl || track.cover || '';

              return (
                <div
                  key={track.id}
                  draggable
                  onDragStart={() => setDraggedIdx(idx)}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={() => {
                    if (draggedIdx !== null && draggedIdx !== idx) {
                      onReorderSongs(draggedIdx, idx);
                    }
                    setDraggedIdx(null);
                  }}
                  onDragEnd={() => setDraggedIdx(null)}
                >
                  <FormListItemCard
                    index={idx}
                    total={songs.length}
                    isHighlighted={isActiveTrack}
                    isCollapsed={isCollapsed}
                    onToggleCollapse={() => onToggleCollapse(track.id)}
                    headerLeft={
                      <div className="flex items-center gap-2 min-w-0 flex-1">
                        <span className="text-slate-400 cursor-grab shrink-0">
                          <GripVertical className="w-3.5 h-3.5" />
                        </span>
                        <div className="w-7 h-7 rounded-none overflow-hidden bg-slate-200 dark:bg-slate-800 shrink-0">
                          {coverSrc ? (
                            <img src={coverSrc} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-slate-400">
                              <Music2 className="w-3.5 h-3.5" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            className={`text-xs font-bold truncate ${
                              isActiveTrack
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : track.title?.trim()
                                ? 'text-slate-900 dark:text-slate-100'
                                : 'text-slate-400 italic font-medium'
                            }`}
                          >
                            {displayTitle}
                          </p>
                          <p className="text-[10.5px] text-slate-400 dark:text-slate-500 truncate">
                            {displayArtist} • {displayDur}
                          </p>
                        </div>
                      </div>
                    }
                    extraActions={
                      <button
                        type="button"
                        onClick={() => {
                          if (isActiveTrack) {
                            onChange({
                              ...data,
                              showMiniPlayer: false,
                              isPlaying: false,
                            });
                          } else {
                            onChange({
                              ...data,
                              showMiniPlayer: true,
                              activeTrackId: track.id,
                              isPlaying: true,
                            });
                          }
                        }}
                        className={`p-1 rounded transition-colors cursor-pointer ${
                          isActiveTrack
                            ? 'bg-emerald-500 text-black'
                            : 'text-slate-400 hover:text-emerald-500'
                        }`}
                        title={
                          isActiveTrack
                            ? isId
                              ? 'Sedang Diputar (klik untuk nonaktifkan)'
                              : 'Now Playing (click to turn off)'
                            : isId
                              ? 'Jadikan Sedang Diputar'
                              : 'Set Now Playing'
                        }
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                      </button>
                    }
                    onMoveUp={() => onMoveSong(idx, -1)}
                    onMoveDown={() => onMoveSong(idx, 1)}
                    onDelete={() => onDeleteSong(track.id)}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className={FORM_LABEL_CLS}>
                          {isId ? 'Judul Lagu' : 'Song Title'}
                        </label>
                        <input
                          type="text"
                          value={track.title || ''}
                          onChange={(e) => onUpdateSong(track.id, { title: e.target.value })}
                          placeholder={placeholderTrack.title}
                          className={FORM_INPUT_CLS}
                        />
                      </div>
                      <div>
                        <label className={FORM_LABEL_CLS}>
                          {isId ? 'Nama Artis' : 'Artist Name'}
                        </label>
                        <input
                          type="text"
                          value={track.artist || ''}
                          onChange={(e) => onUpdateSong(track.id, { artist: e.target.value })}
                          placeholder={placeholderTrack.artist}
                          className={FORM_INPUT_CLS}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 items-end">
                      <div>
                        <label className={FORM_LABEL_CLS}>
                          {isId ? 'Durasi' : 'Duration'}
                        </label>
                        <input
                          type="text"
                          value={track.duration || ''}
                          onChange={(e) => onUpdateSong(track.id, { duration: e.target.value })}
                          placeholder={placeholderTrack.duration}
                          className={`${FORM_INPUT_CLS} font-mono tabular-nums`}
                        />
                      </div>

                      <label className={FORM_TOGGLE_CHIP_CLS}>
                        <input
                          type="checkbox"
                          checked={Boolean(track.hasLyrics)}
                          onChange={(e) => onUpdateSong(track.id, { hasLyrics: e.target.checked })}
                          className="accent-purple-600"
                        />
                        <span>LYRICS</span>
                      </label>

                      <label className={FORM_TOGGLE_CHIP_CLS}>
                        <input
                          type="checkbox"
                          checked={Boolean(track.isExplicit)}
                          onChange={(e) => onUpdateSong(track.id, { isExplicit: e.target.checked })}
                          className="accent-purple-600"
                        />
                        <span>Explicit (E)</span>
                      </label>
                    </div>

                    <div className="flex flex-wrap gap-4">
                      <label className={FORM_TOGGLE_CHIP_CLS}>
                        <input
                          type="checkbox"
                          checked={Boolean(track.isLiked)}
                          onChange={(e) => onUpdateSong(track.id, { isLiked: e.target.checked })}
                          className="accent-emerald-500"
                        />
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            track.isLiked ? 'fill-emerald-500 text-emerald-500' : 'text-slate-400'
                          }`}
                        />
                        <span>{isId ? 'Lagu Disukai (Liked)' : 'Liked Track'}</span>
                      </label>

                      <label className={FORM_TOGGLE_CHIP_CLS}>
                        <input
                          type="checkbox"
                          checked={Boolean(track.isVideo)}
                          onChange={(e) => onUpdateSong(track.id, { isVideo: e.target.checked })}
                          className="accent-purple-600"
                        />
                        <Video className="w-3.5 h-3.5 text-purple-500" />
                        <span>{isId ? 'Video Musik' : 'Music Video'}</span>
                      </label>
                    </div>

                    <ImageUploader
                      label={isId ? 'Cover Album Lagu' : 'Album Art'}
                      value={coverSrc}
                      onChange={(url) => onUpdateSong(track.id, { coverUrl: url, cover: url })}
                      aspectHint="1:1"
                      cropShape="rect"
                      forceAspect={1}
                    />
                  </FormListItemCard>
                </div>
              );
            })
          )}
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Now Playing Mini Player' : 'Now Playing Mini Player'}
        icon={<Smartphone className="w-3.5 h-3.5" />}
        rightSlot={
          <span
            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
              isMiniPlayerEnabled
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
            }`}
          >
            {isMiniPlayerEnabled ? (isId ? 'Aktif' : 'On') : isId ? 'Nonaktif' : 'Off'}
          </span>
        }
      >
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={isMiniPlayerEnabled}
            onChange={(e) => {
              const enabled = e.target.checked;
              onChange({
                ...data,
                showMiniPlayer: enabled,
                isPlaying: enabled ? (data.isPlaying ?? true) : false,
              });
            }}
            className="accent-emerald-500 rounded cursor-pointer"
          />
          <span>
            {isId ? 'Aktifkan Now Playing Mini Player' : 'Enable Now Playing Mini Player'}
          </span>
        </label>

        <div className={`space-y-3 transition-opacity ${isMiniPlayerEnabled ? 'opacity-100' : 'opacity-45 pointer-events-none select-none'}`}>
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Lagu / Video Sedang Diputar' : 'Active Track'}
            </label>
            <select
              value={data.activeTrackId || ''}
              onChange={(e) => onUpdateField('activeTrackId', e.target.value)}
              disabled={!isMiniPlayerEnabled}
              className={FORM_SELECT_CLS}
            >
              {songs.map((s, idx) => {
                const ph = FORM_TRACK_PLACEHOLDERS[idx] || {
                  title: isId ? 'Judul Lagu' : 'Song Title',
                  artist: isId ? 'Nama Artis' : 'Artist Name',
                };
                return (
                  <option key={s.id} value={s.id}>
                    {s.title?.trim() || ph.title} — {s.artist?.trim() || ph.artist}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={!isMiniPlayerEnabled}
              onClick={() => onUpdateField('nowPlayingMediaType', 'song')}
              className={`py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                mediaType === 'song'
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Music2 className="w-3.5 h-3.5" />
              <span>{isId ? 'Now Playing: Lagu' : 'Now Playing: Song'}</span>
            </button>
            <button
              type="button"
              disabled={!isMiniPlayerEnabled}
              onClick={() => onUpdateField('nowPlayingMediaType', 'video')}
              className={`py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                mediaType === 'video'
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>{isId ? 'Now Playing: Video' : 'Now Playing: Video'}</span>
            </button>
          </div>

          <div className="space-y-2">
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Output Device (Perangkat)' : 'Output Device'}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                disabled={!isMiniPlayerEnabled}
                onClick={() => onUpdateField('deviceName', 'iPhone')}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  (data.deviceName || (data.layoutMode === 'desktop' ? 'iPhone' : 'Desktop')).toLowerCase() ===
                  'iphone'
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>iPhone</span>
              </button>
              <button
                type="button"
                disabled={!isMiniPlayerEnabled}
                onClick={() => onUpdateField('deviceName', 'Desktop')}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                  (data.deviceName || (data.layoutMode === 'desktop' ? 'iPhone' : 'Desktop')).toLowerCase() ===
                  'desktop'
                    ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
            </div>
            <input
              type="text"
              disabled={!isMiniPlayerEnabled}
              value={data.deviceName ?? ''}
              onChange={(e) => onUpdateField('deviceName', e.target.value)}
              placeholder={data.layoutMode === 'desktop' ? 'iPhone' : 'Desktop'}
              className={FORM_INPUT_CLS}
            />
          </div>

          <div>
            <div className="flex justify-between items-center text-xs mb-1">
              <span className="font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Progress Mini Player' : 'Mini Player Progress'}
              </span>
              <span className="font-bold text-purple-600 dark:text-purple-400 tabular-nums">
                {data.miniPlayerProgress ?? 38}%
              </span>
            </div>
            <input
              type="range"
              disabled={!isMiniPlayerEnabled}
              min={0}
              max={100}
              value={data.miniPlayerProgress ?? 38}
              onChange={(e) =>
                onUpdateField('miniPlayerProgress', parseInt(e.target.value, 10))
              }
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>
      </FormSectionCard>
    </div>
  );
};
