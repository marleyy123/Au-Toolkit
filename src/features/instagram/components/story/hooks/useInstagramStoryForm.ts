import { useState } from 'react';
import { InstagramStoryData } from '../../../../../types';

export function useInstagramStoryForm(
  data: InstagramStoryData,
  onChange: (updated: InstagramStoryData) => void,
  isId: boolean
) {
  const [activeTab, setActiveTab] = useState<'story' | 'music' | 'stickers' | 'reply'>('story');
  const [musicLinkInput, setMusicLinkInput] = useState('');
  const [isImportingMusic, setIsImportingMusic] = useState(false);
  const [musicImportStatus, setMusicImportStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message: string;
  }>({
    type: 'idle',
    message: '',
  });

  const updateField = <K extends keyof InstagramStoryData>(
    key: K,
    value: InstagramStoryData[K]
  ) => {
    onChange({ ...data, [key]: value });
  };

  const handleImportMusicFromLink = async () => {
    const cleanUrl = musicLinkInput.trim();
    if (!cleanUrl) {
      setMusicImportStatus({
        type: 'error',
        message: isId
          ? 'Tempelkan link Spotify atau YouTube terlebih dahulu.'
          : 'Paste a Spotify or YouTube link first.',
      });
      return;
    }

    setIsImportingMusic(true);
    setMusicImportStatus({ type: 'idle', message: '' });
    try {
      const lower = cleanUrl.toLowerCase();
      if (lower.includes('spotify.com')) {
        const res = await fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(cleanUrl)}`);
        if (res.ok) {
          const d = await res.json();
          const thumb = (d.thumbnail_url || '').replace('ab67616d00001e02', 'ab67616d0000b273');
          onChange({
            ...data,
            showMusicSticker: true,
            musicTitle: d.title || data.musicTitle || '',
            musicArtist: d.author_name || data.musicArtist || '',
            musicCover: thumb || data.musicCover || '',
          });
          setMusicImportStatus({
            type: 'success',
            message: isId ? 'Data musik Spotify berhasil dimuat!' : 'Spotify music data imported!',
          });
          setIsImportingMusic(false);
          return;
        }
      } else if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
        const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(cleanUrl)}&format=json`);
        if (res.ok) {
          const d = await res.json();
          const author = (d.author_name || '').replace(/\s*-\s*Topic$/i, '').trim();
          onChange({
            ...data,
            showMusicSticker: true,
            musicTitle: d.title || data.musicTitle || '',
            musicArtist: author || data.musicArtist || '',
            musicCover: d.thumbnail_url || data.musicCover || '',
          });
          setMusicImportStatus({
            type: 'success',
            message: isId ? 'Data musik YouTube berhasil dimuat!' : 'YouTube music data imported!',
          });
          setIsImportingMusic(false);
          return;
        }
      }
      setMusicImportStatus({
        type: 'error',
        message: isId
          ? 'Link tidak dapat dimuat otomatis. Silakan isi judul, artis, atau cover manual.'
          : 'Could not auto-fetch link. Please fill title, artist, or cover manually.',
      });
    } catch {
      setMusicImportStatus({
        type: 'error',
        message: isId
          ? 'Gagal mengambil info link musik. Silakan isi judul, artis, atau cover manual.'
          : 'Failed to load music link. Please fill title, artist, or cover manually.',
      });
    } finally {
      setIsImportingMusic(false);
    }
  };

  return {
    activeTab,
    setActiveTab,
    musicLinkInput,
    setMusicLinkInput,
    isImportingMusic,
    musicImportStatus,
    updateField,
    handleImportMusicFromLink,
  };
}
