import React from 'react';
import {
  ChevronDown,
  ChevronUp,
  GripVertical,
  Heart,
  MoreVertical,
  Music2,
  Pencil,
  Play,
  Trash2,
  Video,
} from 'lucide-react';
import { SpotifyPlaylistTrack } from '../../../../types';
import { stopCanvasDrag, triggerImageFilePicker } from '../../../../components/InlinePreviewControls';
import { getTrackPlaceholder } from './spotifyPlaylistHelpers';

interface Props {
  track: SpotifyPlaylistTrack;
  idx: number;
  total: number;
  compact?: boolean;
  isActive: boolean;
  isMenuOpen: boolean;
  isDragged: boolean;
  isDragTarget: boolean;
  isDesktop: boolean;
  isPip: boolean;
  isId: boolean;
  canEdit: boolean;
  onDragStart: () => void;
  onDragOver: (e: React.DragEvent) => void;
  onDragLeave: () => void;
  onDrop: (e: React.DragEvent) => void;
  onDragEnd: () => void;
  onSelectTrack: (trackId: string) => void;
  onUpdateCover: (trackId: string, url: string) => void;
  onToggleMenu: (e: React.MouseEvent) => void;
  onOpenEditModal: (track: SpotifyPlaylistTrack) => void;
  onToggleLike: (trackId: string) => void;
  onMoveTrack: (index: number, delta: -1 | 1) => void;
  onDeleteTrack: (trackId: string) => void;
}

