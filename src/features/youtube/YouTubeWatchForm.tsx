import React, { useState } from 'react';
import { CharacterPreset } from '../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../components/FormSectionUI';
import { PlaySquare, User, MessageSquare } from 'lucide-react';

export interface YouTubeWatchData {
  videoTitle: string;
  videoThumbnail: string;
  currentTime: string;
  totalTime: string;
  viewsCount: string;
  timeAgo: string;
  channelName: string;
  channelAvatar: string;
  subscribers: string;
  likesCount: string;
  commentsCount: string;
  topCommentUser: string;
  topCommentText: string;
  isLiked?: boolean;
  isSubscribed?: boolean;
  theme: 'light' | 'dark';
}

interface Props {
  data: YouTubeWatchData;
  onChange: (updated: YouTubeWatchData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const YouTubeWatchForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'video' | 'channel' | 'comment'>('video');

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
        onChange={(id) => setCat(id as 'video' | 'channel' | 'comment')}
        tabs={[
          { id: 'video', label: 'Video & Stats', icon: <PlaySquare className="w-3.5 h-3.5" /> },
          { id: 'channel', label: 'Channel', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'comment', label: 'Comments & Theme', icon: <MessageSquare className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'video' && (
        <FormCategoryCard title="Video Details" icon={<PlaySquare className="w-4 h-4 text-purple-600" />}>
          <input type="text" value={data?.videoTitle || ''} onChange={(e) => onChange({ ...data, videoTitle: e.target.value })} placeholder="Video Title" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
          <ImageUploader label="Video Frame / Thumbnail" value={data?.videoThumbnail || ''} onChange={(url) => onChange({ ...data, videoThumbnail: url })} />
          <div className="grid grid-cols-2 gap-2">
            <input type="text" value={data?.currentTime || ''} onChange={(e) => onChange({ ...data, currentTime: e.target.value })} placeholder="03:12" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
            <input type="text" value={data?.totalTime || ''} onChange={(e) => onChange({ ...data, totalTime: e.target.value })} placeholder="12:45" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
            <input type="text" value={data?.viewsCount || ''} onChange={(e) => onChange({ ...data, viewsCount: e.target.value })} placeholder="128K views" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
            <input type="text" value={data?.timeAgo || ''} onChange={(e) => onChange({ ...data, timeAgo: e.target.value })} placeholder="2 hours ago" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
            <input type="text" value={data?.likesCount || ''} onChange={(e) => onChange({ ...data, likesCount: e.target.value })} placeholder="14K" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
            <input type="text" value={data?.commentsCount || ''} onChange={(e) => onChange({ ...data, commentsCount: e.target.value })} placeholder="642" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'channel' && (
        <FormCategoryCard title="Channel" icon={<User className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-2">
            <input type="text" value={data?.channelName || ''} onChange={(e) => onChange({ ...data, channelName: e.target.value })} placeholder="Alex Studio" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
            <input type="text" value={data?.subscribers || ''} onChange={(e) => onChange({ ...data, subscribers: e.target.value })} placeholder="245K" className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs" />
          </div>
          <ImageUploader label="Channel Avatar" value={data?.channelAvatar || ''} onChange={(url) => onChange({ ...data, channelAvatar: url })} cropShape="round" />
        </FormCategoryCard>
      )}

      {cat === 'comment' && (
        <FormCategoryCard title="Top Comment & Theme" icon={<MessageSquare className="w-4 h-4 text-purple-600" />}>
          <input type="text" value={data?.topCommentUser || ''} onChange={(e) => onChange({ ...data, topCommentUser: e.target.value })} placeholder="@mina_kim" className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs" />
          <textarea rows={2} value={data?.topCommentText || ''} onChange={(e) => onChange({ ...data, topCommentText: e.target.value })} placeholder="Top comment..." className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs" />
          <div className="grid grid-cols-2 gap-2">
            {(['light', 'dark'] as const).map((t) => (
              <button key={t} type="button" onClick={() => onChange({ ...data, theme: t })} className={`py-1.5 rounded-lg border text-xs font-bold capitalize cursor-pointer ${(data?.theme || 'dark') === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>{t}</button>
            ))}
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
