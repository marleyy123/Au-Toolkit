import React from 'react';

export const parseTimeToSeconds = (timeStr?: string): number | null => {
  if (!timeStr) return null;
  const clean = timeStr.trim();
  const parts = clean.split(':').map((p) => Number(p));
  if (parts.some((n) => Number.isNaN(n) || n < 0)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
};

export const formatSecondsToTime = (totalSeconds: number): string => {
  const clamped = Math.max(0, Math.round(totalSeconds));
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${mins}:${String(secs).padStart(2, '0')}`;
};

export const formatHandle = (handle?: string): string => {
  const raw = (handle || '').trim();
  if (!raw) return '';
  return raw.startsWith('@') ? raw : `@${raw}`;
};

export const stopCanvasPan = (e: React.SyntheticEvent) => {
  e.stopPropagation();
};

