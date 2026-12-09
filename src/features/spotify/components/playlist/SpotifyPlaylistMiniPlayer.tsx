import React from 'react';
import {
  Heart,
  Home,
  Library,
  Monitor,
  Music2,
  Pause,
  Play,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Smartphone,
  Video,
} from 'lucide-react';
import { SpotifyPlaylistData, SpotifyPlaylistTrack } from '../../../../types';

interface Props {
  data: SpotifyPlaylistData;
  activeTrack: SpotifyPlaylistTrack | null;
  displayActiveTitle: string;
  displayActiveArtist: string;
  displayDeviceName: string;
  isDeviceDesktop: boolean;
  isDesktop: boolean;
  isId: boolean;
  miniPlayerColor: string;
  liveProgress: number;
  onTogglePlay: () => void;
  onToggleShuffle: () => void;
  onNextPrevTrack: (direction: 1 | -1) => void;
  onToggleTrackLike: (trackId: string) => void;
  onToggleDevice: () => void;
  onProgressBarClick: (e: React.MouseEvent<HTMLDivElement>) => void;
  onSelectNavTab: (tab: 'home' | 'search' | 'library') => void;
}

export const SpotifyPlaylistMiniPlayer: React.FC<Props> = ({
  data,
  activeTrack,
  displayActiveTitle,
  displayActiveArtist,
  displayDeviceName,
  isDeviceDesktop,
  isDesktop,
  isId,
  miniPlayerColor,
  liveProgress,
  onTogglePlay,
  onToggleShuffle,
  onNextPrevTrack,
  onToggleTrackLike,
  onToggleDevice,
  onProgressBarClick,
  onSelectNavTab,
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

  const showMiniPlayer =
    data.headerMiniPlayerMode === 'header-only' ? false : data.showMiniPlayer !== false;
  const coverSrc = activeTrack?.coverUrl || activeTrack?.cover || '';
  const isNowPlayingVideo =
    data.nowPlayingMediaType === 'video' || Boolean(activeTrack?.isVideo);

  if (isDesktop) {
    if (!showMiniPlayer) return null;
    return (
      <div className="relative z-20 shrink-0 border-t px-4 py-2.5 flex items-center justify-between gap-4 bg-[#181818] border-white/10">
        <div className="flex items-center gap-3 w-[220px] min-w-0">
          <div className="w-11 h-11 rounded-none overflow-hidden shrink-0 bg-[#282828] relative">
            {coverSrc ? (
              <img
                src={coverSrc}
                alt={displayActiveTitle}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
                crossOrigin="anonymous"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                {isNowPlayingVideo ? (
                  <Video className="w-4 h-4 text-[#727272]" />
                ) : (
                  <Music2 className="w-4 h-4 text-[#727272]" />
                )}
              </div>
            )}
            {isNowPlayingVideo && (
              <span className="absolute bottom-0.5 right-0.5 bg-black/80 rounded px-1 py-[1px] text-[8px] font-bold text-[#1ED760]">
                VIDEO
              </span>
            )}
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[13px] font-semibold truncate text-white">{displayActiveTitle}</p>
            <p className="text-[11px] truncate text-[#B3B3B3]">{displayActiveArtist}</p>
          </div>
          {activeTrack && (
            <button
              type="button"
              onClick={() => onToggleTrackLike(activeTrack.id)}
              className="p-1 shrink-0 cursor-pointer"
              title={isId ? 'Suka' : 'Like'}
            >
              <Heart
                className={`w-4 h-4 ${
                  activeTrack.isLiked
                    ? 'fill-[#1ED760] text-[#1ED760]'
                    : 'text-[#B3B3B3] hover:text-white'
                }`}
              />
            </button>
          )}
        </div>

        <div className="flex-1 max-w-[260px] flex flex-col items-center gap-1.5">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onToggleShuffle}
              className={`cursor-pointer ${
                data.isShuffle ? 'text-[#1ED760]' : 'text-[#B3B3B3] hover:text-white'
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onNextPrevTrack(-1)}
              className="cursor-pointer text-[#B3B3B3] hover:text-white"
            >
              <SkipBack className="w-4 h-4 fill-current" />
            </button>
            <button
              type="button"
              onClick={onTogglePlay}
              className="w-7 h-7 rounded-full flex items-center justify-center hover:scale-105 cursor-pointer bg-white text-black"
            >
              {data.isPlaying ? (
                <Pause className="w-3.5 h-3.5 fill-current" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current translate-x-[1px]" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onNextPrevTrack(1)}
              className="cursor-pointer text-[#B3B3B3] hover:text-white"
            >
              <SkipForward className="w-4 h-4 fill-current" />
            </button>
          </div>
          <div
            onClick={onProgressBarClick}
            className="w-full h-1 rounded-full overflow-hidden cursor-pointer bg-white/20"
          >
            <div
              className="h-full rounded-full bg-white"
              style={{ width: `${Math.min(100, Math.max(0, liveProgress))}%` }}
            />
          </div>
        </div>

        <button
          type="button"
          onClick={onToggleDevice}
          className="w-[140px] flex items-center justify-end gap-1.5 text-[11px] font-medium truncate cursor-pointer hover:opacity-85 text-[#1ED760]"
          title={
            isId
              ? 'Klik untuk ganti perangkat (iPhone / Desktop)'
              : 'Click to toggle device (iPhone / Desktop)'
          }
        >
          {isDeviceDesktop ? (
            <Monitor className="w-3.5 h-3.5 shrink-0" />
          ) : (
            <Smartphone className="w-3.5 h-3.5 shrink-0" />
          )}
          <span className="truncate">{displayDeviceName}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="relative z-20 shrink-0 bg-[#121212]">
      {showMiniPlayer && (
        <div
          style={{ backgroundColor: miniPlayerColor }}
          className="mx-2 mb-1.5 rounded-[8px] px-2.5 pt-2 pb-2.5 relative overflow-hidden shadow-lg"
        >
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-none overflow-hidden shrink-0 bg-[#282828] relative">
              {coverSrc ? (
                <img
                  src={coverSrc}
                  alt={displayActiveTitle}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  crossOrigin="anonymous"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  {isNowPlayingVideo ? (
                    <Video className="w-4 h-4 text-[#727272]" />
                  ) : (
                    <Music2 className="w-4 h-4 text-[#727272]" />
                  )}
                </div>
              )}
              {isNowPlayingVideo && (
                <span className="absolute bottom-0.5 right-0.5 bg-black/80 rounded px-1 py-[1px] text-[7px] font-bold text-[#1ED760]">
                  VIDEO
                </span>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-[13px] font-bold truncate leading-tight text-white">
                {displayActiveTitle}
              </p>
              <div className="flex items-center gap-1.5 text-[11px] leading-tight mt-0.5 min-w-0">
                <span className="truncate text-[#E0E0E0]">{displayActiveArtist}</span>
                <span className="shrink-0 text-white/40">•</span>
                <button
                  type="button"
                  onClick={onToggleDevice}
                  className="inline-flex items-center gap-0.5 font-semibold truncate shrink-0 max-w-[96px] cursor-pointer hover:opacity-85 text-[#1ED760]"
                  title={
                    isId
                      ? 'Klik untuk ganti perangkat (iPhone / Desktop)'
                      : 'Click to toggle device (iPhone / Desktop)'
                  }
                >
                  {isDeviceDesktop ? (
                    <Monitor className="w-2.5 h-2.5 shrink-0" />
                  ) : (
                    <Smartphone className="w-2.5 h-2.5 shrink-0" />
                  )}
                  <span className="truncate">{displayDeviceName}</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {activeTrack && (
                <button
                  type="button"
                  onClick={() => onToggleTrackLike(activeTrack.id)}
                  className="p-1 cursor-pointer transition-transform active:scale-90"
                  title={isId ? 'Suka' : 'Like'}
                >
                  <Heart
                    className={`w-5 h-5 ${
                      activeTrack.isLiked
                        ? 'fill-[#1ED760] text-[#1ED760]'
                        : 'text-white/85 hover:text-white'
                    }`}
                  />
                </button>
              )}

              <button
                type="button"
                onClick={onTogglePlay}
                className="p-1 hover:scale-105 active:scale-90 transition-transform cursor-pointer text-white"
                title={data.isPlaying ? (isId ? 'Jeda' : 'Pause') : isId ? 'Putar' : 'Play'}
              >
                {data.isPlaying ? (
                  <Pause className="w-5 h-5 fill-current" />
                ) : (
                  <Play className="w-5 h-5 fill-current" />
                )}
              </button>
            </div>
          </div>

          <div
            onClick={onProgressBarClick}
            className="absolute inset-x-2.5 bottom-0.5 h-[2.5px] rounded-full overflow-hidden cursor-pointer bg-white/25"
            title={isId ? 'Klik untuk atur posisi lagu' : 'Click to scrub progress'}
          >
            <div
              className="h-full rounded-full transition-all bg-white"
              style={{ width: `${Math.min(100, Math.max(0, liveProgress))}%` }}
            />
          </div>
        </div>
      )}

      {/* Bottom Navigation Bar: Home, Search, Your Library */}
      <div className="border-t px-4 pt-1.5 pb-2.5 flex items-center justify-around bg-[#121212] border-white/[0.06]">
        {navItems.map((item) => {
          const active = (data.activeNavTab || 'library') === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectNavTab(item.id)}
              className="flex flex-col items-center gap-0.5 px-3 py-0.5 cursor-pointer transition-opacity"
            >
              {renderNavIcon(item.id, active)}
              <span
                className={`text-[10px] font-medium whitespace-nowrap ${
                  active ? 'text-white font-semibold' : 'text-[#B3B3B3]'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
