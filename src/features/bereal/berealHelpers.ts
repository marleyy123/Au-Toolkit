import { BeRealAudience } from '../../types';

export const AUDIENCE_LABELS_EN: Record<BeRealAudience, string> = {
  'my-friends': 'My Friends',
  'friends-of-friends': 'Friends of Friends',
  everyone: 'Everyone',
};

export const AUDIENCE_LABELS_ID: Record<BeRealAudience, string> = {
  'my-friends': 'Teman Saya',
  'friends-of-friends': 'Teman dari Teman',
  everyone: 'Semua Orang',
};

export const pad2 = (n: number) => String(Math.max(0, Math.floor(n))).padStart(2, '0');

export const formatHMS = (totalSeconds: number) => {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  return `${pad2(h)}:${pad2(m)}:${pad2(s)}`;
};

export const readImageFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
