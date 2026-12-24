import React from 'react';
import {
  Check,
  ChevronLeft,
  Globe,
  Lock,
  MoreVertical,
  Music2,
  Pause,
  Play,
  Plus,
  Shuffle,
  Upload,
  User,
  UserPlus,
} from 'lucide-react';
import { SpotifyPlaylistData, SpotifyPlaylistTrack } from '../../../../types';
import {
  InlineEditableText,
  stopCanvasDrag,
  triggerImageFilePicker,
} from '../../../../components/InlinePreviewControls';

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
  showPlaylistMenu: boolean;
  onSetEditingField: (field: 'title' | 'description' | 'creator' | null) => void;
  onTogglePlaylistMenu: (e: React.MouseEvent) => void;
  onClosePlaylistMenu: () => void;
  onEmitUpdate: (patch: Partial<SpotifyPlaylistData>) => void;
  onTogglePlay: () => void;
  onOpenCollabModal: () => void;
  onOpenAddSongModal: () => void;
  onTriggerCoverUpload: () => void;
  onShowToast: (msg: string) => void;
  renderTrackRow: (track: SpotifyPlaylistTrack, idx: number, compact?: boolean) => React.ReactNode;
}

export const SpotifyPlaylistMobileView: React.FC<Props> = ({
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
  showPlaylistMenu,
  onSetEditingField,
  onTogglePlaylistMenu,
  onClosePlaylistMenu,
  onEmitUpdate,
  onTogglePlay,
  onOpenCollabModal,
  onOpenAddSongModal,
  onTriggerCoverUpload,
  onShowToast,
  renderTrackRow,
}) => {
  const showFullHeader = headerMiniMode !== 'mini-only';
  const isCompactHeader = headerMiniMode === 'compact';
  const coverSrc = data.coverUrl || data.coverImage || '';

  return (
    <div className="relative z-10 flex-1 min-h-0 flex flex-col overflow-hidden">
      <div className="flex-1 min-h-0 overflow-y-auto scrollbar-none pb-2">
        <div className="flex items-center justify-between px-3 pt-3 pb-1">
          <button
            type="button"
            onClick={() => onShowToast(isId ? 'Kembali ke Koleksi Kamu' : 'Back to Your Library')}
            className="p-1.5 rounded-full transition-colors cursor-pointer text-white hover:bg-white/10"
            title={isId ? 'Kembali' : 'Back'}
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          {!showFullHeader && (
            <span className="text-sm font-bold text-white truncate px-2">{displayPlaylistTitle}</span>
          )}
          <div className="w-9" />
        </div>

        {showFullHeader && (
          <div className={`px-4 flex ${isCompactHeader ? 'flex-row items-center gap-3.5 pb-2' : 'flex-col items-center'}`}>
            <div
              onClick={() => !isPip && onTriggerCoverUpload()}
              className={`relative group rounded-none overflow-hidden cursor-pointer shadow-[0_14px_34px_rgba(0,0,0,0.65)] bg-[#282828] shrink-0 ${
                isCompactHeader ? 'w-20 h-20' : 'w-[196px] h-[196px] mb-4'
              }`}
              title={isId ? 'Klik untuk unggah cover playlist' : 'Click to upload playlist cover'}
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
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#727272]">
                  <Music2 className={`${isCompactHeader ? 'w-8 h-8' : 'w-14 h-14'} stroke-[1.4]`} />
                </div>
              )}
              {!isPip && canEdit && (
                <div
                  data-html2canvas-ignore="true"
                  className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-1 transition-opacity"
                >
                  <Upload className="w-5 h-5 text-white" />
                  {!isCompactHeader && (
                    <span className="text-[11px] font-bold text-white">
                      {isId ? 'Unggah Cover' : 'Upload Cover'}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="w-full min-w-0 space-y-1.5">
              {editingField === 'title' ? (
                <input
                  autoFocus
                  value={data.title || ''}
                  onChange={(e) => onEmitUpdate({ title: e.target.value })}
                  onBlur={() => onSetEditingField(null)}
                  onKeyDown={(e) => e.key === 'Enter' && onSetEditingField(null)}
                  placeholder={isId ? 'Malam & Hujan' : 'Midnight Vibes'}
                  className="w-full text-[22px] font-bold bg-transparent border-b focus:outline-none leading-tight border-white/60 text-white placeholder-white/40"
                />
              ) : (
                <h1
                  onClick={() => !isPip && canEdit && onSetEditingField('title')}
                  className={`${isCompactHeader ? 'text-[18px]' : 'text-[22px]'} font-bold tracking-tight leading-tight cursor-pointer hover:opacity-90 text-white truncate`}
                >
                  {displayPlaylistTitle}
                </h1>
              )}

              {!isCompactHeader && (
                editingField === 'description' ? (
                  <input
                    autoFocus
                    value={data.description || ''}
                    onChange={(e) => onEmitUpdate({ description: e.target.value })}
                    onBlur={() => onSetEditingField(null)}
                    onKeyDown={(e) => e.key === 'Enter' && onSetEditingField(null)}
                    placeholder={
                      isId ? 'Tambahkan deskripsi playlist...' : 'Add playlist description...'
                    }
                    className="w-full text-[13px] bg-transparent border-b focus:outline-none border-white/40 text-[#B3B3B3] placeholder-[#B3B3B3]/50"
                  />
                ) : (
                  <p
                    onClick={() => !isPip && canEdit && onSetEditingField('description')}
                    className="text-[13px] leading-snug cursor-pointer text-[#B3B3B3]"
                  >
                    {displayDescription}
                  </p>
                )
              )}

              <div className="flex items-center gap-2 pt-1">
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
                {editingField === 'creator' ? (
                  <input
                    autoFocus
                    data-export-ignore="true"
                    value={data.creatorName || ''}
                    onChange={(e) => onEmitUpdate({ creatorName: e.target.value })}
                    onBlur={() => onSetEditingField(null)}
                    onKeyDown={(e) => e.key === 'Enter' && onSetEditingField(null)}
                    placeholder="username"
                    className="text-[13px] font-bold bg-transparent border-b focus:outline-none border-white/50 text-white placeholder-white/40"
                  />
                ) : (
                  <span
                    onClick={() => !isPip && canEdit && onSetEditingField('creator')}
                    className="text-[13px] font-bold cursor-pointer text-white"
                  >
                    {displayCreatorName}
                  </span>
                )}
                {(data.collaboratorsCount ?? 0) > 0 && (
                  <span className="text-[12px] text-[#B3B3B3]">
                    +{data.collaboratorsCount} {isId ? 'lainnya' : 'others'}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-1.5 text-[12px] pt-0.5 text-[#B3B3B3]">
                <button
                  type="button"
                  onClick={() => onEmitUpdate({ isPublic: !data.isPublic })}
                  className="inline-flex items-center gap-1 transition-colors cursor-pointer hover:text-white"
                  title={
                    isId ? 'Klik untuk ubah Publik / Privat' : 'Click to toggle Public / Private'
                  }
                >
                  {data.isPublic ? (
                    <Globe className="w-3.5 h-3.5 text-[#B3B3B3]" />
                  ) : (
                    <Lock className="w-3.5 h-3.5 text-[#B3B3B3]" />
                  )}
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
                <span>•</span>
                <InlineEditableText
                  value={data.totalDurationOverride || ''}
                  emptyDisplay={totalDurationLabel}
                  placeholder={totalDurationLabel}
                  onSave={
                    !isPip && canEdit ? (val) => onEmitUpdate({ totalDurationOverride: val }) : undefined
                  }
                  inputClassName="text-[12px] w-20 text-white"
                />
              </div>
            </div>
          </div>
        )}

        <div className="relative px-4 pt-3 pb-2.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => {
                const nextSaved = !data.isSaved;
                onEmitUpdate({ isSaved: nextSaved });
                onShowToast(
                  nextSaved
                    ? isId
                      ? 'Ditambahkan ke Koleksi Kamu'
                      : 'Saved to Your Library'
                    : isId
                    ? 'Dihapus dari Koleksi Kamu'
                    : 'Removed from Your Library'
                );
              }}
              className={`w-[26px] h-[26px] rounded-full border-[1.75px] flex items-center justify-center transition-all cursor-pointer ${
                data.isSaved
                  ? 'bg-[#1ED760] border-[#1ED760] text-[#121212]'
                  : 'border-[#B3B3B3] text-[#B3B3B3] hover:border-white hover:text-white'
              }`}
              title={isId ? 'Tambahkan ke Koleksi' : 'Save Playlist'}
            >
              {data.isSaved ? (
                <Check className="w-4 h-4 stroke-[3]" />
              ) : (
                <Plus className="w-4 h-4 stroke-[2.2]" />
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCollabModal}
              className="p-1 transition-colors cursor-pointer text-[#B3B3B3] hover:text-white"
              title={isId ? 'Undang Kolaborator' : 'Add Collaborator'}
            >
              <UserPlus className="w-[22px] h-[22px] stroke-[1.8]" />
            </button>

            <button
              type="button"
              onClick={onTogglePlaylistMenu}
              className="p-1 transition-colors cursor-pointer text-[#B3B3B3] hover:text-white"
              title={isId ? 'Opsi lainnya' : 'More options'}
            >
              <MoreVertical className="w-[22px] h-[22px]" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onEmitUpdate({ isShuffle: !data.isShuffle })}
              className={`relative p-1.5 transition-colors cursor-pointer ${
                data.isShuffle
                  ? 'text-[#1ED760]'
                  : 'text-[#B3B3B3] hover:text-white'
              }`}
              title={isId ? 'Acak' : 'Shuffle'}
            >
              <Shuffle className="w-[22px] h-[22px]" />
              {data.isShuffle && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#1ED760]" />
              )}
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              className="w-12 h-12 rounded-full bg-[#1ED760] hover:bg-[#1fdf64] active:scale-95 text-black flex items-center justify-center shadow-lg transition-transform cursor-pointer"
              title={data.isPlaying ? (isId ? 'Jeda' : 'Pause') : isId ? 'Putar' : 'Play'}
            >
              {data.isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current translate-x-0.5" />
              )}
            </button>
          </div>

          {showPlaylistMenu && (
            <div
              data-html2canvas-ignore="true"
              onClick={(e) => e.stopPropagation()}
              className="absolute left-4 top-12 z-40 w-52 rounded-xl border shadow-2xl py-1.5 text-xs bg-[#282828] border-white/10 text-white"
            >
              <button
                type="button"
                onClick={onOpenAddSongModal}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 cursor-pointer hover:bg-white/10"
              >
                <Plus className="w-3.5 h-3.5 text-[#1ED760]" />
                <span>{isId ? 'Tambahkan Lagu Baru' : 'Add New Song'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onClosePlaylistMenu();
                  onTriggerCoverUpload();
                }}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 cursor-pointer hover:bg-white/10"
              >
                <Upload className="w-3.5 h-3.5 text-[#B3B3B3]" />
                <span>{isId ? 'Unggah Cover Playlist' : 'Upload Playlist Cover'}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onEmitUpdate({ isPublic: !data.isPublic });
                  onClosePlaylistMenu();
                }}
                className="w-full px-3.5 py-2 text-left flex items-center gap-2.5 cursor-pointer hover:bg-white/10"
              >
                {data.isPublic ? (
                  <Lock className="w-3.5 h-3.5 text-[#B3B3B3]" />
                ) : (
                  <Globe className="w-3.5 h-3.5 text-[#B3B3B3]" />
                )}
                <span>
                  {data.isPublic
                    ? isId
                      ? 'Jadikan Privat'
                      : 'Make Private'
                    : isId
                    ? 'Jadikan Publik'
                    : 'Make Public'}
                </span>
              </button>
            </div>
          )}
        </div>

        {data.showAddSongsButton !== false && (
          <div className="px-4 pb-2.5">
            <button
              type="button"
              onClick={onOpenAddSongModal}
              className="px-4 py-1.5 rounded-full border text-[13px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer active:scale-95 border-[#727272] hover:border-white text-white"
            >
              <Plus className="w-4 h-4 stroke-[2.2]" />
              <span>{isId ? 'Tambahkan lagu' : 'Add songs'}</span>
            </button>
          </div>
        )}

        <div className="space-y-0.5">
          {songs.length > 0 ? (
            songs.map((track, idx) => renderTrackRow(track, idx))
          ) : (
            <div className="px-4 py-8 text-center text-xs text-[#B3B3B3]">
              {isId
                ? 'Playlist masih kosong. Ketuk "Tambahkan lagu".'
                : 'Playlist is empty. Tap "Add songs".'}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
