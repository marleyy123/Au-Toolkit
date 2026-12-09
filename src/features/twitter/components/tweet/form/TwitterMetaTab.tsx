import React from 'react';
import { Moon, RectangleVertical, Scan, Square, Sun } from 'lucide-react';
import { TwitterPostData } from '../../../../../types';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: TwitterPostData;
  onChange: (updated: TwitterPostData) => void;
  updateField: <K extends keyof TwitterPostData>(key: K, value: TwitterPostData[K]) => void;
}

export const TwitterMetaTab: React.FC<Props> = ({ data, onChange, updateField }) => {
  const { isId } = useLanguage();

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-700">
            {isId ? 'Rasio Aspek Kontainer' : 'Container Aspect Ratio'}
          </h3>
          <span className="text-[10px] text-slate-400">
            {isId ? 'Rasio kanvas X Twitter' : 'X Twitter canvas ratio'}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-2" role="group" aria-label={isId ? 'Rasio kanvas' : 'Canvas ratio'}>
          {([
            { value: '1:1', sub: isId ? 'Persegi' : 'Square', Icon: Square },
            { value: '4:5', sub: isId ? 'Potret' : 'Portrait', Icon: RectangleVertical },
            { value: '9:16', sub: isId ? 'Vertikal' : 'Vertical', Icon: RectangleVertical },
            { value: 'auto', sub: isId ? 'Bebas' : 'Fit', Icon: Scan },
          ] as const).map(({ value, sub, Icon }) => {
            const selected = (data.aspectRatio || '1:1') === value;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={selected}
                onClick={() => updateField('aspectRatio', value)}
                className={`py-3 px-1 rounded-xl border text-center transition-colors cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  selected ? 'bg-purple-600 text-white border-purple-600' : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <Icon aria-hidden="true" className={value === '9:16' ? 'w-3 h-5' : 'w-4 h-5'} />
                <span className="text-xs font-bold">{value === 'auto' ? 'Auto' : value}</span>
                <span className={`text-[10px] ${selected ? 'text-purple-100' : 'text-slate-400'}`}>{sub}</span>
              </button>
            );
          })}
        </div>
        <p className="text-[10px] text-slate-500">
          {isId ? 'Rasio tetap memotong konten di luar kanvas. Pilih Auto untuk menampilkan seluruh utas.' : 'Fixed ratios crop content outside the canvas. Choose Auto to fit the full thread.'}
        </p>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Waktu & Perangkat Klien' : 'Timestamp & Client Device'}
        </h3>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-xs text-slate-700 font-semibold">{isId ? 'Waktu' : 'Time'}</label>
            <input
              type="text"
              value={data.time || ''}
              onChange={(e) => updateField('time', e.target.value)}
              placeholder="11:24 AM"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white mt-1"
            />
          </div>

          <div>
            <label className="text-xs text-slate-700 font-semibold">{isId ? 'Tanggal' : 'Date'}</label>
            <input
              type="text"
              value={data.date || ''}
              onChange={(e) => updateField('date', e.target.value)}
              placeholder="Jul 26, 2026"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white mt-1"
            />
          </div>

          <div>
            <label className="text-xs text-slate-700 font-semibold">{isId ? 'Perangkat Klien' : 'Client Device'}</label>
            <input
              type="text"
              value={data.clientApp || ''}
              onChange={(e) => updateField('clientApp', e.target.value)}
              placeholder="Twitter for iPhone"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white mt-1"
            />
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Statistik Interaksi' : 'Engagement Stats'}
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[11px] text-slate-500 font-semibold">{isId ? 'Posting Ulang / Retweet' : 'Reposts / Retweets'}</label>
            <input
              type="text"
              value={data.retweets || ''}
              onChange={(e) => updateField('retweets', e.target.value)}
              placeholder="6K"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 mt-1 font-semibold"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-500 font-semibold">{isId ? 'Suka' : 'Likes'}</label>
            <input
              type="text"
              value={data.likes || ''}
              onChange={(e) => updateField('likes', e.target.value)}
              placeholder="40K"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 mt-1 font-semibold"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 text-xs">
          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={!!data.isLikedByMe}
              onChange={(e) => updateField('isLikedByMe', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600 cursor-pointer"
            />
            <span>{isId ? 'Disukai oleh saya' : 'Liked by me'}</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={!!data.isRetweetedByMe}
              onChange={(e) => updateField('isRetweetedByMe', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600 cursor-pointer"
            />
            <span>{isId ? 'Diposting ulang oleh saya' : 'Reposted by me'}</span>
          </label>

          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-2.5 py-1.5 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={!!(data.isBookmarkedByMe || data.isSavedByMe)}
              onChange={(e) => {
                const isChecked = e.target.checked;
                onChange({
                  ...data,
                  isBookmarkedByMe: isChecked,
                  isSavedByMe: isChecked,
                });
              }}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600 cursor-pointer"
            />
            <span>{isId ? 'Disimpan oleh saya' : 'Saved by me'}</span>
          </label>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Mode Tema' : 'Theme Mode'}
        </h3>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => updateField('theme', 'light')}
            className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-1.5 transition-all ${
              data.theme === 'light' ? 'bg-purple-600 text-white border-purple-600 shadow-sm' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>{isId ? 'Terang' : 'Light'}</span>
          </button>

          <button
            type="button"
            onClick={() => updateField('theme', 'dim')}
            className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-1.5 transition-all ${
              data.theme === 'dim' ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>{isId ? 'Biru Redup' : 'Dim Blue'}</span>
          </button>

          <button
            type="button"
            onClick={() => updateField('theme', 'dark')}
            className={`py-2 px-3 rounded-xl border text-xs font-medium flex items-center justify-center space-x-1.5 transition-all ${
              data.theme === 'dark' ? 'bg-purple-600 text-white border-purple-600 shadow-md' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>{isId ? 'Gelap Pekat' : 'Lights Out'}</span>
          </button>
        </div>
      </div>
    </>
  );
};
