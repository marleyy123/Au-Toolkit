import React from 'react';
import { Monitor, Moon, Palette, Smartphone, Layout, Music2, Video } from 'lucide-react';
import { SpotifyPlaylistData } from '../../../../types';
import { FormSectionCard, FORM_INPUT_CLS, FORM_LABEL_CLS } from '../../../../components/FormSectionUI';
import { GRADIENT_PRESETS } from './spotifyPlaylistHelpers';

interface Props {
  data: SpotifyPlaylistData;
  isId: boolean;
  onChange: (updated: SpotifyPlaylistData) => void;
  onUpdateField: <K extends keyof SpotifyPlaylistData>(
    field: K,
    value: SpotifyPlaylistData[K]
  ) => void;
}

export const SpotifyPlaylistDisplayTab: React.FC<Props> = ({
  data,
  isId,
  onChange,
  onUpdateField,
}) => {
  const headerMiniMode = data.headerMiniPlayerMode || (data.showMiniPlayer === false ? 'header-only' : 'both');
  const mediaType = data.nowPlayingMediaType || 'song';
  const currentDevice = data.deviceName || (data.layoutMode === 'desktop' ? 'iPhone' : 'Desktop');

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Tema & Tata Letak' : 'Layout & Theme'}
        icon={<Palette className="w-3.5 h-3.5" />}
      >
        {/* Dark Mode Only Notice */}
        <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-900 text-white">
          <div className="flex items-center gap-2 text-xs font-bold">
            <Moon className="w-3.5 h-3.5 text-[#1ED760]" />
            <span>{isId ? 'Mode Tema' : 'Theme Mode'}</span>
          </div>
          <span className="px-2 py-0.5 rounded-full bg-white/10 text-[11px] font-bold text-[#1ED760]">
            Dark Mode
          </span>
        </div>

        {/* Desktop View vs Mobile View */}
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Mode Tampilan (Desktop View / Mobile)' : 'Display Mode (Desktop View / Mobile)'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdateField('layoutMode', 'mobile')}
              className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                (data.layoutMode || 'mobile') === 'mobile'
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>{isId ? 'Mobile View' : 'Mobile View'}</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateField('layoutMode', 'desktop')}
              className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                data.layoutMode === 'desktop'
                  ? 'border-purple-600 bg-purple-600 text-white'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop View</span>
            </button>
          </div>
        </div>

        {/* Header & Mini Player Mode */}
        <div>
          <label className={FORM_LABEL_CLS}>
            <span className="inline-flex items-center gap-1.5">
              <Layout className="w-3.5 h-3.5 text-purple-600" />
              <span>{isId ? 'Header & Mini Player Mode' : 'Header & Mini Player Mode'}</span>
            </span>
          </label>
          <div className="grid grid-cols-2 gap-1.5">
            {(
              [
                { id: 'both', label: isId ? 'Header + Mini Player' : 'Header + Mini Player' },
                { id: 'header-only', label: isId ? 'Header Saja' : 'Header Only' },
                { id: 'mini-only', label: isId ? 'Mini Player Saja' : 'Mini Player Only' },
                { id: 'compact', label: isId ? 'Header Ringkas' : 'Compact Header' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() =>
                  onChange({
                    ...data,
                    headerMiniPlayerMode: opt.id,
                    showMiniPlayer: opt.id !== 'header-only',
                  })
                }
                className={`py-1.5 px-2.5 rounded-lg border text-[11px] font-bold cursor-pointer transition-colors truncate ${
                  headerMiniMode === opt.id
                    ? 'border-purple-600 bg-purple-600 text-white'
                    : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Aspect Ratio */}
        {(data.layoutMode || 'mobile') === 'mobile' && (
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Mobile Aspect Ratio' : 'Mobile Aspect Ratio'}
            </label>
            <div className="grid grid-cols-4 gap-1.5">
              {(['9:16', '4:5', '1:1', 'auto'] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => onUpdateField('aspectRatio', ratio)}
                  className={`py-1.5 rounded-lg border text-xs font-bold uppercase cursor-pointer transition-colors ${
                    (data.aspectRatio || '9:16') === ratio
                      ? 'border-purple-600 bg-purple-600 text-white'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Output Device */}
        <div className="space-y-2">
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Output Device (Perangkat)' : 'Output Device'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdateField('deviceName', 'iPhone')}
              className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                currentDevice.toLowerCase() === 'iphone'
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>iPhone</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateField('deviceName', 'Desktop')}
              className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
                currentDevice.toLowerCase() === 'desktop'
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop</span>
            </button>
          </div>
          <input
            type="text"
            value={data.deviceName ?? ''}
            onChange={(e) => onUpdateField('deviceName', e.target.value)}
            placeholder={data.layoutMode === 'desktop' ? 'iPhone' : 'Desktop'}
            className={FORM_INPUT_CLS}
          />
        </div>

        {/* Now Playing Indicator (Song / Video) */}
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Indikator Sedang Diputar (Now Playing)' : 'Now Playing Indicator'}
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onUpdateField('nowPlayingMediaType', 'song')}
              className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                mediaType === 'song'
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Music2 className="w-3.5 h-3.5" />
              <span>{isId ? 'Lagu (Song)' : 'Song'}</span>
            </button>
            <button
              type="button"
              onClick={() => onUpdateField('nowPlayingMediaType', 'video')}
              className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                mediaType === 'video'
                  ? 'border-emerald-500 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                  : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              <Video className="w-3.5 h-3.5" />
              <span>{isId ? 'Video' : 'Video'}</span>
            </button>
          </div>
        </div>

        {/* Header & Mini Player Color Mood */}
        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Nuansa Warna Header & Mini Player' : 'Header & Mini Player Mood'}
          </label>
          <div className="grid grid-cols-6 gap-2">
            {GRADIENT_PRESETS.map((preset) => {
              const selected = data.headerGradientColor === preset.header;
              return (
                <button
                  key={preset.label}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...data,
                      headerGradientColor: preset.header,
                      miniPlayerBgColor: preset.mini,
                    })
                  }
                  className={`h-8 rounded-lg border cursor-pointer transition-all ${
                    selected
                      ? 'ring-2 ring-purple-500 border-white scale-105'
                      : 'border-slate-300 dark:border-white/15 opacity-85 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: preset.header }}
                  title={preset.label}
                />
              );
            })}
          </div>
        </div>
      </FormSectionCard>
    </div>
  );
};
