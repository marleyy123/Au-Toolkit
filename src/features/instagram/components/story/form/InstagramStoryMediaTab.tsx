import React from 'react';
import { X } from 'lucide-react';
import { InstagramStoryData } from '../../../../../types';
import { ImageUploader, VerifiedSelector } from '../../../../../components/FormControls';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: InstagramStoryData;
  onChange: (updated: InstagramStoryData) => void;
  updateField: <K extends keyof InstagramStoryData>(key: K, value: InstagramStoryData[K]) => void;
}

export const InstagramStoryMediaTab: React.FC<Props> = ({ data, onChange, updateField }) => {
  const { isId } = useLanguage();
  const storyCount = data.storyCount ?? 4;
  const activeStoryIndex = data.activeStoryIndex ?? 1;

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Header Cerita' : 'Story Header'}
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-700 font-semibold block">
              {isId ? 'Nama Pengguna' : 'Username'}
            </label>
            <input
              type="text"
              value={data.username || ''}
              onChange={(e) => updateField('username', e.target.value)}
              placeholder="username"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white mt-1"
            />
          </div>

          <div>
            <label className="text-xs text-slate-700 font-semibold block">
              {isId ? 'Waktu (Samping Username)' : 'Time Ago (Beside Username)'}
            </label>
            <input
              type="text"
              value={data.timeAgo || ''}
              onChange={(e) => updateField('timeAgo', e.target.value)}
              placeholder="1h"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white mt-1"
            />
          </div>
        </div>

        <ImageUploader
          label={isId ? 'Foto Profil Avatar' : 'Profile Picture Avatar'}
          value={data.avatar || ''}
          onChange={(url) => updateField('avatar', url)}
        />

        <VerifiedSelector
          value={data.verified || 'none'}
          onChange={(val) => updateField('verified', val)}
          allowIg={true}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Foto / Latar Cerita' : 'Story Photo / Backdrop'}
        </h3>

        <ImageUploader
          label={isId ? 'Foto Utama Cerita' : 'Story Main Photo'}
          value={data.mediaImage || ''}
          onChange={(url) => updateField('mediaImage', url)}
          aspectHint={isId ? 'Vertikal 9:16 (Resolusi HD Penuh)' : '9:16 Vertical (Full HD Native)'}
          skipCompression={true}
        />
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Bilah Kemajuan Cerita & Garis' : 'Story Progress Bar & Lines'}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-800">
                {isId ? 'Jumlah Garis Cerita' : 'Number of Story Lines'}
              </label>
              {(data.storyCount ?? 0) > 0 && (
                <button
                  type="button"
                  title={isId ? 'Hapus garis cerita' : 'Remove story lines'}
                  onClick={() => onChange({ ...data, storyCount: 0, activeStoryIndex: 0 })}
                  className="text-[10px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-0.5 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>{isId ? 'Hapus' : 'Clear'}</span>
                </button>
              )}
            </div>
            <input
              type="number"
              min={0}
              max={20}
              value={data.storyCount === 0 ? '' : (data.storyCount ?? '')}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === '') {
                  onChange({ ...data, storyCount: 0, activeStoryIndex: 0 });
                  return;
                }
                const parsed = parseInt(raw, 10);
                if (Number.isNaN(parsed)) return;
                const val = Math.max(0, Math.min(20, parsed));
                if (activeStoryIndex > val) {
                  onChange({ ...data, storyCount: val, activeStoryIndex: val });
                } else {
                  updateField('storyCount', val);
                }
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
              placeholder="0 (none)"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-800">
                {isId ? 'Indeks Garis Aktif' : 'Active Line Index'}
              </label>
              {(data.activeStoryIndex ?? 0) > 0 && (
                <button
                  type="button"
                  title={isId ? 'Hapus indeks aktif' : 'Clear active index'}
                  onClick={() => updateField('activeStoryIndex', 0)}
                  className="text-[10px] font-bold text-rose-500 hover:text-rose-600 flex items-center gap-0.5 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                  <span>{isId ? 'Hapus' : 'Clear'}</span>
                </button>
              )}
            </div>
            <input
              type="number"
              min={0}
              max={Math.max(1, storyCount)}
              value={data.activeStoryIndex === undefined || data.activeStoryIndex === 0 ? '' : Math.min(data.activeStoryIndex, Math.max(1, storyCount))}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === '') {
                  updateField('activeStoryIndex', 0);
                  return;
                }
                const parsed = parseInt(raw, 10);
                if (Number.isNaN(parsed)) return;
                const val = Math.max(0, Math.min(Math.max(1, storyCount), parsed));
                updateField('activeStoryIndex', val);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
              placeholder="0 (none)"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-800 block mb-1">
              {isId ? 'Kemajuan Garis (%)' : 'Line Progress (%)'}
            </label>
            <input
              type="number"
              min={0}
              max={100}
              value={data.activeStoryProgress ?? ''}
              onChange={(e) => {
                const raw = e.target.value;
                if (raw === '') {
                  updateField('activeStoryProgress', undefined);
                  return;
                }
                const parsed = parseInt(raw, 10);
                if (Number.isNaN(parsed)) return;
                const val = Math.max(0, Math.min(100, parsed));
                updateField('activeStoryProgress', val);
              }}
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
              placeholder="50"
            />
          </div>
        </div>

        <div className="flex items-center space-x-2 pt-1">
          <span className="text-[11px] font-semibold text-slate-500">{isId ? 'Preset Cepat:' : 'Quick Presets:'}</span>
          {[25, 50, 75, 100].map((pct) => (
            <button
              key={pct}
              type="button"
              onClick={() => updateField('activeStoryProgress', pct)}
              className={`px-2 py-0.5 text-[11px] font-bold rounded border transition-all cursor-pointer ${
                (data.activeStoryProgress ?? 50) === pct
                  ? 'bg-purple-600 border-purple-600 text-white'
                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {pct}%
            </button>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 text-xs pt-2">
          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={!!data.isCloseFriends}
              onChange={(e) => updateField('isCloseFriends', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span className="text-xs">{isId ? 'Teman Dekat' : 'Close Friends'}</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={data.showReplyBar}
              onChange={(e) => updateField('showReplyBar', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span>{isId ? 'Tampilkan Bilah Bawah "Kirim pesan..."' : 'Show Bottom "Send message..." Bar'}</span>
          </label>
        </div>
      </div>
    </>
  );
};
