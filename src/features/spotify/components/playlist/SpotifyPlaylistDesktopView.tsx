import React from 'react';
import {
  Check,
  Globe,
  Home,
  Library,
  Lock,
  Music2,
  Pause,
  Play,
  Plus,
  Search,
  Shuffle,
  Upload,
  User,
  UserPlus,
} from 'lucide-react';
import { SpotifyPlaylistData, SpotifyPlaylistTrack } from '../../../../types';
import { stopCanvasDrag, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';

interface Props {
  data: SpotifyPlaylistData;
  songs: SpotifyPlaylistTrack[];
  displayPlaylistTitle: string;
  displayDescription: string;
  displayCreatorName: string;
  totalDurationLabel: string;
  headerMiniMode: 'both' | 'header-only' | 'mini-only' | 'compact';
  isPip: boolean;
  isId: boolean;
  canEdit: boolean;
  editingField: 'title' | 'description' | 'creator' | null;
  onSetEditingField: (field: 'title' | 'description' | 'creator' | null) => void;
  onEmitUpdate: (patch: Partial<SpotifyPlaylistData>) => void;
  onTogglePlay: () => void;
  onOpenCollabModal: () => void;
  onOpenAddSongModal: () => void;
  onTriggerCoverUpload: () => void;
  renderTrackRow: (track: SpotifyPlaylistTrack, idx: number, compact?: boolean) => React.ReactNode;
}

export const SpotifyPlaylistDesktopView: React.FC<Props> = ({
  data,
  songs,
  displayPlaylistTitle,
  displayDescription,
  displayCreatorName,
  totalDurationLabel,
  headerMiniMode,
  isPip,
  isId,
  canEdit,
  editingField,
  onSetEditingField,
  onEmitUpdate,
  onTogglePlay,
  onOpenCollabModal,
  onOpenAddSongModal,
  onTriggerCoverUpload,
  renderTrackRow,
}) => {
  const navItems: { id: 'home' | 'search' | 'library'; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'search', label: 'Search' },
    { id: 'library', label: 'Your Library' },
  ];

  const renderNavIcon = (id: 'home' | 'search' | 'library', active: boolean) => {
    const cls = `w-5 h-5 ${active ? 'text-white stroke-[2.5]' : 'text-[#B3B3B3]'}`;
    if (id === 'home') return <Home className={cls} />;
    if (id === 'search') return <Search className={cls} />;
    return <Library className={cls} />;
  };

  const coverSrc = data.coverUrl || data.coverImage || '';
  const showFullHeader = headerMiniMode !== 'mini-only';

  return (
    <div className="relative z-10 flex-1 min-h-0 flex overflow-hidden">
      <aside className="w-[184px] shrink-0 border-r p-3 flex flex-col gap-2 bg-[#0A0A0A] border-white/5">
        <div className="space-y-1">
          {navItems.map((item) => {
            const active = (data.activeNavTab || 'library') === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onEmitUpdate({ activeNavTab: item.id })}
                className={`w-full flex items-center gap-3 px-2.5 py-2 rounded-lg text-[13px] font-bold transition-colors cursor-pointer ${
                  active ? 'bg-white/10 text-white' : 'text-[#B3B3B3] hover:text-white'
                }`}
              >
                {renderNavIcon(item.id, active)}
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-3 pt-3 border-t border-white/10">
          <p className="px-2.5 text-[10px] font-bold uppercase tracking-wider mb-2 text-[#B3B3B3]">
            {isId ? 'Playlist Aktif' : 'Current Playlist'}
          </p>
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-lg bg-white/[0.06]">
            <div className="w-9 h-9 rounded-none overflow-hidden shrink-0 bg-[#282828]">
              {coverSrc ? (
                <img
                  src={coverSrc}
                  alt={displayPlaylistTitle}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <Music2 className="w-4 h-4 text-[#727272]" />
                </div>
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold truncate text-[#1ED760]">{displayPlaylistTitle}</p>
              <p className="text-[10.5px] truncate text-[#B3B3B3]">{displayCreatorName}</p>
            </div>
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto scrollbar-none pb-4">
          {showFullHeader && (
            <div className="px-5 pt-4 pb-4 flex items-end gap-5">
              <div
                onClick={() => !isPip && onTriggerCoverUpload()}
                className="relative group w-32 h-32 rounded-none overflow-hidden shadow-2xl shrink-0 cursor-pointer bg-[#282828]"
              >
                {coverSrc ? (
                  <img
                    src={coverSrc}
                    alt={displayPlaylistTitle}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <Music2 className="w-10 h-10 text-[#727272]" />
                  </div>
                )}
                {!isPip && (
                  <div
                    data-html2canvas-ignore="true"
                    className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 transition-opacity text-white"
                  >
                    <Upload className="w-5 h-5 text-white" />
                    <span className="text-[10px] font-bold">
                      {isId ? 'Unggah Cover' : 'Upload Cover'}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0 space-y-1.5">
                <button
                  type="button"
                  onClick={() => onEmitUpdate({ isPublic: !data.isPublic })}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold cursor-pointer text-white/85 hover:text-white"
                >
                  {data.isPublic ? <Globe className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                  <span>
                    {data.isPublic
                      ? isId
                        ? 'Playlist publik'
                        : 'Public playlist'
                      : isId
                      ? 'Playlist privat'
                      : 'Private playlist'}
                  </span>
                </button>

                {editingField === 'title' ? (
                  <input
                    autoFocus
                    value={data.title || ''}
                    onChange={(e) => onEmitUpdate({ title: e.target.value })}
                    onBlur={() => onSetEditingField(null)}
                    onKeyDown={(e) => e.key === 'Enter' && onSetEditingField(null)}
                    placeholder={isId ? 'Malam & Hujan' : 'Midnight Vibes'}
                    className="w-full text-2xl font-extrabold bg-transparent border-b focus:outline-none border-white/60 text-white placeholder-white/40"
                  />
                ) : (
                  <h1
                    onClick={() => !isPip && onSetEditingField('title')}
                    className="text-2xl font-extrabold tracking-tight leading-tight cursor-pointer hover:underline text-white decoration-white/30"
                  >
                    {displayPlaylistTitle}
                  </h1>
                )}

                {editingField === 'description' ? (
                  <input
                    autoFocus
                    value={data.description || ''}
                    onChange={(e) => onEmitUpdate({ description: e.target.value })}
                    onBlur={() => onSetEditingField(null)}
                    onKeyDown={(e) => e.key === 'Enter' && onSetEditingField(null)}
                    placeholder={
                      isId ? 'Tambahkan deskripsi playlist...' : 'Add playlist description...'
                    }
                    className="w-full text-xs bg-transparent border-b focus:outline-none border-white/40 text-[#B3B3B3] placeholder-[#B3B3B3]/50"
                  />
                ) : (
                  <p
                    onClick={() => !isPip && onSetEditingField('description')}
                    className="text-xs line-clamp-2 cursor-pointer text-[#B3B3B3]"
                  >
                    {displayDescription}
                  </p>
                )}

                <div className="flex items-center gap-2 pt-0.5 text-xs">
                  <div
                    onPointerDown={!isPip && canEdit ? stopCanvasDrag : undefined}
                    onMouseDown={!isPip && canEdit ? stopCanvasDrag : undefined}
                    onClick={(e) => {
                      if (isPip || !canEdit) return;
                      e.stopPropagation();
                      triggerImageFilePicker((url) => onEmitUpdate({ creatorAvatar: url }));
                    }}
                    title={
                      !isPip && canEdit
                        ? isId
                          ? 'Klik untuk ganti foto kreator'
                          : 'Click to upload creator avatar'
                        : undefined
                    }
                    className={`no-drag w-5 h-5 rounded-full overflow-hidden bg-[#282828] shrink-0 flex items-center justify-center ${
                      !isPip && canEdit ? 'cursor-pointer hover:opacity-85' : ''
                    }`}
                  >
                    {data.creatorAvatar ? (
                      <img
                        src={data.creatorAvatar}
                        alt={displayCreatorName}
                        className="w-full h-full object-cover pointer-events-none"
                        referrerPolicy="no-referrer"
                        crossOrigin="anonymous"
                      />
                    ) : (
                      <User className="w-3 h-3 text-[#727272]" />
                    )}
                  </div>
                  <span
                    onClick={() => !isPip && onSetEditingField('creator')}
                    className="font-bold cursor-pointer text-white"
                  >
                    {displayCreatorName}
                  </span>
                  <span className="text-[#B3B3B3]">•</span>
                  <span className="text-[#B3B3B3]">
                    {songs.length} {isId ? 'lagu' : songs.length === 1 ? 'song' : 'songs'},{' '}
                    {totalDurationLabel}
                  </span>
                </div>
              </div>
            </div>
          )}

          <div className="px-5 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onTogglePlay}
                className="w-11 h-11 rounded-full bg-[#1ED760] hover:bg-[#1fdf64] active:scale-95 text-black flex items-center justify-center shadow-lg transition-transform cursor-pointer"
                title={data.isPlaying ? (isId ? 'Jeda' : 'Pause') : isId ? 'Putar' : 'Play'}
              >
                {data.isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current translate-x-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onEmitUpdate({ isShuffle: !data.isShuffle })}
                className={`relative p-1.5 transition-colors cursor-pointer ${
                  data.isShuffle ? 'text-[#1ED760]' : 'text-[#B3B3B3] hover:text-white'
                }`}
                title={isId ? 'Acak' : 'Shuffle'}
              >
                <Shuffle className="w-5 h-5" />
                {data.isShuffle && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1ED760]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => onEmitUpdate({ isSaved: !data.isSaved })}
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors cursor-pointer ${
                  data.isSaved
                    ? 'bg-[#1ED760] border-[#1ED760] text-black'
                    : 'border-[#B3B3B3] text-[#B3B3B3] hover:border-white hover:text-white'
                }`}
                title={isId ? 'Simpan ke Koleksi' : 'Save Playlist'}
              >
                {data.isSaved ? (
                  <Check className="w-4 h-4 stroke-[3]" />
                ) : (
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                )}
              </button>

              <button
                type="button"
                onClick={onOpenCollabModal}
                className="p-1.5 transition-colors cursor-pointer text-[#B3B3B3] hover:text-white"
                title={isId ? 'Tambah Kolaborator' : 'Add Collaborator'}
              >
                <UserPlus className="w-5 h-5" />
              </button>

              {data.showAddSongsButton !== false && (
                <button
                  type="button"
                  onClick={onOpenAddSongModal}
                  className="px-3.5 py-1 rounded-full border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap border-[#727272] hover:border-white text-white"
                >
                  {isId ? 'Tambahkan lagu' : 'Add songs'}
                </button>
              )}
            </div>
          </div>

          <div className="pt-1">{songs.map((track, idx) => renderTrackRow(track, idx, true))}</div>
        </div>
      </div>
    </div>
  );
};