export const SpotifyPlaylistTrackRow: React.FC<Props> = ({
  track,
  idx,
  total,
  compact = false,
  isActive,
  isMenuOpen,
  isDragged,
  isDragTarget,
  isDesktop,
  isPip,
  isId,
  canEdit,
  onDragStart,
  onDragOver,
  onDragLeave,
  onDrop,
  onDragEnd,
  onSelectTrack,
  onUpdateCover,
  onToggleMenu,
  onOpenEditModal,
  onToggleLike,
  onMoveTrack,
  onDeleteTrack,
}) => {
  const placeholderTrack = getTrackPlaceholder(idx, isId);
  const displayTitle = track.title?.trim() || placeholderTrack.title;
  const displayArtist = track.artist?.trim() || placeholderTrack.artist;
  const displayDur = track.duration?.trim() || placeholderTrack.duration;
  const coverSrc = track.coverUrl || track.cover || '';

  return (
    <div
      draggable={!isPip && canEdit}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
      onClick={() => onSelectTrack(track.id)}
      className={`group relative flex items-center gap-3 px-4 py-2 transition-colors cursor-pointer select-none ${
        isDragTarget
          ? 'border-t-2 border-[#1ED760] bg-white/10'
          : 'hover:bg-white/[0.06] active:bg-white/[0.1]'
      } ${isDragged ? 'opacity-45' : 'opacity-100'}`}
    >
      {isDesktop && (
        <span
          className={`w-5 text-center text-[13px] tabular-nums shrink-0 ${
            isActive ? 'text-[#1ED760] font-bold' : 'text-[#B3B3B3]'
          }`}
        >
          {isActive ? (
            <span className="inline-flex items-end gap-[2px] h-3">
              <span className="w-[2px] h-2 bg-[#1ED760] animate-pulse" />
              <span className="w-[2px] h-3 bg-[#1ED760]" />
              <span className="w-[2px] h-1.5 bg-[#1ED760] animate-pulse" />
            </span>
          ) : (
            idx + 1
          )}
        </span>
      )}

      <div
        onPointerDown={!isPip && canEdit ? stopCanvasDrag : undefined}
        onMouseDown={!isPip && canEdit ? stopCanvasDrag : undefined}
        onClick={(e) => {
          if (isPip || !canEdit) return;
          e.stopPropagation();
          triggerImageFilePicker((url) => onUpdateCover(track.id, url));
        }}
        title={
          !isPip && canEdit
            ? isId
              ? 'Klik untuk upload cover lagu'
              : 'Click to upload track cover'
            : undefined
        }
        className={`no-drag ${compact ? 'w-10 h-10' : 'w-12 h-12'} rounded-none overflow-hidden bg-[#282828] shrink-0 flex items-center justify-center relative ${
          !isPip && canEdit ? 'hover:opacity-80 transition-opacity' : ''
        }`}
      >
        {coverSrc ? (
          <img
            src={coverSrc}
            alt={displayTitle}
            className="w-full h-full object-cover pointer-events-none"
            referrerPolicy="no-referrer"
            crossOrigin="anonymous"
          />
        ) : (
          <Music2 className="w-5 h-5 text-[#727272]" />
        )}
        {track.isVideo && (
          <span className="absolute bottom-0.5 right-0.5 bg-black/75 rounded px-0.5 py-[1px] text-white">
            <Video className="w-2.5 h-2.5" />
          </span>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 min-w-0">
          {!isDesktop && isActive && (
            <span className="inline-flex items-end gap-[1.5px] h-2.5 shrink-0">
              <span className="w-[2px] h-1.5 bg-[#1ED760] animate-pulse" />
              <span className="w-[2px] h-2.5 bg-[#1ED760]" />
              <span className="w-[2px] h-1.5 bg-[#1ED760] animate-pulse" />
            </span>
          )}
          <p
            className={`text-[14.5px] font-medium truncate leading-snug ${
              isActive ? 'text-[#1ED760]' : 'text-white'
            }`}
          >
            {displayTitle}
          </p>
        </div>
        <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
          {track.isVideo && (
            <span className="px-1 py-[1px] rounded-[2px] text-[8.5px] font-bold tracking-wider uppercase leading-none shrink-0 bg-[#3E3E3E] text-[#D4D4D4] inline-flex items-center gap-0.5">
              VIDEO
            </span>
          )}
          {track.hasLyrics && (
            <span className="px-1 py-[1px] rounded-[2px] text-[8.5px] font-bold tracking-wider uppercase leading-none shrink-0 bg-[#3E3E3E] text-[#D4D4D4]">
              LYRICS
            </span>
          )}
          {track.isExplicit && (
            <span className="w-[14px] h-[14px] rounded-[2px] text-[9px] font-extrabold inline-flex items-center justify-center leading-none shrink-0 bg-[#B3B3B3] text-[#121212]">
              E
            </span>
          )}
          <span className="text-[12.5px] truncate leading-snug text-[#B3B3B3]">
            {displayArtist}
          </span>
        </div>
      </div>

      {isDesktop && (
        <span className="text-[12.5px] tabular-nums shrink-0 mr-2 text-[#B3B3B3]">
          {displayDur}
        </span>
      )}

      {!isPip && canEdit && (
        <span
          data-html2canvas-ignore="true"
          className="opacity-0 group-hover:opacity-60 cursor-grab shrink-0 -mr-1 transition-opacity text-[#B3B3B3]"
          title={isId ? 'Seret untuk mengurutkan' : 'Drag to reorder'}
        >
          <GripVertical className="w-3.5 h-3.5" />
        </span>
      )}

      <button
        type="button"
        onClick={onToggleMenu}
        className="p-1.5 -mr-1.5 transition-colors shrink-0 cursor-pointer text-[#B3B3B3] hover:text-white"
        title={isId ? 'Opsi lagu' : 'Track options'}
      >
        <MoreVertical className="w-4 h-4" />
      </button>

      {isMenuOpen && (
        <div
          data-html2canvas-ignore="true"
          onClick={(e) => e.stopPropagation()}
          className="absolute right-4 top-11 z-40 w-48 rounded-xl border shadow-2xl py-1.5 text-xs bg-[#282828] border-white/10 text-white"
        >
          <button
            type="button"
            onClick={() => onSelectTrack(track.id)}
            className="w-full px-3 py-2 text-left flex items-center gap-2 cursor-pointer hover:bg-white/10"
          >
            <Play className="w-3.5 h-3.5 text-[#1ED760]" />
            <span>{isId ? 'Putar Sekarang' : 'Play Now'}</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenEditModal(track)}
            className="w-full px-3 py-2 text-left flex items-center gap-2 cursor-pointer hover:bg-white/10"
          >
            <Pencil className="w-3.5 h-3.5 text-[#B3B3B3]" />
            <span>{isId ? 'Edit Lagu & Cover' : 'Edit Song & Cover'}</span>
          </button>
          <button
            type="button"
            onClick={() => onToggleLike(track.id)}
            className="w-full px-3 py-2 text-left flex items-center gap-2 cursor-pointer hover:bg-white/10"
          >
            <Heart
              className={`w-3.5 h-3.5 ${
                track.isLiked ? 'fill-[#1ED760] text-[#1ED760]' : 'text-[#B3B3B3]'
              }`}
            />
            <span>
              {track.isLiked
                ? isId
                  ? 'Hapus Suka'
                  : 'Unlike'
                : isId
                ? 'Sukai Lagu'
                : 'Like Song'}
            </span>
          </button>
          <div className="my-1 border-t border-white/10" />
          <button
            type="button"
            disabled={idx === 0}
            onClick={() => onMoveTrack(idx, -1)}
            className="w-full px-3 py-1.5 text-left flex items-center gap-2 cursor-pointer disabled:opacity-35 hover:bg-white/10"
          >
            <ChevronUp className="w-3.5 h-3.5" />
            <span>{isId ? 'Geser Ke Atas' : 'Move Up'}</span>
          </button>
          <button
            type="button"
            disabled={idx === total - 1}
            onClick={() => onMoveTrack(idx, 1)}
            className="w-full px-3 py-1.5 text-left flex items-center gap-2 cursor-pointer disabled:opacity-35 hover:bg-white/10"
          >
            <ChevronDown className="w-3.5 h-3.5" />
            <span>{isId ? 'Geser Ke Bawah' : 'Move Down'}</span>
          </button>
          <div className="my-1 border-t border-white/10" />
          <button
            type="button"
            onClick={() => onDeleteTrack(track.id)}
            className="w-full px-3 py-2 text-left hover:bg-rose-500/20 text-rose-500 flex items-center gap-2 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isId ? 'Hapus dari Playlist' : 'Remove from Playlist'}</span>
          </button>
        </div>
      )}
    </div>
  );
};
