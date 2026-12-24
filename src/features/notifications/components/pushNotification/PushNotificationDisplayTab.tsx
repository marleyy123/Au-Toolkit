import React from 'react';
import { Image as ImageIcon, Moon, Palette, Sun } from 'lucide-react';
import { PushNotificationData } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import { FormSectionCard, FORM_LABEL_CLS, FORM_TOGGLE_CHIP_CLS } from '../../../../components/FormSectionUI';
import { toHexForPicker } from '../../../../utils/colorUtils';
import { THEME_OPTIONS } from './pushNotificationHelpers';

interface PushNotificationDisplayTabProps {
  data: PushNotificationData;
  isId: boolean;
  onChange: (updated: PushNotificationData) => void;
  updateField: <K extends keyof PushNotificationData>(key: K, value: PushNotificationData[K]) => void;
}

export const PushNotificationDisplayTab: React.FC<PushNotificationDisplayTabProps> = ({
  data,
  isId,
  onChange,
  updateField,
}) => (
  <div className="space-y-4">
    <FormSectionCard
      title={isId ? 'Latar Belakang & Rasio Kanvas' : 'Background & Canvas Aspect Ratio'}
      icon={<ImageIcon className="w-3.5 h-3.5" />}
    >
      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Unggah Gambar Latar Belakang' : 'Upload Wallpaper / Background Image'}
        </label>
        <ImageUploader
          value={data.customWallpaperUrl || ''}
          onChange={(url) => updateField('customWallpaperUrl', url)}
          title={isId ? 'Unggah Gambar Latar Belakang' : 'Upload Background Image'}
        />
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Pilihan Rasio Kanvas' : 'Canvas Aspect Ratio'}
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { id: '1:1', label: isId ? '1:1 Persegi' : '1:1 Square' },
            { id: '4:5', label: isId ? '4:5 Postingan' : '4:5 Post' },
            { id: '9:16', label: isId ? '9:16 Cerita' : '9:16 Story' },
            { id: 'auto', label: isId ? 'Ringkas' : 'Compact' },
          ].map((ratio) => (
            <button
              key={ratio.id}
              type="button"
              onClick={() => updateField('aspectRatio', ratio.id as any)}
              className={`py-2 px-2 rounded-lg border text-xs font-bold transition-all cursor-pointer truncate ${
                (data.aspectRatio || 'auto') === ratio.id
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {ratio.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex justify-between items-center mb-1">
          <label className="text-xs text-slate-700 dark:text-slate-300 font-semibold">
            {isId ? 'Lebar Banner Notifikasi' : 'Banner Width'}
          </label>
          <span className="text-xs font-bold text-purple-600 dark:text-purple-400 tabular-nums">
            {data.bannerWidthPercent || 94}%
          </span>
        </div>
        <input
          type="range"
          min={60}
          max={100}
          value={data.bannerWidthPercent || 94}
          onChange={(e) => updateField('bannerWidthPercent', parseInt(e.target.value, 10))}
          className="w-full accent-purple-600 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 font-medium">
          <span>{isId ? '60% (Ringkas)' : '60% (Compact)'}</span>
          <span>{isId ? '94% (Standar)' : '94% (Standard)'}</span>
          <span>{isId ? '100% (Penuh)' : '100% (Full)'}</span>
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <div className="flex justify-between items-center">
          <div>
            <label className="text-xs text-slate-700 dark:text-slate-300 font-semibold block">
              {isId ? 'Posisi Vertikal Banner (Y-Axis)' : 'Vertical Position (Y-Axis)'}
            </label>
            <span className="text-[10px] text-slate-500 dark:text-slate-400">
              {isId
                ? 'Geser banner ke atas atau ke bawah pada background'
                : 'Shift banner up or down on background wallpaper'}
            </span>
          </div>
          <span className="text-xs font-mono font-bold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 px-2 py-0.5 rounded-md border border-purple-200 dark:border-purple-800 tabular-nums">
            {data.verticalOffset !== undefined ? data.verticalOffset : 12}%
          </span>
        </div>

        <input
          type="range"
          min={0}
          max={85}
          step={1}
          value={data.verticalOffset !== undefined ? data.verticalOffset : 12}
          onChange={(e) => updateField('verticalOffset', parseInt(e.target.value, 10))}
          className="w-full accent-purple-600 cursor-pointer"
        />

        <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
          {[
            { label: isId ? 'Atas' : 'Top', value: 6 },
            { label: isId ? 'Atas-Tengah' : 'Upper-Mid', value: 20 },
            { label: isId ? 'Tengah' : 'Center', value: 42 },
            { label: isId ? 'Bawah-Tengah' : 'Lower-Mid', value: 62 },
            { label: isId ? 'Bawah' : 'Bottom', value: 78 },
          ].map((preset, pIdx) => {
            const isActive = (data.verticalOffset !== undefined ? data.verticalOffset : 12) === preset.value;
            return (
              <button
                key={pIdx}
                type="button"
                onClick={() => updateField('verticalOffset', preset.value)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>
    </FormSectionCard>

    <FormSectionCard
      title={isId ? 'Gaya Tampilan Banner' : 'Banner Visual Theme'}
      icon={<Palette className="w-3.5 h-3.5" />}
    >
      <div className="grid grid-cols-2 gap-2 mb-3">
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              theme: 'glass-light',
              musicCardTheme: 'light',
            })
          }
          className={`py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            (data.theme || 'glass-light') === 'glass-light' ||
            data.theme === 'solid-white'
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span>{isId ? 'Terang' : 'Light'}</span>
        </button>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...data,
              theme: 'glass-dark',
              musicCardTheme: 'dark',
            })
          }
          className={`py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            data.theme === 'glass-dark' || data.theme === 'solid-dark'
              ? 'bg-purple-600 text-white border-purple-600'
              : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span>{isId ? 'Gelap' : 'Dark'}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
        {THEME_OPTIONS.map((th) => (
          <button
            key={th.id}
            type="button"
            onClick={() => updateField('theme', th.id)}
            className={`py-2 px-2.5 rounded-lg border text-xs font-semibold transition-all cursor-pointer truncate ${
              (data.theme || 'glass-light') === th.id
                ? 'bg-purple-600 text-white border-purple-600 font-bold'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            {isId ? th.nameId : th.name}
          </button>
        ))}
      </div>

      {data.theme === 'custom' && (
        <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Warna Latar Banner' : 'Banner Background'}</label>
            <input
              type="color"
              value={toHexForPicker(data.customBgColor, '#FFFFFF')}
              onChange={(e) => updateField('customBgColor', e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 cursor-pointer"
            />
          </div>
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Warna Teks Banner' : 'Banner Text Color'}</label>
            <input
              type="color"
              value={toHexForPicker(data.customTextColor, '#18181B')}
              onChange={(e) => updateField('customTextColor', e.target.value)}
              className="w-full h-9 rounded-lg border border-slate-200 cursor-pointer"
            />
          </div>
        </div>
      )}

      <div className="flex flex-wrap gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={data.showAppIconBadge !== false}
            onChange={(e) => updateField('showAppIconBadge', e.target.checked)}
            className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
          />
          <span>{isId ? 'Lencana Ikon Aplikasi' : 'Show App Icon Badge'}</span>
        </label>
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={data.showTimestamp !== false}
            onChange={(e) => updateField('showTimestamp', e.target.checked)}
            className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
          />
          <span>{isId ? 'Tampilkan Waktu' : 'Show Timestamp'}</span>
        </label>
      </div>
    </FormSectionCard>
  </div>
);
