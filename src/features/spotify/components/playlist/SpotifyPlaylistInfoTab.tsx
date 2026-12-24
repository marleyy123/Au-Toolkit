import React, { useState } from 'react';
import {
  Disc,
  Globe,
  Lock,
  Pause,
  Play,
  Plus,
  Shuffle,
  Sliders,
  User,
  UserPlus,
} from 'lucide-react';
import { SpotifyPlaylistData } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import {
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TEXTAREA_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../../components/FormSectionUI';

interface Props {
  data: SpotifyPlaylistData;
  isId: boolean;
  onChange: (updated: SpotifyPlaylistData) => void;
  onUpdateField: <K extends keyof SpotifyPlaylistData>(
    field: K,
    value: SpotifyPlaylistData[K]
  ) => void;
}

export const SpotifyPlaylistInfoTab: React.FC<Props> = ({
  data,
  isId,
  onChange,
  onUpdateField,
}) => {
  const [newCollabName, setNewCollabName] = useState('');

  const handleAddCollaborator = () => {
    const clean = newCollabName.trim();
    if (!clean) return;
    const existing = Array.isArray(data.collaboratorNames) ? data.collaboratorNames : [];
    const nextNames = [...existing, clean];
    onChange({
      ...data,
      collaboratorNames: nextNames,
      collaboratorsCount: nextNames.length,
    });
    setNewCollabName('');
  };

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Header & Info Playlist' : 'Playlist Header & Info'}
        icon={<Disc className="w-3.5 h-3.5" />}
      >
        <ImageUploader
          label={isId ? 'Cover Playlist (1:1)' : 'Playlist Cover (1:1)'}
          value={data.coverUrl || data.coverImage || ''}
          onChange={(url) => onChange({ ...data, coverUrl: url, coverImage: url })}
          aspectHint={isId ? '1:1 Persegi' : '1:1 Square'}
          cropShape="rect"
          forceAspect={1}
          placeholder="https://example.com/playlist-cover.jpg"
        />

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Judul Playlist' : 'Playlist Title'}
          </label>
          <input
            type="text"
            value={data.title ?? ''}
            onChange={(e) => onUpdateField('title', e.target.value)}
            placeholder={isId ? 'Malam & Hujan' : 'Midnight Vibes'}
            className={FORM_INPUT_CLS}
          />
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Deskripsi Playlist' : 'Playlist Description'}
          </label>
          <textarea
            rows={2}
            value={data.description ?? ''}
            onChange={(e) => onUpdateField('description', e.target.value)}
            placeholder={
              isId
                ? 'Lagu-lagu tenang untuk menemani perjalanan pulang tengah malam.'
                : 'Quiet late-night tracks for the ride home.'
            }
            className={FORM_TEXTAREA_CLS}
          />
        </div>

        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 dark:text-slate-200">
            <User className="w-3.5 h-3.5 text-purple-500" />
            <span>{isId ? 'Pembuat Playlist' : 'Playlist Creator'}</span>
          </div>

          <input
            type="text"
            value={data.creatorName ?? ''}
            onChange={(e) => onUpdateField('creatorName', e.target.value)}
            placeholder="username"
            className={FORM_INPUT_CLS}
          />

          <ImageUploader
            label={isId ? 'Foto Profil Pembuat' : 'Creator Avatar'}
            value={data.creatorAvatar || ''}
            onChange={(url) => onUpdateField('creatorAvatar', url)}
            aspectHint={isId ? '1:1 Bulat' : '1:1 Circle'}
            cropShape="round"
            forceAspect={1}
            placeholder="https://example.com/avatar.jpg"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Visibilitas Playlist' : 'Visibility'}
            </label>
            <button
              type="button"
              onClick={() => onUpdateField('isPublic', !data.isPublic)}
              className={`w-full px-3 py-1.5 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                data.isPublic
                  ? 'border-emerald-500/60 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                  : 'border-amber-500/60 bg-amber-500/10 text-amber-600 dark:text-amber-400'
              }`}
            >
              {data.isPublic ? (
                <>
                  <Globe className="w-3.5 h-3.5" />
                  <span>{isId ? 'Publik' : 'Public'}</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5" />
                  <span>{isId ? 'Privat' : 'Private'}</span>
                </>
              )}
            </button>
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Total Durasi (Opsional)' : 'Duration Override'}
            </label>
            <input
              type="text"
              value={data.totalDurationOverride ?? ''}
              onChange={(e) => onUpdateField('totalDurationOverride', e.target.value)}
              placeholder={isId ? 'Otomatis dari lagu' : 'Auto from songs'}
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>

        <div className={FORM_SUBBOX_CLS}>
          <label className="text-xs font-semibold flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
            <UserPlus className="w-3.5 h-3.5 text-purple-500" />
            <span>{isId ? 'Kolaborator Playlist' : 'Collaborators'}</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newCollabName}
              onChange={(e) => setNewCollabName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAddCollaborator();
                }
              }}
              placeholder={isId ? 'Tambah username...' : 'Add username...'}
              className={`${FORM_INPUT_CLS} flex-1`}
            />
            <button
              type="button"
              onClick={handleAddCollaborator}
              className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer shrink-0 transition-colors"
            >
              +
            </button>
          </div>
          {(data.collaboratorNames || []).length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {(data.collaboratorNames || []).map((name, i) => (
                <span
                  key={`${name}-${i}`}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200"
                >
                  @{name}
                  <button
                    type="button"
                    onClick={() => {
                      const next = (data.collaboratorNames || []).filter((_, idx) => idx !== i);
                      onChange({
                        ...data,
                        collaboratorNames: next,
                        collaboratorsCount: next.length,
                      });
                    }}
                    className="text-rose-500 hover:text-rose-400 cursor-pointer ml-0.5"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Action Bar & Navigasi' : 'Action Bar & Navigation'}
        icon={<Sliders className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => onUpdateField('isSaved', !data.isSaved)}
            className={`py-2 px-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
              data.isSaved
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span className="truncate">
              {data.isSaved ? (isId ? 'Disimpan' : 'Saved') : isId ? 'Tambahkan' : 'Save'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateField('isShuffle', !data.isShuffle)}
            className={`py-2 px-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
              data.isShuffle
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
            <span className="truncate">{isId ? 'Acak' : 'Shuffle'}</span>
          </button>

          <button
            type="button"
            onClick={() => onUpdateField('isPlaying', !data.isPlaying)}
            className={`py-2 px-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
              data.isPlaying
                ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
            }`}
          >
            {data.isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span className="truncate">
              {data.isPlaying ? (isId ? 'Diputar' : 'Playing') : isId ? 'Dijeda' : 'Paused'}
            </span>
          </button>
        </div>

        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={data.showAddSongsButton !== false}
            onChange={(e) => onUpdateField('showAddSongsButton', e.target.checked)}
            className="accent-purple-600 rounded"
          />
          <span>
            {isId ? 'Tampilkan tombol "Tambahkan lagu"' : 'Show "Add songs" outline button'}
          </span>
        </label>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Menu Bottom Navigation Aktif' : 'Active Bottom Nav Tab'}
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'home', label: 'Home' },
                { id: 'search', label: 'Search' },
                { id: 'library', label: 'Your Library' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => onUpdateField('activeNavTab', tab.id)}
                className={`py-1.5 px-2 rounded-lg border text-xs font-bold cursor-pointer transition-colors truncate ${
                  (data.activeNavTab || 'library') === tab.id
                    ? 'border-purple-600 bg-purple-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </FormSectionCard>
    </div>
  );
};
