import React, { useState } from 'react';
import { TwitterProfileData, CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, VerifiedSelector, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { User, BarChart2, Moon, Sun, Lock } from 'lucide-react';
import { useLanguage } from '../../../../context/LanguageContext';

interface Props {
  data: TwitterProfileData;
  onChange: (updated: TwitterProfileData) => void;
  characters: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

export const TwitterProfileForm: React.FC<Props> = ({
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
  const { isId } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'profile-bio' | 'info-stats'>('profile-bio');

  const updateField = <K extends keyof TwitterProfileData>(key: K, value: TwitterProfileData[K]) => {
    onChange({ ...data, [key]: value });
  };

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
        activeTab={activeCategory}
        onChange={(id) => setActiveCategory(id as 'profile-bio' | 'info-stats')}
        tabs={[
          { id: 'profile-bio', label: 'Profile & Bio', icon: <User className="w-3.5 h-3.5" /> },
          { id: 'info-stats', label: 'Info & Stats', icon: <BarChart2 className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeCategory === 'profile-bio' && (
        <FormCategoryCard title="Profile and Bio" icon={<User className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold block mb-1">{isId ? 'Nama Tampilan' : 'Display Name'}</label>
              <input
                type="text"
                value={data.name || ''}
                onChange={(e) => updateField('name', e.target.value)}
                placeholder="Name"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Username (@)</label>
              <input
                type="text"
                value={data.handle || ''}
                onChange={(e) => updateField('handle', e.target.value.replace(/^@/, ''))}
                placeholder="username"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <VerifiedSelector value={data.verified || 'none'} onChange={(val) => updateField('verified', val)} />
            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
              <input
                type="checkbox"
                checked={!!data.isLocked}
                onChange={(e) => updateField('isLocked', e.target.checked)}
                className="accent-purple-600"
              />
              <Lock className="w-3.5 h-3.5 text-slate-500" />
              <span>Private / Protected</span>
            </label>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <ImageUploader label="Avatar" value={data.avatar || ''} onChange={(url) => updateField('avatar', url)} cropShape="round" />
            <ImageUploader label="Header Banner" value={data.banner || ''} onChange={(url) => updateField('banner', url)} />
          </div>

          <div>
            <label className="text-xs font-semibold block mb-1">Bio</label>
            <textarea
              rows={3}
              value={data.bio || ''}
              onChange={(e) => updateField('bio', e.target.value)}
              placeholder="Write bio..."
              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>
        </FormCategoryCard>
      )}

      {activeCategory === 'info-stats' && (
        <FormCategoryCard title="Info and Stats" icon={<BarChart2 className="w-4 h-4 text-purple-600" />}>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs font-semibold block mb-1">Location</label>
              <input
                type="text"
                value={data.location || ''}
                onChange={(e) => updateField('location', e.target.value)}
                placeholder="Jakarta, ID"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Website</label>
              <input
                type="text"
                value={data.website || ''}
                onChange={(e) => updateField('website', e.target.value)}
                placeholder="link.bio/user"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Joined</label>
              <input
                type="text"
                value={data.joinedDate || ''}
                onChange={(e) => updateField('joinedDate', e.target.value)}
                placeholder="March 2021"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="text-xs font-semibold block mb-1">Posts Count</label>
              <input
                type="text"
                value={data.postsCount || ''}
                onChange={(e) => updateField('postsCount', e.target.value)}
                placeholder="1,248"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Following</label>
              <input
                type="text"
                value={data.followingCount || ''}
                onChange={(e) => updateField('followingCount', e.target.value)}
                placeholder="342"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">Followers</label>
              <input
                type="text"
                value={data.followersCount || ''}
                onChange={(e) => updateField('followersCount', e.target.value)}
                placeholder="18.4K"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100">
            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
              <input
                type="checkbox"
                checked={!!data.isFollowing}
                onChange={(e) => updateField('isFollowing', e.target.checked)}
                className="accent-purple-600"
              />
              <span>Following State</span>
            </label>

            <div className="flex items-center gap-1.5">
              {(['light', 'dim', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => updateField('theme', t)}
                  className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 cursor-pointer ${
                    data.theme === t
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {t === 'light' ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
                  <span className="capitalize">{t}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-2">
            <span className="text-xs font-semibold text-slate-700 block">
              {isId ? 'Tampilkan Elemen Profil & Post' : 'Show Profile & Post Elements'}
            </span>
            <div className="flex flex-wrap gap-2">
              <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={data.showTopBar !== false}
                  onChange={(e) => updateField('showTopBar', e.target.checked)}
                  className="accent-purple-600"
                />
                <span>{isId ? 'Bar Atas (Nama & Search)' : 'Top Bar (Name & Search)'}</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={data.showProfileTabs !== false}
                  onChange={(e) => updateField('showProfileTabs', e.target.checked)}
                  className="accent-purple-600"
                />
                <span>{isId ? 'Tab Navigasi (Posts, Replies, Media, Likes)' : 'Navigation Tabs'}</span>
              </label>
              <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold">
                <input
                  type="checkbox"
                  checked={data.showPinnedPostName !== false}
                  onChange={(e) => updateField('showPinnedPostName', e.target.checked)}
                  className="accent-purple-600"
                />
                <span>{isId ? 'Nama di Postingan' : 'Post Author Name'}</span>
              </label>
            </div>
          </div>
        </FormCategoryCard>
      )}

      <SaveProfileButton onSave={onSaveProfile} />
    </div>
  );
};
