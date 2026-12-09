import React, { useRef, useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { Clapperboard, Music, Sliders, Upload, Trash2, Sun, Moon } from 'lucide-react';

export interface InstagramReelsData {
  username: string;
  avatar: string;
  videoImage: string;
  caption: string;
  audioTitle: string;
  audioUrl?: string;
  audioCover?: string;
  isAudioPlaying?: boolean;
  likesCount: string;
  commentsCount: string;
  sharesCount: string;
  isLiked?: boolean;
  isFollowing?: boolean;
  theme?: 'light' | 'dark';
  textScale?: number;
}

interface Props {
  data: InstagramReelsData;
  onChange: (updated: InstagramReelsData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const InstagramReelsForm: React.FC<Props> = ({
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
  const [cat, setCat] = useState<'content' | 'audio' | 'stats'>('content');
  const audioInputRef = useRef<HTMLInputElement>(null);

  const updateField = <K extends keyof InstagramReelsData>(key: K, value: InstagramReelsData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange({
          ...data,
          audioUrl: reader.result,
          isAudioPlaying: true,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const safeTheme = data?.theme === 'light' ? 'light' : 'dark';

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
        onChange={(id) => setCat(id as 'content' | 'audio' | 'stats')}
        tabs={[
          { id: 'content', label: 'Reel & Media', icon: <Clapperboard className="w-3.5 h-3.5" /> },
          { id: 'audio', label: 'Audio Player', icon: <Music className="w-3.5 h-3.5" /> },
          { id: 'stats', label: 'Stats & Theme', icon: <Sliders className="w-3.5 h-3.5" /> },
        ]}
      />

      {cat === 'content' && (
        <FormCategoryCard title="Reel Content" icon={<Clapperboard className="w-4 h-4 text-purple-600" />}>
          <div>
            <label className="text-xs font-semibold block mb-1">Username</label>
            <input
              type="text"
              value={data?.username || ''}
              onChange={(e) => updateField('username', e.target.value)}
              placeholder="username"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <ImageUploader label="Avatar" value={data?.avatar || ''} onChange={(url) => updateField('avatar', url)} cropShape="round" />
            <ImageUploader label="Reel Cover / Frame" value={data?.videoImage || ''} onChange={(url) => updateField('videoImage', url)} allow916 />
          </div>
          <div>
            <label className="text-xs font-semibold block mb-1">Caption</label>
            <textarea
              rows={2}
              value={data?.caption || ''}
              onChange={(e) => updateField('caption', e.target.value)}
              placeholder="Reel caption..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs"
            />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'audio' && (
        <FormCategoryCard title="Audio Player" icon={<Music className="w-4 h-4 text-purple-600" />}>
          <div className="space-y-3">
            <div>
              <label className="text-xs font-semibold block mb-1">Audio File (.mp3 / .m4a / .wav)</label>
              <input
                ref={audioInputRef}
                type="file"
                accept="audio/*"
                onChange={handleAudioUpload}
                className="hidden"
              />
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => audioInputRef.current?.click()}
                  className="flex-1 py-2 px-3 rounded-lg border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5 text-purple-600" />
                  <span>{data?.audioUrl ? 'Replace Audio File' : 'Upload Audio File'}</span>
                </button>
                {data?.audioUrl && (
                  <button
                    type="button"
                    onClick={() => onChange({ ...data, audioUrl: '', isAudioPlaying: false })}
                    className="p-2 rounded-lg border border-rose-200 bg-rose-50 text-rose-600 hover:bg-rose-100 cursor-pointer"
                    title="Remove audio"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
              <p className="text-[11px] text-slate-500 mt-1">
                Klik piringan musik di pojok kanan bawah preview untuk memutar atau menjeda suara.
              </p>
            </div>
            <ImageUploader
              label="Audio Disc Cover (Optional)"
              value={data?.audioCover || ''}
              onChange={(url) => updateField('audioCover', url)}
              cropShape="round"
            />
          </div>
        </FormCategoryCard>
      )}

      {cat === 'stats' && (
        <FormCategoryCard title="Engagement Stats & Theme" icon={<Sliders className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs font-semibold block mb-1">Likes</label>
              <input
                type="text"
                value={data?.likesCount || ''}
                onChange={(e) => updateField('likesCount', e.target.value)}
                placeholder="24.5K"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Comments</label>
              <input
                type="text"
                value={data?.commentsCount || ''}
                onChange={(e) => updateField('commentsCount', e.target.value)}
                placeholder="412"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Shares</label>
              <input
                type="text"
                value={data?.sharesCount || ''}
                onChange={(e) => updateField('sharesCount', e.target.value)}
                placeholder="1.8K"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100">
            <label className="text-xs font-semibold block mb-1.5">Theme</label>
            <div className="grid grid-cols-2 gap-2">
              {(['light', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => updateField('theme', t)}
                  className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 capitalize cursor-pointer ${
                    safeTheme === t ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {t === 'light' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                  <span>{t}</span>
                </button>
              ))}
            </div>
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
