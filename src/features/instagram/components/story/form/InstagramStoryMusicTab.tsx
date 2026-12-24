import React from 'react';
import { Link2, Loader2, Music } from 'lucide-react';
import { InstagramStoryData } from '../../../../../types';
import { ImageUploader } from '../../../../../components/FormControls';
import { useLanguage } from '../../../../../context/LanguageContext';

interface Props {
  data: InstagramStoryData;
  onChange: (updated: InstagramStoryData) => void;
  updateField: <K extends keyof InstagramStoryData>(key: K, value: InstagramStoryData[K]) => void;
  musicLinkInput: string;
  setMusicLinkInput: (val: string) => void;
  isImportingMusic: boolean;
  musicImportStatus: { type: 'idle' | 'success' | 'error'; message: string };
  handleImportMusicFromLink: () => void;
}

export const InstagramStoryMusicTab: React.FC<Props> = ({
  data,
  onChange,
  updateField,
  musicLinkInput,
  setMusicLinkInput,
  isImportingMusic,
  musicImportStatus,
  handleImportMusicFromLink,
}) => {
  const { isId } = useLanguage();
  const hasAnyMusicData = Boolean(
    data.musicTitle?.trim() || data.musicArtist?.trim() || data.musicCover?.trim() || data.musicLyrics?.trim()
  );
  const isMusicStickerEnabled = data.showMusicSticker ?? hasAnyMusicData;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-4 shadow-xs">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h3 className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Music className="w-3.5 h-3.5 text-purple-600" />
            <span>{isId ? 'Music Display Player (4 Tipe)' : 'Music Display Player (4 Types)'}</span>
          </h3>
          <p className="text-[11px] text-slate-500 font-medium">
            {isId
              ? 'Tampilkan stiker pemutar musik (Pill, Album Card, Lirik, Minimal) di layar Story & bisa digeser langsung'
              : 'Display draggable music player sticker (Pill, Album Card, Lyrics, Minimal) on Story canvas'}
          </p>
        </div>
        <label className="flex items-center space-x-2 cursor-pointer bg-purple-50 border border-purple-200 px-3 py-1.5 rounded-xl text-purple-700 font-bold text-xs shadow-2xs shrink-0">
          <input
            type="checkbox"
            checked={isMusicStickerEnabled}
            onChange={(e) => updateField('showMusicSticker', e.target.checked)}
            className="rounded text-purple-600 focus:ring-0 w-4 h-4 accent-purple-600"
          />
          <span>{isId ? 'Tampilkan Player' : 'Show Player'}</span>
        </label>
      </div>

      <div>
        <label className="text-xs font-bold text-slate-800 block mb-1.5">
          {isId ? 'Gaya Pemutar Musik (4 Tipe)' : 'Music Display Player Style (4 Types)'}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {([
            { id: 'pill', label: 'Pill', desc: isId ? 'Kapsul Horizontal' : 'Horizontal Pill' },
            { id: 'card', label: 'Album Card', desc: isId ? 'Kartu Persegi' : 'Square Album' },
            { id: 'lyrics', label: isId ? 'Lirik' : 'Lyrics', desc: isId ? 'Teks Lirik Lagu' : 'Song Lyrics' },
            { id: 'minimal', label: 'Minimal', desc: isId ? 'Cover & Teks' : 'Clean Minimal' },
          ] as const).map((styleOpt) => {
            const active = (data.musicStyle || 'pill') === styleOpt.id;
            return (
              <button
                key={styleOpt.id}
                type="button"
                onClick={() => {
                  onChange({
                    ...data,
                    musicStyle: styleOpt.id,
                    showMusicSticker: true,
                  });
                }}
                className={`py-2 px-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-purple-600 text-white border-purple-600 shadow-xs ring-2 ring-purple-300/60'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="text-xs font-bold">{styleOpt.label}</div>
                <div className={`text-[10px] ${active ? 'text-purple-100' : 'text-slate-500'}`}>{styleOpt.desc}</div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="bg-purple-50/70 border border-purple-200/80 rounded-xl p-3 space-y-2">
        <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
          <Link2 className="w-3.5 h-3.5 text-purple-600" />
          <span>{isId ? 'Salin Otomatis dari Link Spotify / YouTube' : 'Auto-Import from Spotify / YouTube Link'}</span>
        </label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={musicLinkInput}
            onChange={(e) => setMusicLinkInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleImportMusicFromLink();
              }
            }}
            placeholder={isId ? 'Tempel link lagu Spotify atau YouTube...' : 'Paste Spotify or YouTube track link...'}
            className="flex-1 bg-white border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <button
            type="button"
            disabled={isImportingMusic}
            onClick={handleImportMusicFromLink}
            className="px-3 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 disabled:opacity-60 text-white text-xs font-bold cursor-pointer flex items-center gap-1.5 shrink-0"
          >
            {isImportingMusic && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
            <span>{isId ? 'Muat' : 'Import'}</span>
          </button>
        </div>
        {musicImportStatus.type !== 'idle' && (
          <p className={`text-[11px] font-semibold ${musicImportStatus.type === 'success' ? 'text-emerald-700' : 'text-rose-600'}`}>
            {musicImportStatus.message}
          </p>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">{isId ? 'Judul Lagu' : 'Song Title'}</label>
          <input
            type="text"
            value={data.musicTitle ?? ''}
            onChange={(e) => updateField('musicTitle', e.target.value)}
            placeholder={isId ? 'Judul lagu...' : 'Song title...'}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
          />
        </div>
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">{isId ? 'Nama Artis' : 'Artist Name'}</label>
          <input
            type="text"
            value={data.musicArtist ?? ''}
            onChange={(e) => updateField('musicArtist', e.target.value)}
            placeholder={isId ? 'Nama artis...' : 'Artist name...'}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white"
          />
        </div>
      </div>

      <ImageUploader
        label={isId ? 'Cover Album / Foto Lagu' : 'Album Cover Art'}
        value={data.musicCover || ''}
        onChange={(url) => updateField('musicCover', url)}
        onClear={() => updateField('musicCover', '')}
      />

      {(data.musicStyle || 'pill') === 'lyrics' && (
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1">
            {isId ? 'Teks Lirik Lagu (Pisahkan baris dengan Enter)' : 'Song Lyrics (Separate lines with Enter)'}
          </label>
          <textarea
            rows={3}
            value={data.musicLyrics ?? ''}
            onChange={(e) => updateField('musicLyrics', e.target.value)}
            placeholder={isId ? 'Ketik bait lirik lagu di sini...' : 'Type song lyrics lines here...'}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:bg-white resize-y"
          />
        </div>
      )}

      {((data.musicStyle || 'pill') === 'pill' || data.musicStyle === 'card') && (
        <div>
          <label className="text-xs font-semibold text-slate-700 block mb-1.5">
            {isId ? 'Warna Kartu Player' : 'Player Card Theme'}
          </label>
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'rgba(0,0,0,0.62)', label: isId ? 'Gelap Transparan' : 'Dark Glass' },
              { id: '#18181B', label: isId ? 'Hitam Solid' : 'Solid Dark' },
              { id: 'rgba(255,255,255,0.92)', label: isId ? 'Putih Cerah' : 'Light White' },
            ].map((bgOpt) => {
              const active = (data.musicCardBg || 'rgba(0,0,0,0.62)') === bgOpt.id;
              return (
                <button
                  key={bgOpt.id}
                  type="button"
                  onClick={() => updateField('musicCardBg', bgOpt.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border cursor-pointer transition-all ${
                    active
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {bgOpt.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/80 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800">
            {isId ? 'Posisi & Ukuran Player (Atau Geser di Preview)' : 'Player Position & Size (Or Drag on Preview)'}
          </span>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                musicPosX: 50,
                musicPosY: 72,
                musicScale: 100,
              })
            }
            className="px-2 py-0.5 text-[11px] font-bold bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-purple-50 cursor-pointer"
          >
            ↺ Reset
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
              <span>X</span>
              <span>{data.musicPosX ?? 50}%</span>
            </div>
            <input
              type="range"
              min={12}
              max={88}
              value={data.musicPosX ?? 50}
              onChange={(e) => updateField('musicPosX', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
              <span>Y</span>
              <span>{data.musicPosY ?? 72}%</span>
            </div>
            <input
              type="range"
              min={14}
              max={88}
              value={data.musicPosY ?? 72}
              onChange={(e) => updateField('musicPosY', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
          <div>
            <div className="flex justify-between text-[10px] font-bold text-slate-600 mb-1">
              <span>{isId ? 'Ukuran' : 'Scale'}</span>
              <span>{data.musicScale ?? 100}%</span>
            </div>
            <input
              type="range"
              min={65}
              max={145}
              value={data.musicScale ?? 100}
              onChange={(e) => updateField('musicScale', Number(e.target.value))}
              className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
