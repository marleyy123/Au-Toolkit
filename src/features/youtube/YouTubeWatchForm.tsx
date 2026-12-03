import React, { useState } from 'react';
import { CharacterPreset, YouTubeWatchData, YouTubeWatchRecommendation } from '../../types';
import { CharacterSelector, SaveProfileButton } from '../../components/FormControls';
import { FormSectionTabs } from '../../components/FormSectionUI';
import { LayoutGrid, ThumbsUp, Video } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { YouTubeWatchVideoTab } from './youtube-watch/YouTubeWatchVideoTab';
import { YouTubeWatchEngagementTab } from './youtube-watch/YouTubeWatchEngagementTab';
import { YouTubeWatchDisplayTab } from './youtube-watch/YouTubeWatchDisplayTab';

interface Props {
  data: YouTubeWatchData;
  onChange: (updated: YouTubeWatchData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

type WatchTab = 'video' | 'engagement' | 'display';

export const YouTubeWatchForm: React.FC<Props> = ({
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
  const { language } = useLanguage();
  const isId = language === 'id';

  const [activeTab, setActiveTab] = useState<WatchTab>('video');
  const [collapsedRecs, setCollapsedRecs] = useState<Record<string, boolean>>({});

  const updateField = <K extends keyof YouTubeWatchData>(key: K, value: YouTubeWatchData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const recommendations = data.recommendations || [];

  const handleAddRecommendation = () => {
    const newRec: YouTubeWatchRecommendation = {
      id: 'yt-rec-' + Date.now(),
      title: '',
      channelName: '',
      channelAvatar: '',
      views: '',
      uploadTime: '',
      duration: '',
      thumbnailUrl: '',
    };
    updateField('recommendations', [...recommendations, newRec]);
  };

  const handleUpdateRecommendation = (
    index: number,
    field: keyof YouTubeWatchRecommendation,
    val: string
  ) => {
    const updated = [...recommendations];
    updated[index] = { ...updated[index], [field]: val };
    updateField('recommendations', updated);
  };

  const handleDeleteRecommendation = (index: number) => {
    updateField(
      'recommendations',
      recommendations.filter((_, i) => i !== index)
    );
  };

  const handleMoveRecommendation = (index: number, direction: 'up' | 'down') => {
    const target = direction === 'up' ? index - 1 : index + 1;
    if (target < 0 || target >= recommendations.length) return;
    const updated = [...recommendations];
    const [moved] = updated.splice(index, 1);
    updated.splice(target, 0, moved);
    updateField('recommendations', updated);
  };

  const allCollapsed =
    recommendations.length > 0 &&
    recommendations.every((r, idx) => Boolean(collapsedRecs[r.id || String(idx)]));

  const toggleAllCollapse = () => {
    if (allCollapsed) {
      setCollapsedRecs({});
    } else {
      const next: Record<string, boolean> = {};
      recommendations.forEach((r, idx) => {
        next[r.id || String(idx)] = true;
      });
      setCollapsedRecs(next);
    }
  };

  const currentAspectRatio =
    data.aspectRatio === '4:5' || data.aspectRatio === '1:1' ? data.aspectRatio : '9:16';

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

      <FormSectionTabs<WatchTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'video',
            label: isId ? 'Video & Channel' : 'Video & Channel',
            icon: <Video className="w-3.5 h-3.5" />,
          },
          {
            id: 'engagement',
            label: isId ? 'Aksi & Rekomen' : 'Engagement & Recs',
            icon: <ThumbsUp className="w-3.5 h-3.5" />,
            count: recommendations.length,
          },
          {
            id: 'display',
            label: isId ? 'Tampilan' : 'Display',
            icon: <LayoutGrid className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'video' && (
        <YouTubeWatchVideoTab
          data={data}
          isId={isId}
          updateField={updateField}
        />
      )}

      {activeTab === 'engagement' && (
        <YouTubeWatchEngagementTab
          data={data}
          isId={isId}
          recommendations={recommendations}
          collapsedRecs={collapsedRecs}
          setCollapsedRecs={setCollapsedRecs}
          allCollapsed={allCollapsed}
          toggleAllCollapse={toggleAllCollapse}
          updateField={updateField}
          onChange={onChange}
          onAddRecommendation={handleAddRecommendation}
          onUpdateRecommendation={handleUpdateRecommendation}
          onDeleteRecommendation={handleDeleteRecommendation}
          onMoveRecommendation={handleMoveRecommendation}
        />
      )}

      {activeTab === 'display' && (
        <YouTubeWatchDisplayTab
          data={data}
          isId={isId}
          currentAspectRatio={currentAspectRatio}
          updateField={updateField}
        />
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};

