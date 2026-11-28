import React, { useState } from 'react';
import { CharacterPreset } from '../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../components/FormSectionUI';
import { Tv, Video, Plus, Trash2 } from 'lucide-react';

export interface YouTubeChannelVideoItem {
  id: string;
  title: string;
  views: string;
  timeAgo: string;
  duration: string;
  thumbnail: string;
}

export interface YouTubeChannelData {
  channelName: string;
  handle: string;
  subscribers: string;
  videosCount: string;
  description: string;
  avatar: string;
  banner: string;
  isSubscribed?: boolean;
  theme: 'light' | 'dark';
  videos: YouTubeChannelVideoItem[];
}

interface Props {
  data: YouTubeChannelData;
  onChange: (updated: YouTubeChannelData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const YouTubeChannelForm: React.FC<Props> = ({
  data,
  onChange,
  characters = [],
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const [cat, setCat] = useState<'channel' | 'videos'>('channel');
  const videos = data?.videos || [];

  return (
    <div className="space-y-4 text-slate-800">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSelect={onSelectCharacter}
        onSaveCurrent={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel="+ Add Folder"
      />

      <FormCategoryTabs
        activeTab={cat}
        onChange={(id) => setCat(id as 'channel' | 'videos')}
        tabs={[
          { id: 'channel', label: 'Channel Info', icon: <Tv className="w-3.5 h-3.5" /> },
          { id: 'videos', label: 'Videos', icon: <Video className="w-3.5 h-3.5" />, badge: videos.length || undefined },
        ]}
      />

      {cat === 'channel' && (
        <FormCategoryCard title="Channel Details" icon={<Tv className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-2">
            <input type="text" value={data?.channelName || ''} onChange={(e) => onChange({ ...data, channelName: e.target.value })} placeholder="Channel Name" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
            <input type="text" value={data?.handle || ''} onChange={(e) => onChange({ ...data, handle: e.target.value })} placeholder="@handle" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
            <input type="text" value={data?.subscribers || ''} onChange={(e) => onChange({ ...data, subscribers: e.target.value })} placeholder="245K subscribers" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
            <input type="text" value={data?.videosCount || ''} onChange={(e) => onChange({ ...data, videosCount: e.target.value })} placeholder="64 videos" className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
          </div>
          <textarea rows={2} value={data?.description || ''} onChange={(e) => onChange({ ...data, description: e.target.value })} placeholder="Channel description..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs" />
          <div className="grid grid-cols-2 gap-3">
            <ImageUploader label="Avatar" value={data?.avatar || ''} onChange={(url) => onChange({ ...data, avatar: url })} cropShape="round" />
            <ImageUploader label="Banner" value={data?.banner || ''} onChange={(url) => onChange({ ...data, banner: url })} />
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(['light', 'dark'] as const).map((t) => (
              <button key={t} type="button" onClick={() => onChange({ ...data, theme: t })} className={`py-1.5 rounded-lg border text-xs font-bold capitalize cursor-pointer ${(data?.theme || 'dark') === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>{t}</button>
            ))}
          </div>
        </FormCategoryCard>
      )}

      {cat === 'videos' && (
        <FormCategoryCard
          title="Channel Videos"
          icon={<Video className="w-4 h-4 text-purple-600" />}
          rightElement={
            <button
              type="button"
              onClick={() => onChange({ ...data, videos: [...videos, { id: 'ytv-' + Date.now(), title: 'New Video Title', views: '12K views', timeAgo: '2 days ago', duration: '12:04', thumbnail: '' }] })}
              className="px-2.5 py-1 rounded-lg bg-purple-600 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add
            </button>
          }
        >
          <div className="space-y-2.5">
            {videos.map((v, idx) => (
              <div key={v.id} className="p-2.5 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
                <div className="flex items-center gap-2">
                  <input type="text" value={v.title} onChange={(e) => { const next = [...videos]; next[idx] = { ...next[idx], title: e.target.value }; onChange({ ...data, videos: next }); }} className="flex-1 bg-white border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold" />
                  <button type="button" onClick={() => onChange({ ...data, videos: videos.filter((_, i) => i !== idx) })} className="p-1 text-rose-500 cursor-pointer"><Trash2 className="w-3.5 h-3.5" /></button>
                </div>
                <ImageUploader label="Thumbnail" value={v.thumbnail} onChange={(url) => { const next = [...videos]; next[idx] = { ...next[idx], thumbnail: url }; onChange({ ...data, videos: next }); }} />
              </div>
            ))}
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
