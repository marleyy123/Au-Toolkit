import React, { useEffect, useMemo, useRef, useState } from 'react';
import { SpotifyPlaylistData, SpotifyPlaylistTrack } from '../../../../types';
import { useLanguage } from '../../../../context/LanguageContext';
import { CheckCircle2 } from 'lucide-react';
import {
  formatTotalPlaylistDuration,
  getPlaylistAspectMeta,
  getTrackPlaceholder,
  parseDurationToSeconds,
  readImageFileAsDataUrl,
} from './spotifyPlaylistHelpers';
import { SpotifyPlaylistTrackRow } from './SpotifyPlaylistTrackRow';
import { SpotifyPlaylistDesktopView } from './SpotifyPlaylistDesktopView';
import { SpotifyPlaylistMobileView } from './SpotifyPlaylistMobileView';
import { SpotifyPlaylistMiniPlayer } from './SpotifyPlaylistMiniPlayer';
import {
  SpotifyPlaylistCollaboratorModal,
  SpotifyPlaylistSongModal,
} from './SpotifyPlaylistModals';

interface Props {
  data: SpotifyPlaylistData;
  onChange?: (updated: SpotifyPlaylistData) => void;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  isPip?: boolean;
}

export const SpotifyPlaylistPreview: React.FC<Props> = ({
  data,
  onChange,
  previewRef,
  isPip = false,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const safeData = data || ({} as SpotifyPlaylistData);
  const songs: SpotifyPlaylistTrack[] = Array.isArray(safeData.songs) && safeData.songs.length > 0
    ? safeData.songs
    : Array.isArray(safeData.tracks)
    ? safeData.tracks
    : [];
  const activeIndex = Math.max(0, songs.findIndex((s) => s.id === safeData.activeTrackId));
  const activeTrack = songs[activeIndex] || songs[0] || null;

  const headerMiniMode: 'both' | 'header-only' | 'mini-only' | 'compact' =
    safeData.headerMiniPlayerMode || (safeData.showMiniPlayer === false ? 'header-only' : 'both');
  const isMiniPlayerEnabled =
    headerMiniMode === 'header-only' ? false : safeData.showMiniPlayer !== false;

  const isDesktop = safeData.layoutMode === 'desktop';
  const aspectRatio = safeData.aspectRatio || '9:16';
  const effectiveWidth = isDesktop
    ? 720
    : Math.max(320, Math.min(440, safeData.cardWidth || 380));
  const gradientColor = safeData.headerGradientColor || '#4A332D';
  const miniPlayerColor = safeData.miniPlayerBgColor || '#3B2822';

  const displayPlaylistTitle =
    safeData.title?.trim() || (isId ? 'Malam & Hujan' : 'Midnight Vibes');
  const displayDescription =
    safeData.description?.trim() ||
    (isId
      ? 'Lagu-lagu tenang untuk menemani perjalanan pulang tengah malam.'
      : 'Quiet late-night tracks for the ride home.');
  const displayCreatorName = safeData.creatorName?.trim() || 'username';
  const displayDeviceName = safeData.deviceName?.trim() || (isDesktop ? 'iPhone' : 'Desktop');
  const isDeviceDesktop = /\b(desktop|pc|computer|macbook|mac|laptop|web)\b/i.test(displayDeviceName);

  const activePlaceholder = getTrackPlaceholder(activeIndex, isId);
  const displayActiveTitle = activeTrack?.title?.trim() || activePlaceholder.title;
  const displayActiveArtist = activeTrack?.artist?.trim() || activePlaceholder.artist;

  const localRef = useRef<HTMLDivElement>(null);
  const targetRef = previewRef || localRef;
  const playlistCoverInputRef = useRef<HTMLInputElement>(null);

  const [editingField, setEditingField] = useState<'title' | 'description' | 'creator' | null>(null);
  const [openTrackMenuId, setOpenTrackMenuId] = useState<string | null>(null);
  const [showPlaylistMenu, setShowPlaylistMenu] = useState(false);
  const [showCollabModal, setShowCollabModal] = useState(false);
  const [newCollabInput, setNewCollabInput] = useState('');
  const [draggedTrackIndex, setDraggedTrackIndex] = useState<number | null>(null);
  const [dragOverTrackIndex, setDragOverTrackIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [songModalMode, setSongModalMode] = useState<'add' | 'edit' | null>(null);
  const [draftSongId, setDraftSongId] = useState<string>('');
  const [draftSongTitle, setDraftSongTitle] = useState('');
  const [draftSongArtist, setDraftSongArtist] = useState('');
  const [draftSongDuration, setDraftSongDuration] = useState('');
  const [draftSongCover, setDraftSongCover] = useState('');
  const [draftSongLyrics, setDraftSongLyrics] = useState(true);
  const [draftSongExplicit, setDraftSongExplicit] = useState(false);

  const [liveProgress, setLiveProgress] = useState<number>(safeData.miniPlayerProgress ?? 38);
  const [livePlaybackActive, setLivePlaybackActive] = useState<boolean>(false);

  useEffect(() => {
    setLiveProgress(safeData.miniPlayerProgress ?? 38);
  }, [safeData.miniPlayerProgress, safeData.activeTrackId]);

  useEffect(() => {
    if (!safeData.isPlaying || !livePlaybackActive || songs.length === 0) return;
    const durStr = activeTrack?.duration?.trim() || activePlaceholder.duration;
    const activeDurSecs = Math.max(30, parseDurationToSeconds(durStr) || 180);
    const stepPct = 100 / activeDurSecs;
    const timer = window.setInterval(() => {
      setLiveProgress((prev) => {
        const next = prev + stepPct;
        return next >= 100 ? 0 : next;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [safeData.isPlaying, livePlaybackActive, activeTrack?.duration, activePlaceholder.duration, songs.length]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 2200);
  };

  const emitUpdate = (patch: Partial<SpotifyPlaylistData>) => {
    if (!onChange) return;
    onChange({
      ...safeData,
      theme: 'dark',
      ...patch,
    });
  };

  const totalDurationLabel = useMemo(() => {
    if (safeData.totalDurationOverride && safeData.totalDurationOverride.trim()) {
      return safeData.totalDurationOverride.trim();
    }
    return formatTotalPlaylistDuration(songs, isId);
  }, [safeData.totalDurationOverride, songs, isId]);

  const handleTogglePlay = () => {
    const nextPlaying = !safeData.isPlaying;
    setLivePlaybackActive(nextPlaying);
    emitUpdate({
      isPlaying: nextPlaying,
      ...(nextPlaying ? { showMiniPlayer: true } : {}),
      miniPlayerProgress: Math.round(liveProgress),
    });
  };

  const handleSelectTrack = (trackId: string) => {
    setOpenTrackMenuId(null);
    setLivePlaybackActive(true);
    setLiveProgress(12);
    emitUpdate({
      activeTrackId: trackId,
      isPlaying: true,
      showMiniPlayer: true,
      miniPlayerProgress: 12,
    });
  };

  const handleNextPrevTrack = (direction: 1 | -1) => {
    if (songs.length === 0) return;
    const curIndex = Math.max(0, songs.findIndex((s) => s.id === activeTrack?.id));
    let nextIndex = (curIndex + direction + songs.length) % songs.length;
    if (safeData.isShuffle && songs.length > 1) {
      const candidates = songs.map((_, i) => i).filter((i) => i !== curIndex);
      nextIndex = candidates[Math.floor(Math.random() * candidates.length)];
    }
    handleSelectTrack(songs[nextIndex].id);
  };

  const handleToggleTrackLike = (trackId: string) => {
    const updatedSongs = songs.map((s) =>
      s.id === trackId ? { ...s, isLiked: !s.isLiked } : s
    );
    emitUpdate({ songs: updatedSongs, tracks: updatedSongs });
  };

  const handleProgressBarClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = Math.min(100, Math.max(0, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    setLiveProgress(pct);
    emitUpdate({ miniPlayerProgress: pct });
  };

  const handlePlaylistCoverFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const dataUrl = await readImageFileAsDataUrl(file);
      emitUpdate({ coverUrl: dataUrl, coverImage: dataUrl });
      showToast(isId ? 'Cover playlist diperbarui' : 'Playlist cover updated');
    } catch {}
    e.target.value = '';
  };

  const openAddSongModal = () => {
    setSongModalMode('add');
    setDraftSongId('');
    setDraftSongTitle('');
    setDraftSongArtist('');
    setDraftSongDuration('');
    setDraftSongCover('');
    setDraftSongLyrics(true);
    setDraftSongExplicit(false);
    setShowPlaylistMenu(false);
  };

  const openEditSongModal = (track: SpotifyPlaylistTrack) => {
    setSongModalMode('edit');
    setDraftSongId(track.id);
    setDraftSongTitle(track.title || '');
    setDraftSongArtist(track.artist || '');
    setDraftSongDuration(track.duration || '');
    setDraftSongCover(track.coverUrl || track.cover || '');
    setDraftSongLyrics(Boolean(track.hasLyrics));
    setDraftSongExplicit(Boolean(track.isExplicit));
    setOpenTrackMenuId(null);
  };

  const handleSaveSongModal = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = draftSongTitle.trim();
    const cleanArtist = draftSongArtist.trim();
    const cleanDur = draftSongDuration.trim();
    const cleanCover = draftSongCover.trim();

    if (songModalMode === 'add') {
      const newTrack: SpotifyPlaylistTrack = {
        id: `sp-track-${Date.now()}`,
        title: cleanTitle,
        artist: cleanArtist,
        coverUrl: cleanCover,
        cover: cleanCover,
        duration: cleanDur,
        hasLyrics: draftSongLyrics,
        isExplicit: draftSongExplicit,
        isLiked: false,
      };
      const nextSongs = [...songs, newTrack];
      emitUpdate({
        songs: nextSongs,
        tracks: nextSongs,
        activeTrackId: safeData.activeTrackId || newTrack.id,
      });
      showToast(isId ? 'Lagu ditambahkan ke playlist' : 'Song added to playlist');
    } else if (songModalMode === 'edit' && draftSongId) {
      const updatedSongs = songs.map((s) =>
        s.id === draftSongId
          ? {
              ...s,
              title: cleanTitle,
              artist: cleanArtist,
              duration: cleanDur,
              coverUrl: cleanCover,
              cover: cleanCover,
              hasLyrics: draftSongLyrics,
              isExplicit: draftSongExplicit,
            }
          : s
      );
      emitUpdate({ songs: updatedSongs, tracks: updatedSongs });
      showToast(isId ? 'Info lagu diperbarui' : 'Song info updated');
    }
    setSongModalMode(null);
  };

  const handleMoveTrack = (index: number, delta: -1 | 1) => {
    const targetIdx = index + delta;
    if (targetIdx < 0 || targetIdx >= songs.length) return;
    const next = [...songs];
    const [moved] = next.splice(index, 1);
    next.splice(targetIdx, 0, moved);
    emitUpdate({ songs: next, tracks: next });
    setOpenTrackMenuId(null);
  };

  const handleDeleteTrack = (trackId: string) => {
    const next = songs.filter((s) => s.id !== trackId);
    const nextActive =
      safeData.activeTrackId === trackId ? next[0]?.id || '' : safeData.activeTrackId;
    emitUpdate({ songs: next, tracks: next, activeTrackId: nextActive });
    setOpenTrackMenuId(null);
    showToast(isId ? 'Lagu dihapus' : 'Song removed');
  };

  const handleDropReorder = (targetIndex: number) => {
    if (draggedTrackIndex === null || draggedTrackIndex === targetIndex) {
      setDraggedTrackIndex(null);
      setDragOverTrackIndex(null);
      return;
    }
    const next = [...songs];
    const [moved] = next.splice(draggedTrackIndex, 1);
    next.splice(targetIndex, 0, moved);
    emitUpdate({ songs: next, tracks: next });
    setDraggedTrackIndex(null);
    setDragOverTrackIndex(null);
  };

  const handleAddCollaborator = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = newCollabInput.trim();
    if (!clean) return;
    const existing = Array.isArray(safeData.collaboratorNames) ? safeData.collaboratorNames : [];
    const nextNames = [...existing, clean];
    emitUpdate({
      collaboratorNames: nextNames,
      collaboratorsCount: nextNames.length,
    });
    setNewCollabInput('');
    showToast(isId ? `Kolaborator @${clean} ditambahkan` : `Collaborator @${clean} added`);
  };

  const containerMeta = getPlaylistAspectMeta(isDesktop, aspectRatio, effectiveWidth);

  const renderTrackRow = (track: SpotifyPlaylistTrack, idx: number, compact = false) => (
    <SpotifyPlaylistTrackRow
      key={track.id}
      track={track}
      idx={idx}
      total={songs.length}
      compact={compact}
      isActive={isMiniPlayerEnabled && activeTrack?.id === track.id}
      isMenuOpen={openTrackMenuId === track.id}
      isDragged={draggedTrackIndex === idx}
      isDragTarget={dragOverTrackIndex === idx && draggedTrackIndex !== idx}
      isDesktop={isDesktop}
      isPip={isPip}
      isId={isId}
      canEdit={Boolean(onChange)}
      onDragStart={() => setDraggedTrackIndex(idx)}
      onDragOver={(e) => {
        e.preventDefault();
        if (dragOverTrackIndex !== idx) setDragOverTrackIndex(idx);
      }}
      onDragLeave={() => {
        if (dragOverTrackIndex === idx) setDragOverTrackIndex(null);
      }}
      onDrop={(e) => {
        e.preventDefault();
        handleDropReorder(idx);
      }}
      onDragEnd={() => {
        setDraggedTrackIndex(null);
        setDragOverTrackIndex(null);
      }}
      onSelectTrack={handleSelectTrack}
      onUpdateCover={(trackId, url) => {
        const updatedSongs = songs.map((s) =>
          s.id === trackId ? { ...s, coverUrl: url, cover: url } : s
        );
        emitUpdate({ songs: updatedSongs, tracks: updatedSongs });
      }}
      onToggleMenu={(e) => {
        e.stopPropagation();
        setOpenTrackMenuId(openTrackMenuId === track.id ? null : track.id);
        setShowPlaylistMenu(false);
      }}
      onOpenEditModal={openEditSongModal}
      onToggleLike={(trackId) => {
        handleToggleTrackLike(trackId);
        setOpenTrackMenuId(null);
      }}
      onMoveTrack={handleMoveTrack}
      onDeleteTrack={handleDeleteTrack}
    />
  );

  return (
    <div
      ref={targetRef}
      id="preview-target"
      data-au-export-target="true"
      onClick={() => {
        if (openTrackMenuId) setOpenTrackMenuId(null);
        if (showPlaylistMenu) setShowPlaylistMenu(false);
      }}
      style={containerMeta.style}
      className={`mx-auto relative flex flex-col text-white font-sans select-none ${containerMeta.className}`}
    >
      <input
        ref={playlistCoverInputRef}
        type="file"
        accept="image/*"
        onChange={handlePlaylistCoverFile}
        className="hidden"
        data-html2canvas-ignore="true"
      />

      <div
        className="absolute inset-x-0 top-0 h-[340px] pointer-events-none"
        style={{
          background: `linear-gradient(180deg, ${gradientColor} 0%, #241D1B 52%, #121212 100%)`,
        }}
      />

      {isDesktop ? (
        <SpotifyPlaylistDesktopView
          data={safeData}
          songs={songs}
          displayPlaylistTitle={displayPlaylistTitle}
          displayDescription={displayDescription}
          displayCreatorName={displayCreatorName}
          totalDurationLabel={totalDurationLabel}
          headerMiniMode={headerMiniMode}
          isPip={isPip}
          isId={isId}
          canEdit={Boolean(onChange)}
          editingField={editingField}
          onSetEditingField={setEditingField}
          onEmitUpdate={emitUpdate}
          onTogglePlay={handleTogglePlay}
          onOpenCollabModal={() => setShowCollabModal(true)}
          onOpenAddSongModal={openAddSongModal}
          onTriggerCoverUpload={() => playlistCoverInputRef.current?.click()}
          renderTrackRow={renderTrackRow}
        />
      ) : (
        <SpotifyPlaylistMobileView
          data={safeData}
          songs={songs}
          displayPlaylistTitle={displayPlaylistTitle}
          displayDescription={displayDescription}
          displayCreatorName={displayCreatorName}
          totalDurationLabel={totalDurationLabel}
          headerMiniMode={headerMiniMode}
          isPip={isPip}
          isId={isId}
          canEdit={Boolean(onChange)}
          editingField={editingField}
          showPlaylistMenu={showPlaylistMenu}
          onSetEditingField={setEditingField}
          onTogglePlaylistMenu={(e) => {
            e.stopPropagation();
            setShowPlaylistMenu((v) => !v);
            setOpenTrackMenuId(null);
          }}
          onClosePlaylistMenu={() => setShowPlaylistMenu(false)}
          onEmitUpdate={emitUpdate}
          onTogglePlay={handleTogglePlay}
          onOpenCollabModal={() => setShowCollabModal(true)}
          onOpenAddSongModal={openAddSongModal}
          onTriggerCoverUpload={() => playlistCoverInputRef.current?.click()}
          onShowToast={showToast}
          renderTrackRow={renderTrackRow}
        />
      )}

      <SpotifyPlaylistMiniPlayer
        data={safeData}
        activeTrack={activeTrack}
        displayActiveTitle={displayActiveTitle}
        displayActiveArtist={displayActiveArtist}
        displayDeviceName={displayDeviceName}
        isDeviceDesktop={isDeviceDesktop}
        isDesktop={isDesktop}
        isId={isId}
        miniPlayerColor={miniPlayerColor}
        liveProgress={liveProgress}
        onTogglePlay={handleTogglePlay}
        onToggleShuffle={() => emitUpdate({ isShuffle: !safeData.isShuffle })}
        onNextPrevTrack={handleNextPrevTrack}
        onToggleTrackLike={handleToggleTrackLike}
        onToggleDevice={() =>
          emitUpdate({ deviceName: isDeviceDesktop ? 'iPhone' : 'Desktop' })
        }
        onProgressBarClick={handleProgressBarClick}
        onSelectNavTab={(tab) => emitUpdate({ activeNavTab: tab })}
      />

      {toastMessage && (
        <div
          data-html2canvas-ignore="true"
          className="absolute top-12 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 rounded-full bg-[#1ED760] text-black text-[11px] font-bold shadow-xl flex items-center gap-1.5 whitespace-nowrap"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>{toastMessage}</span>
        </div>
      )}

      {showCollabModal && (
        <SpotifyPlaylistCollaboratorModal
          isId={isId}
          collaboratorNames={safeData.collaboratorNames || []}
          newCollabInput={newCollabInput}
          onChangeInput={setNewCollabInput}
          onRemoveCollaborator={(i) => {
            const nextNames = (safeData.collaboratorNames || []).filter((_, idx) => idx !== i);
            emitUpdate({
              collaboratorNames: nextNames,
              collaboratorsCount: nextNames.length,
            });
          }}
          onSubmit={handleAddCollaborator}
          onClose={() => setShowCollabModal(false)}
        />
      )}

      {songModalMode && (
        <SpotifyPlaylistSongModal
          mode={songModalMode}
          isId={isId}
          draftSongTitle={draftSongTitle}
          draftSongArtist={draftSongArtist}
          draftSongDuration={draftSongDuration}
          draftSongCover={draftSongCover}
          draftSongLyrics={draftSongLyrics}
          draftSongExplicit={draftSongExplicit}
          onChangeTitle={setDraftSongTitle}
          onChangeArtist={setDraftSongArtist}
          onChangeDuration={setDraftSongDuration}
          onChangeCover={setDraftSongCover}
          onChangeLyrics={setDraftSongLyrics}
          onChangeExplicit={setDraftSongExplicit}
          onSubmit={handleSaveSongModal}
          onClose={() => setSongModalMode(null)}
        />
      )}
    </div>
  );
};
