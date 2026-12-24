import React from 'react';
import { Type } from 'lucide-react';
import { PreviewTextSize, TwitterPostData } from '../../../../../types';
import { ImageUploader, MultiImageUploader, VerifiedSelector } from '../../../../../components/FormControls';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: TwitterPostData;
  onChange: (updated: TwitterPostData) => void;
  updateField: <K extends keyof TwitterPostData>(key: K, value: TwitterPostData[K]) => void;
}

export const TwitterPostTab: React.FC<Props> = ({ data, onChange, updateField }) => {
  const { isId } = useLanguage();
  const currentScale =
    data.textScale ??
    (data.previewTextSize === 'sm' ? 90 : data.previewTextSize === 'lg' ? 115 : data.previewTextSize === 'xl' ? 130 : 100);

  return (
    <>
      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Identitas Pengguna & Profil' : 'User Identity & Profile'}
        </h3>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-slate-700 font-semibold block">
              {isId ? 'Nama Tampilan' : 'Display Name'}
            </label>
            <input
              type="text"
              value={data.name || ''}
              onChange={(e) => updateField('name', e.target.value)}
              placeholder="Name"
              className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white mt-1"
            />
          </div>

          <div>
            <label className="text-xs text-slate-700 font-semibold block">
              {isId ? 'Nama Pengguna / Handle' : 'Username / Handle'}
            </label>
            <div className="relative mt-1">
              <span className="absolute left-2.5 top-1.5 text-xs text-slate-400 font-bold">@</span>
              <input
                type="text"
                value={(data.handle || '').replace(/^@/, '')}
                onChange={(e) => updateField('handle', (e.target.value || '').replace(/^@/, ''))}
                placeholder="username"
                className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-7 pr-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
              />
            </div>
          </div>
        </div>

        <ImageUploader
          label="Profile Picture Avatar"
          value={data.avatar || ''}
          onChange={(url) => updateField('avatar', url)}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <VerifiedSelector
            value={data.verified}
            onChange={(val) => updateField('verified', val)}
            onlyNoneAndBlue={true}
          />

          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-2 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={!!data.isLocked}
              onChange={(e) => updateField('isLocked', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span className="text-xs">{isId ? 'Akun Privat (Ikon Gembok)' : 'Private Account (Lock Icon)'}</span>
          </label>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
          {isId ? 'Konten Tweet & Media' : 'Post Content & Media'}
        </h3>

        <div>
          <div className="flex justify-between items-center text-xs text-slate-700 font-semibold mb-1">
            <span>{isId ? 'Membalas ke (Opsional)' : 'Replying To (Optional)'}</span>
            <span className="text-[10px] text-slate-400">{isId ? 'Kosongkan jika bukan balasan' : 'Leave blank if top-level tweet'}</span>
          </div>
          <input
            type="text"
            value={data.replyingTo || ''}
            onChange={(e) => updateField('replyingTo', e.target.value)}
            placeholder="e.g. username (without @)"
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
          />
        </div>

        <div>
          <label className="text-xs text-slate-700 font-semibold mb-1 block">
            {isId ? 'Teks Tweet' : 'Tweet Text'}
          </label>
          <textarea
            rows={3}
            value={data.content || ''}
            onChange={(e) => updateField('content', e.target.value)}
            placeholder="Your text goes here..."
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white leading-relaxed resize-y"
          />
        </div>

        <MultiImageUploader
          label={isId ? 'Lampiran Media (Maks 4 Gambar)' : 'Attached Media (Up to 4 Images)'}
          images={data.mediaImages || []}
          onChange={(imgs) => updateField('mediaImages', imgs)}
          maxImages={4}
        />

        <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700 font-semibold w-max mt-2">
          <input
            type="checkbox"
            checked={data.showPlayButton ?? false}
            onChange={(e) => updateField('showPlayButton', e.target.checked)}
            className="rounded text-purple-600 focus:ring-0 accent-purple-600"
          />
          <span className="text-xs">{isId ? 'Tampilkan Ikon Tombol Putar Video' : 'Show Video Play Button Icon'}</span>
        </label>
      </div>

      <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-xs">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
            {isId ? 'Pengaturan Tweet Kutipan' : 'Quote Tweet Settings'}
          </h3>
          <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1 rounded-lg text-slate-700 font-semibold">
            <input
              type="checkbox"
              checked={!!data.showQuoteTweet}
              onChange={(e) => updateField('showQuoteTweet', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span className="text-xs">{isId ? 'Aktifkan Tweet Kutipan' : 'Enable Quote Tweet'}</span>
          </label>
        </div>

        {data.showQuoteTweet && (
          <div className="space-y-3 pt-2 border-t border-slate-100">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs text-slate-700 font-semibold block">Quote Name</label>
                <input
                  type="text"
                  value={data.quoteTweetName || ''}
                  onChange={(e) => updateField('quoteTweetName', e.target.value)}
                  placeholder="Name"
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 mt-1"
                />
              </div>

              <div>
                <label className="text-xs text-slate-700 font-semibold block">Quote Handle & Date</label>
                <div className="grid grid-cols-2 gap-2 mt-1">
                  <input
                    type="text"
                    value={(data.quoteTweetHandle || '').replace(/^@/, '')}
                    onChange={(e) => updateField('quoteTweetHandle', (e.target.value || '').replace(/^@/, ''))}
                    placeholder="username"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  <input
                    type="text"
                    value={data.quoteTweetDate || ''}
                    onChange={(e) => updateField('quoteTweetDate', e.target.value)}
                    placeholder="15/07/26"
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                </div>
              </div>
            </div>

            <VerifiedSelector
              value={data.quoteTweetVerified || 'none'}
              onChange={(val) => updateField('quoteTweetVerified', val)}
            />

            <ImageUploader
              label="Quote Profile Avatar"
              value={data.quoteTweetAvatar || ''}
              onChange={(url) => updateField('quoteTweetAvatar', url)}
            />

            <div>
              <label className="text-xs text-slate-700 font-semibold mb-1 block">Quote Tweet Text</label>
              <textarea
                rows={2}
                value={data.quoteTweetContent || ''}
                onChange={(e) => updateField('quoteTweetContent', e.target.value)}
                placeholder="Quote tweet content..."
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <MultiImageUploader
              label="Quote Attached Images (Grid 2-col)"
              images={data.quoteTweetImages || []}
              onChange={(imgs) => updateField('quoteTweetImages', imgs)}
              maxImages={2}
            />

            <label className="flex items-center space-x-2 cursor-pointer bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-700 font-semibold w-max">
              <input
                type="checkbox"
                checked={data.quoteTweetShowPlayButton ?? true}
                onChange={(e) => updateField('quoteTweetShowPlayButton', e.target.checked)}
                className="rounded text-purple-600 focus:ring-0 accent-purple-600"
              />
              <span className="text-xs">Show Video Play Button Icon</span>
            </label>
          </div>
        )}

        <div className="pt-3 border-t border-slate-100 space-y-2">
          <div className="flex items-center justify-between">
            <label className="text-xs text-slate-700 font-semibold flex items-center gap-1.5">
              <Type className="w-3.5 h-3.5 text-purple-600" />
              <span>{isId ? 'Ukuran Font Menyeluruh' : 'Overall Font Size'}</span>
            </label>
            <span className="text-[11px] font-bold text-purple-600 tabular-nums">{currentScale}%</span>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {([
              { value: 'sm', scale: 90, label: 'Small' },
              { value: 'md', scale: 100, label: 'Normal' },
              { value: 'lg', scale: 115, label: 'Large' },
              { value: 'xl', scale: 130, label: 'XL' },
            ] as { value: PreviewTextSize; scale: number; label: string }[]).map((opt) => {
              const isSelected = currentScale === opt.scale;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => onChange({ ...data, previewTextSize: opt.value, textScale: opt.scale })}
                  className={`py-1.5 px-2 rounded-lg border text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-purple-600 text-white border-purple-600 shadow-xs'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
          <input
            type="range"
            min={85}
            max={140}
            step={5}
            value={currentScale}
            onChange={(e) => onChange({ ...data, textScale: Number(e.target.value) })}
            className="w-full accent-purple-600 cursor-pointer"
          />
        </div>
      </div>
    </>
  );
};
