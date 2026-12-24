import React, { useState } from 'react';
import {
  YouTubeChannelData,
  YouTubeVideo,
  CharacterPreset,
} from '../../types';
import { CharacterSelector, SaveProfileButton } from '../../components/FormControls';
import { FormSectionTabs } from '../../components/FormSectionUI';
import { Video, Image as ImageIcon, User } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { ChannelVideosTab } from './youtube-channel/ChannelVideosTab';
import { ChannelInfoTab } from './youtube-channel/ChannelInfoTab';
import { ChannelDisplayTab } from './youtube-channel/ChannelDisplayTab';

interface Props {
  data: YouTubeChannelData;
  onChange: (updated: YouTubeChannelData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

type ChannelFormTab = 'videos' | 'channel' | 'display';

export const YouTubeChannelForm: React.FC<Props> = ({
  data,
  onChange,
  characters,
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { language, t } = useLanguage();
  const isId = language === 'id';

  const [activeTab, setActiveTab] = useState<ChannelFormTab>('videos');
  const [collapsedVideos, setCollapsedVideos] = useState<Record<string, boolean>>({});

  const updateField = <K extends keyof YouTubeChannelData>(key: K, value: YouTubeChannelData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const videos = data.videos || [];

  const handleUpdateVideo = (index: number, field: keyof YouTubeVideo, val: any) => {
    const updated = [...videos];
    updated[index] = { ...updated[index], [field]: val };
    updateField('videos', updated);
  };

  const handleAddVideo = () => {
    const newVid: YouTubeVideo = {
      id: 'yt-vid-' + Date.now(),
      title: '',
      duration: '',
      views: '',
      publishedTime: '',
      likes: '',
      comments: '',
      visibility: 'public',
      thumbnail: '',
    };
    updateField('videos', [newVid, ...videos]);
  };

  const handleDeleteVideo = (index: number) => {
    const updated = videos.filter((_, i) => i !== index);
    updateField('videos', updated);
  };

  const handleMoveVideo = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= videos.length) return;
    const updated = [...videos];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    updateField('videos', updated);
  };

  const allCollapsed =
    videos.length > 0 && videos.every((v, idx) => Boolean(collapsedVideos[v.id || String(idx)]));

  const toggleAllCollapse = () => {
    if (allCollapsed) {
      setCollapsedVideos({});
    } else {
      const next: Record<string, boolean> = {};
      videos.forEach((v, idx) => {
        next[v.id || String(idx)] = true;
      });
      setCollapsedVideos(next);
    }
  };

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-100">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSelect={onSelectCharacter}
        onSaveCurrent={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel={isId ? '+ Tambah Folder' : '+ Add Folder'}
      />

      <FormSectionTabs<ChannelFormTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'videos',
            label: isId ? 'Daftar Video' : 'Videos',
            icon: <Video className="w-3.5 h-3.5" />,
            count: videos.length,
          },
          {
            id: 'channel',
            label: isId ? 'Info Channel' : 'Channel Info',
            icon: <User className="w-3.5 h-3.5" />,
          },
          {
            id: 'display',
            label: isId ? 'Tampilan' : 'Display',
            icon: <ImageIcon className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'videos' && (
        <ChannelVideosTab
          data={data}
          isId={isId}
          collapsedVideos={collapsedVideos}
          setCollapsedVideos={setCollapsedVideos}
          allCollapsed={allCollapsed}
          toggleAllCollapse={toggleAllCollapse}
          updateField={updateField}
          onAddVideo={handleAddVideo}
          onUpdateVideo={handleUpdateVideo}
          onDeleteVideo={handleDeleteVideo}
          onMoveVideo={handleMoveVideo}
        />
      )}

      {activeTab === 'channel' && (
        <ChannelInfoTab data={data} isId={isId} updateField={updateField} />
      )}

      {activeTab === 'display' && (
        <ChannelDisplayTab data={data} isId={isId} t={t} updateField={updateField} />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};
