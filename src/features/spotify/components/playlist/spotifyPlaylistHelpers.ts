import React from 'react';
import { SpotifyPlaylistTrack } from '../../../../types';

export const PREVIEW_PLACEHOLDER_TRACKS_EN: {
  title: string;
  artist: string;
  duration: string;
}[] = [
  { title: 'Hati-Hati di Jalan', artist: 'Tulus', duration: '4:02' },
  { title: 'Bertaut', artist: 'Nadin Amizah', duration: '5:15' },
  { title: 'Secukupnya', artist: 'Hindia', duration: '3:25' },
  { title: 'Song Title', artist: 'Artist Name', duration: '3:40' },
];

export const PREVIEW_PLACEHOLDER_TRACKS_ID: {
  title: string;
  artist: string;
  duration: string;
}[] = [
  { title: 'Hati-Hati di Jalan', artist: 'Tulus', duration: '4:02' },
  { title: 'Bertaut', artist: 'Nadin Amizah', duration: '5:15' },
  { title: 'Secukupnya', artist: 'Hindia', duration: '3:25' },
  { title: 'Judul Lagu', artist: 'Nama Artis', duration: '3:40' },
];

export const FORM_TRACK_PLACEHOLDERS = [
  { title: 'Hati-Hati di Jalan', artist: 'Tulus', duration: '4:02' },
  { title: 'Bertaut', artist: 'Nadin Amizah', duration: '5:15' },
  { title: 'Secukupnya', artist: 'Hindia', duration: '3:25' },
];

export const GRADIENT_PRESETS = [
  { label: 'Espresso', header: '#4A332D', mini: '#3B2822' },
  { label: 'Charcoal', header: '#404040', mini: '#282828' },
  { label: 'Forest', header: '#1F4A36', mini: '#173828' },
  { label: 'Midnight', header: '#233554', mini: '#1A2740' },
  { label: 'Plum', header: '#4A2545', mini: '#381B34' },
  { label: 'Crimson', header: '#5E2328', mini: '#471B1F' },
];

export const getTrackPlaceholder = (index: number, isId = false) => {
  const list = isId ? PREVIEW_PLACEHOLDER_TRACKS_ID : PREVIEW_PLACEHOLDER_TRACKS_EN;
  return list[index] || list[list.length - 1];
};

export const parseDurationToSeconds = (dur?: string): number => {
  if (!dur) return 0;
  const clean = dur.trim().replace('.', ':');
  const parts = clean.split(':').map((p) => parseInt(p, 10));
  if (parts.some((n) => Number.isNaN(n))) return 0;
  if (parts.length === 2) return Math.max(0, parts[0] * 60 + parts[1]);
  if (parts.length === 3) return Math.max(0, parts[0] * 3600 + parts[1] * 60 + parts[2]);
  return 0;
};

export const formatTotalPlaylistDuration = (
  songs: SpotifyPlaylistTrack[],
  isId: boolean
): string => {
  const totalSecs = songs.reduce((acc, s, idx) => {
    const durStr = s.duration?.trim() || getTrackPlaceholder(idx, isId).duration;
    return acc + parseDurationToSeconds(durStr);
  }, 0);
  if (totalSecs <= 0) return isId ? '0 mnt' : '0m';
  const hours = Math.floor(totalSecs / 3600);
  const mins = Math.floor((totalSecs % 3600) / 60);
  const secs = totalSecs % 60;
  if (hours > 0) {
    return isId ? `${hours} jam ${mins} mnt` : `${hours}h ${mins}m`;
  }
  if (secs > 0) {
    return isId ? `${mins} mnt ${secs} dtk` : `${mins}m ${secs}s`;
  }
  return isId ? `${mins} mnt` : `${mins}m`;
};

export const readImageFileAsDataUrl = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });

export const getPlaylistAspectMeta = (
  isDesktop: boolean,
  aspectRatio: string,
  effectiveWidth: number
): { className: string; style: React.CSSProperties } => {
  const sharedRadiusStyle: React.CSSProperties = {
    borderRadius: 'var(--preview-corner-radius, 0px)',
    backgroundColor: '#121212',
  };

  if (isDesktop) {
    return {
      className: 'overflow-hidden shadow-2xl',
      style: {
        ...sharedRadiusStyle,
        width: `${effectiveWidth}px`,
        minWidth: `${effectiveWidth}px`,
        maxWidth: `${effectiveWidth}px`,
        height: aspectRatio === 'auto' ? undefined : '520px',
        minHeight: '500px',
      },
    };
  }

  if (aspectRatio === '9:16') {
    const targetHeight = Math.round((effectiveWidth * 16) / 9);
    return {
      className: 'aspect-[9/16] overflow-hidden shadow-2xl',
      style: {
        ...sharedRadiusStyle,
        width: `${effectiveWidth}px`,
        minWidth: `${effectiveWidth}px`,
        maxWidth: `${effectiveWidth}px`,
        height: `${targetHeight}px`,
      },
    };
  }
  if (aspectRatio === '4:5') {
    const targetHeight = Math.round((effectiveWidth * 5) / 4);
    return {
      className: 'overflow-hidden shadow-2xl',
      style: {
        ...sharedRadiusStyle,
        width: `${effectiveWidth}px`,
        minWidth: `${effectiveWidth}px`,
        maxWidth: `${effectiveWidth}px`,
        height: `${targetHeight}px`,
      },
    };
  }
  if (aspectRatio === '1:1') {
    return {
      className: 'overflow-hidden shadow-2xl',
      style: {
        ...sharedRadiusStyle,
        width: `${effectiveWidth}px`,
        minWidth: `${effectiveWidth}px`,
        maxWidth: `${effectiveWidth}px`,
        height: `${effectiveWidth}px`,
      },
    };
  }
  return {
    className: 'overflow-hidden shadow-2xl',
    style: {
      ...sharedRadiusStyle,
      width: `${effectiveWidth}px`,
      minWidth: `${effectiveWidth}px`,
      maxWidth: `${effectiveWidth}px`,
      minHeight: '620px',
    },
  };
};
