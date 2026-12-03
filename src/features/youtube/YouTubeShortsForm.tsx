import React, { useState } from 'react';
import { CharacterPreset, YouTubeShortsData } from '../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../components/FormControls';
import {
  FormSectionTabs,
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_LABEL_CLS,
} from '../../components/FormSectionUI';
import { Bookmark, Film, Heart, LayoutGrid, Moon, Sun, User } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface Props {
  data: YouTubeShortsData;
  onChange: (updated: YouTubeShortsData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

type ShortsTab = 'media' | 'engagement';

export const YouTubeShortsForm: React.FC<Props> = ({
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
  const [activeTab, setActiveTab] = useState<ShortsTab>('media');

  const updateField = <K extends keyof YouTubeShortsData>(
    key: K,
    value: YouTubeShortsData[K]
  ) => {
    onChange({ ...data, [key]: value });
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

      <FormSectionTabs<ShortsTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          {
            id: 'media',
            label: isId ? 'Media & Channel' : 'Media & Channel',
            icon: <Film className="w-3.5 h-3.5" />,
          },
          {
            id: 'engagement',
            label: isId ? 'Interaksi & Rasio' : 'Engagement & Ratio',
            icon: <Heart className="w-3.5 h-3.5" />,
          },
        ]}
      />

      {activeTab === 'media' && (
        <div className="space-y-4">
          <FormSectionCard
            title={isId ? 'Media YouTube Shorts' : 'YouTube Shorts Media'}
            icon={<Film className="w-3.5 h-3.5" />}
          >
            <ImageUploader
              label={isId ? 'Foto / Frame Video Shorts' : 'Shorts Video / Frame Photo'}
              value={data.videoUrl || ''}
              onChange={(url) => updateField('videoUrl', url)}
              onClear={() => updateField('videoUrl', '')}
              aspectRatio="9:16"
            />

            <ImageUploader
              label={isId ? 'Cover Musik / Suara Pojok Kanan Bawah (Opsional)' : 'Bottom-Right Sound Cover (Optional)'}
              value={data.soundCoverUrl || ''}
              onChange={(url) => updateField('soundCoverUrl', url)}
              onClear={() => updateField('soundCoverUrl', '')}
              aspectRatio="1:1"
            />
          </FormSectionCard>

          <FormSectionCard
            title={isId ? 'Channel & Judul Short' : 'Channel & Short Title'}
            icon={<User className="w-3.5 h-3.5" />}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Username Channel (@Username)' : 'Channel Handle (@Username)'}
                </label>
                <input
                  type="text"
                  value={data.channelHandle || ''}
                  onChange={(e) => updateField('channelHandle', e.target.value)}
                  placeholder="@username"
                  className={`${FORM_INPUT_CLS} font-semibold`}
                />
              </div>

              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Status Subscribe' : 'Subscribe Status'}
                </label>
                <button
                  type="button"
                  onClick={() => updateField('isSubscribed', !data.isSubscribed)}
                  className={`w-full py-1.5 px-3 rounded-lg text-xs font-bold border cursor-pointer transition-colors ${
                    data.isSubscribed
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {data.isSubscribed ? (isId ? 'Disubscribe' : 'Subscribed') : 'Subscribe'}
                </button>
              </div>
            </div>

            <ImageUploader
              label={isId ? 'Foto Profil Channel' : 'Channel Profile Photo'}
              value={data.channelAvatar || ''}
              onChange={(url) => updateField('channelAvatar', url)}
              onClear={() => updateField('channelAvatar', '')}
              aspectRatio="1:1"
            />

            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Judul / Caption Short' : 'Short Title / Caption'}
              </label>
              <textarea
                rows={2}
                value={data.caption || ''}
                onChange={(e) => updateField('caption', e.target.value)}
                placeholder={isId ? 'Judul atau caption Short...' : 'Short title or caption...'}
                className={FORM_TEXTAREA_CLS}
              />
            </div>
          </FormSectionCard>
        </div>
      )}

      {activeTab === 'engagement' && (
        <div className="space-y-4">
          <FormSectionCard
            title={isId ? 'Interaksi & Label Tombol' : 'Engagement & Button Labels'}
            icon={<Heart className="w-3.5 h-3.5" />}
          >
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Jumlah Like' : 'Likes Count'}
                </label>
                <input
                  type="text"
                  value={data.likesCount || ''}
                  onChange={(e) => updateField('likesCount', e.target.value)}
                  placeholder={isId ? 'Contoh: 56 rb' : 'e.g. 56K'}
                  className={`${FORM_INPUT_CLS} font-semibold`}
                />
              </div>

              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Jumlah Komentar' : 'Comments Count'}
                </label>
                <input
                  type="text"
                  value={data.commentsCount || ''}
                  onChange={(e) => updateField('commentsCount', e.target.value)}
                  placeholder="440"
                  className={`${FORM_INPUT_CLS} font-semibold`}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Label Tombol Simpan' : 'Save Button Label'}
                </label>
                <input
                  type="text"
                  value={data.saveLabel || ''}
                  onChange={(e) => updateField('saveLabel', e.target.value)}
                  placeholder={isId ? 'Simpan' : 'Save'}
                  className={FORM_INPUT_CLS}
                />
              </div>

              <div>
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Label Tombol Bagikan' : 'Share Button Label'}
                </label>
                <input
                  type="text"
                  value={data.shareLabel || ''}
                  onChange={(e) => updateField('shareLabel', e.target.value)}
                  placeholder={isId ? 'Bagikan' : 'Share'}
                  className={FORM_INPUT_CLS}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => updateField('isLiked', !data.isLiked)}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  data.isLiked
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Heart className="w-3.5 h-3.5" />
                <span>{data.isLiked ? (isId ? 'Disukai' : 'Liked') : (isId ? 'Suka' : 'Like')}</span>
              </button>

              <button
                type="button"
                onClick={() => updateField('isSaved', !data.isSaved)}
                className={`py-1.5 px-3 rounded-lg text-xs font-bold border flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                  data.isSaved
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{data.isSaved ? (isId ? 'Tersimpan' : 'Saved') : (isId ? 'Simpan' : 'Save')}</span>
              </button>
            </div>
          </FormSectionCard>

          <FormSectionCard
            title={isId ? 'Tema & Rasio Layar' : 'Theme & Aspect Ratio'}
            icon={<LayoutGrid className="w-3.5 h-3.5" />}
          >
            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Mode Tema (Light / Dark)' : 'Theme Mode (Light / Dark)'}
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => updateField('theme', 'light')}
                  className={`py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    (data.theme || 'light') === 'light'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Sun className="w-3.5 h-3.5" />
                  <span>{isId ? 'Terang' : 'Light'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => updateField('theme', 'dark')}
                  className={`py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
                    data.theme === 'dark'
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  <Moon className="w-3.5 h-3.5" />
                  <span>{isId ? 'Gelap' : 'Dark'}</span>
                </button>
              </div>
            </div>

            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Rasio Layar' : 'Aspect Ratio'}
              </label>
              <div className="grid grid-cols-3 gap-2">
              {(['9:16', '4:5', '1:1'] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => updateField('aspectRatio', ratio)}
                  className={`py-1.5 px-2 rounded-lg border text-xs font-bold transition-colors cursor-pointer text-center ${
                    currentAspectRatio === ratio
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {ratio}
                </button>
              ))}
              </div>
            </div>
          </FormSectionCard>
        </div>
      )}

      {onSaveProfile && <SaveProfileButton onSave={onSaveProfile} />}
    </div>
  );
};

