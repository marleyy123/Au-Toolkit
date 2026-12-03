import React from 'react';
import { TikTokDMData } from '../../../types';
import { ImageUploader, InstagramTextSizeControl } from '../../../components/FormControls';
import { InstagramDMPreset } from '../../../data/instagramPresets';
import { toHexForPicker } from '../../../utils/colorUtils';
import {
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
} from '../../../components/FormSectionUI';
import {
  Bookmark,
  BookmarkPlus,
  Check,
  Layout,
  Moon,
  Palette,
  RotateCcw,
  Sliders,
  Sun,
  Trash2,
} from 'lucide-react';
import { ALL_TIKTOK_PRESETS } from './TikTokDMThemePresets';

interface ColorInputRowProps {
  label: string;
  value?: string;
  defaultHex: string;
  isId: boolean;
  onChange: (val: string) => void;
  onClear: () => void;
}

const ColorInputRow: React.FC<ColorInputRowProps> = ({
  label,
  value,
  defaultHex,
  isId,
  onChange,
  onClear,
}) => {
  const currentVal = value ?? '';
  const isFilled = Boolean(currentVal.trim());

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate">
          {label}
        </label>
        {isFilled && (
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] text-slate-400 hover:text-red-500 transition-colors font-mono cursor-pointer px-1 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
            title={isId ? 'Kosongkan warna' : 'Clear color'}
          >
            {isId ? 'Hapus' : 'Clear'}
          </button>
        )}
      </div>
      <div className="flex items-center space-x-2">
        <input
          type="color"
          value={toHexForPicker(currentVal, defaultHex)}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer shrink-0 p-0 bg-transparent"
        />
        <div className="relative flex-1">
          <input
            type="text"
            value={currentVal}
            placeholder={defaultHex}
            onChange={(e) => onChange(e.target.value)}
            className="w-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg pl-2 pr-7 py-1 text-xs text-slate-900 dark:text-slate-100 font-mono focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          {isFilled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 p-0.5 rounded cursor-pointer transition-colors"
              title={isId ? 'Kosongkan warna' : 'Clear color'}
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface TikTokDMThemeTabProps {
  safeData: TikTokDMData;
  isId: boolean;
  t: (key: string, fallback?: string) => string;
  currentThemeMode: 'light' | 'dark';
  isCustomThemeActive: boolean;
  savedCustomThemes: InstagramDMPreset[];
  newThemeName: string;
  setNewThemeName: (val: string) => void;
  saveSuccessMsg: boolean;
  showFineTuneColors: boolean;
  setShowFineTuneColors: (val: boolean) => void;
  onUpdateField: <K extends keyof TikTokDMData>(field: K, value: TikTokDMData[K]) => void;
  onUpdateFields: (patch: Partial<TikTokDMData>) => void;
  onChangeData: (next: TikTokDMData) => void;
  onToggleCustomTheme: (enabled: boolean) => void;
  onApplyPresetTheme: (presetId: string, customPreset?: InstagramDMPreset) => void;
  onSaveCustomTheme: () => void;
  onDeleteCustomTheme: (id: string, e: React.MouseEvent) => void;
  onResetColors: () => void;
}

export const TikTokDMThemeTab: React.FC<TikTokDMThemeTabProps> = ({
  safeData,
  isId,
  t,
  currentThemeMode,
  isCustomThemeActive,
  savedCustomThemes,
  newThemeName,
  setNewThemeName,
  saveSuccessMsg,
  showFineTuneColors,
  setShowFineTuneColors,
  onUpdateField,
  onUpdateFields,
  onChangeData,
  onToggleCustomTheme,
  onApplyPresetTheme,
  onSaveCustomTheme,
  onDeleteCustomTheme,
  onResetColors,
}) => {
  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Wadah, Tema & Wallpaper' : 'Container, Theme & Wallpaper'}
        icon={<Layout className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className={FORM_LABEL_CLS}>{t('theme.mode')}</label>
              {isCustomThemeActive && (
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                  {isId ? 'Kustom' : 'Custom'}
                </span>
              )}
            </div>
            <div
              className={`flex rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 transition-all ${
                isCustomThemeActive ? 'opacity-40 pointer-events-none grayscale' : ''
              }`}
            >
              <button
                type="button"
                disabled={isCustomThemeActive}
                onClick={() =>
                  onUpdateFields({
                    themeMode: 'light',
                    themePreset: 'light',
                  })
                }
                className={`flex-1 py-1.5 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-all ${
                  currentThemeMode === 'light' && !isCustomThemeActive
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                } ${isCustomThemeActive ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>{t('theme.light')}</span>
              </button>
              <button
                type="button"
                disabled={isCustomThemeActive}
                onClick={() =>
                  onUpdateFields({
                    themeMode: 'dark',
                    themePreset: 'dark',
                  })
                }
                className={`flex-1 py-1.5 text-xs font-bold rounded-md flex items-center justify-center gap-1.5 transition-all ${
                  currentThemeMode === 'dark' && !isCustomThemeActive
                    ? 'bg-purple-600 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                } ${isCustomThemeActive ? 'cursor-not-allowed' : 'cursor-pointer'}`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>{t('theme.dark')}</span>
              </button>
            </div>
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>
              {t('common.aspectRatio', 'Container Aspect Ratio')}
            </label>
            <div className="flex rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 p-1 gap-1">
              {(['1:1', '4:5', '9:16'] as const).map((ratio) => (
                <button
                  key={ratio}
                  type="button"
                  onClick={() => onUpdateField('aspectRatio', ratio)}
                  className={`flex-1 py-1.5 text-xs font-bold rounded-md transition-all cursor-pointer ${
                    (safeData.aspectRatio || '4:5') === ratio
                      ? 'bg-purple-600 text-white'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <InstagramTextSizeControl
            value={safeData.textScale}
            onChange={(val) => onUpdateField('textScale', val)}
          />
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <ImageUploader
            label={
              isId
                ? 'Wallpaper Chat Kustom (HD / Tajam & Bebas Blur)'
                : 'Custom Chat Wallpaper (HD / Sharp & Blur-Free)'
            }
            value={safeData.backgroundImage || ''}
            onChange={(url) => onUpdateField('backgroundImage', url)}
            onClear={() => onUpdateField('backgroundImage', '')}
            aspectHint={
              isId
                ? 'Latar Penuh Wadah (Tajam & Jernih)'
                : 'Full Container Background (Sharp & Clear)'
            }
            allow916={true}
            skipCompression={true}
            maxOutputDimension={2560}
            quality={0.96}
          />
        </div>
      </FormSectionCard>

      {/* Layout & Spacing Controls */}
      <FormSectionCard
        title={isId ? 'Kontrol Tata Letak & Jarak' : 'Layout & Spacing Controls'}
        icon={<Sliders className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Jarak Pengirim Sama' : 'Same Sender Gap'}
              </label>
              <span className="text-xs font-bold text-purple-600 tabular-nums">
                {safeData.sameSenderGap ?? 2}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="1"
              value={safeData.sameSenderGap ?? 2}
              onChange={(e) => onUpdateField('sameSenderGap', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
              {isId
                ? 'Jarak antar pesan berurutan dari pengirim yang sama'
                : 'Gap between consecutive messages from same sender'}
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Jarak Pengirim Berbeda' : 'Different Sender Gap'}
              </label>
              <span className="text-xs font-bold text-purple-600 tabular-nums">
                {safeData.differentSenderGap ?? 10}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={safeData.differentSenderGap ?? 10}
              onChange={(e) =>
                onUpdateField('differentSenderGap', parseInt(e.target.value, 10))
              }
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
              {isId
                ? 'Jarak antara giliran pengirim masuk & keluar'
                : 'Gap between incoming/outgoing sender turns'}
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Kelengkungan Bubble' : 'Bubble Roundness'}
              </label>
              <span className="text-xs font-bold text-purple-600 tabular-nums">
                {safeData.bubbleRoundness ?? 20}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={safeData.bubbleRoundness ?? 20}
              onChange={(e) => onUpdateField('bubbleRoundness', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
              {isId
                ? 'Radius sudut gelembung pesan (0-30px)'
                : 'Corner radius of bubbles (0-30px)'}
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Ukuran Foto' : 'Photo Size'}
              </label>
              <span className="text-xs font-bold text-purple-600 tabular-nums">
                {safeData.imageSize ?? 200}px
              </span>
            </div>
            <input
              type="range"
              min={100}
              max={280}
              step={5}
              value={safeData.imageSize ?? 200}
              onChange={(e) => {
                const nextSize = parseInt(e.target.value, 10);
                onChangeData({
                  ...safeData,
                  imageSize: nextSize,
                  messages: (safeData.messages || []).map((m) =>
                    m.type === 'image' ? { ...m, mediaWidth: undefined } : m
                  ),
                });
              }}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
              {isId ? 'Lebar foto di pesan (100-280px)' : 'Message photo width (100-280px)'}
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Ukuran Teks Pesan' : 'Message Text Size'}
              </label>
              <span className="text-xs font-bold text-purple-600 tabular-nums">
                {safeData.messageTextSize ?? 14.5}px
              </span>
            </div>
            <input
              type="range"
              min={11}
              max={21}
              step={0.5}
              value={safeData.messageTextSize ?? 14.5}
              onChange={(e) => onUpdateField('messageTextSize', parseFloat(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
              {isId
                ? 'Ukuran font teks pesan (11-21px)'
                : 'Bubble text font size (11-21px)'}
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Lebar Bubble' : 'Bubble Width'}
              </label>
              <span className="text-xs font-bold text-purple-600 tabular-nums">
                {safeData.bubbleMaxWidth ?? 76}%
              </span>
            </div>
            <input
              type="range"
              min={50}
              max={95}
              step={1}
              value={safeData.bubbleMaxWidth ?? 76}
              onChange={(e) => onUpdateField('bubbleMaxWidth', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
              {isId ? 'Lebar maksimal bubble (50-95%)' : 'Max bubble width (50-95%)'}
            </span>
          </div>
        </div>
      </FormSectionCard>

      {/* Chat Theme Presets & Color Customization */}
      <FormSectionCard
        title={
          isId
            ? 'Preset Tema & Kustomisasi Warna'
            : 'Chat Theme Presets & Color Customization'
        }
        icon={<Palette className="w-3.5 h-3.5" />}
        rightSlot={
          <button
            type="button"
            id="tiktok-custom-theme-master-toggle"
            role="switch"
            aria-checked={isCustomThemeActive}
            onClick={() => onToggleCustomTheme(!isCustomThemeActive)}
            className="inline-flex items-center space-x-2 cursor-pointer px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all select-none shadow-xs shrink-0"
          >
            <div
              className={`w-4 h-4 rounded-md flex items-center justify-center transition-all shrink-0 ${
                isCustomThemeActive
                  ? 'bg-purple-600 border border-purple-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-500 hover:border-purple-500'
              }`}
            >
              {isCustomThemeActive && <Check className="w-3 h-3 text-white stroke-[3.5]" />}
            </div>
            <span className="text-xs font-bold leading-none text-slate-900 dark:text-white whitespace-nowrap">
              {isId ? 'Aktifkan Tema Kustom' : 'Enable Theme Customization'}
            </span>
          </button>
        }
      >
        {!isCustomThemeActive && (
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isId
              ? 'Centang "Aktifkan Tema Kustom" di atas untuk memilih preset tema atau menyesuaikan warna chat.'
              : 'Check "Enable Theme Customization" above to choose theme presets or customize chat colors.'}
          </p>
        )}

        {isCustomThemeActive && (
          <div className="space-y-4 pt-2 border-t border-slate-100 dark:border-slate-800">
            <div className="space-y-2">
              <label className={FORM_LABEL_CLS}>{isId ? 'Preset Tema' : 'Theme Presets'}</label>
              <div className="flex items-center gap-1.5 flex-wrap">
                {ALL_TIKTOK_PRESETS.map((preset) => {
                  const isSelected =
                    isCustomThemeActive &&
                    (safeData.activeThemePreset || safeData.themePreset) === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPresetTheme(preset.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-purple-700 text-white ring-2 ring-purple-300 dark:ring-purple-800'
                          : 'bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {savedCustomThemes.length > 0 && (
              <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-purple-600" />
                    <span>{isId ? 'Tema Buatan Saya' : 'Saved Custom Themes'}</span>
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {savedCustomThemes.length} {isId ? 'preset' : 'presets'}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {savedCustomThemes.map((theme) => {
                    const isSelected =
                      isCustomThemeActive && safeData.activeThemePreset === theme.id;
                    return (
                      <div
                        key={theme.id}
                        onClick={() => onApplyPresetTheme(theme.id, theme)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-purple-700 text-white border-purple-700'
                            : 'bg-white dark:bg-slate-800 border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200 hover:bg-purple-50 dark:hover:bg-purple-950/40'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                        <span>{theme.name}</span>
                        <button
                          type="button"
                          onClick={(e) => onDeleteCustomTheme(theme.id, e)}
                          className="ml-1 p-0.5 rounded hover:bg-black/20 text-current transition-colors opacity-70 hover:opacity-100 cursor-pointer"
                          title={isId ? 'Hapus tema' : 'Delete theme'}
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                <BookmarkPlus className="w-3.5 h-3.5 text-purple-600" />
                <span>
                  {isId ? 'Simpan Tema Kustom Saat Ini' : 'Save Current Custom Theme'}
                </span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newThemeName}
                  onChange={(e) => setNewThemeName(e.target.value)}
                  placeholder={
                    isId ? 'Nama tema (misal: Neon Dreams)' : 'Theme name (e.g., Neon Dreams)'
                  }
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      onSaveCustomTheme();
                    }
                  }}
                  className={FORM_INPUT_CLS}
                />
                <button
                  type="button"
                  onClick={onSaveCustomTheme}
                  disabled={!newThemeName.trim()}
                  className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-bold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 cursor-pointer"
                >
                  {isId ? 'Simpan Preset' : 'Save Preset'}
                </button>
              </div>
              {saveSuccessMsg && (
                <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>
                    {isId
                      ? 'Tema berhasil disimpan sebagai preset kustom!'
                      : 'Theme successfully saved as custom preset!'}
                  </span>
                </p>
              )}
            </div>

            <div className={FORM_SUBBOX_CLS}>
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showFineTuneColors}
                    onChange={(e) => setShowFineTuneColors(e.target.checked)}
                    className="w-3.5 h-3.5 rounded accent-purple-600 cursor-pointer"
                  />
                  <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                    {isId
                      ? 'Sesuaikan elemen warna visual secara individual'
                      : 'Fine-tune individual visual color elements'}
                  </span>
                </label>
                {showFineTuneColors && (
                  <button
                    type="button"
                    onClick={onResetColors}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400 transition-colors cursor-pointer px-2 py-0.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800 shrink-0"
                    title={
                      isId
                        ? 'Reset semua kustomisasi warna ke default tema'
                        : 'Reset all color customizations to theme defaults'
                    }
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{isId ? 'Reset Warna' : 'Reset All Colors'}</span>
                  </button>
                )}
              </div>

              {showFineTuneColors && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <ColorInputRow
                    isId={isId}
                    label={isId ? 'Latar Kanvas Chat' : 'Chat Canvas Background'}
                    value={safeData.backgroundColor}
                    defaultHex={currentThemeMode === 'dark' ? '#0E0E10' : '#FFFFFF'}
                    onChange={(val) =>
                      onUpdateFields({ useCustomColors: true, backgroundColor: val })
                    }
                    onClear={() => onUpdateField('backgroundColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={
                      isId ? 'Bubble Pengirim (Saya / Kanan)' : 'Sender Bubble (Me / Right)'
                    }
                    value={safeData.chatBubbleMeColor}
                    defaultHex="#0095F6"
                    onChange={(val) =>
                      onUpdateFields({
                        useCustomColors: true,
                        themePreset: 'custom_color',
                        chatBubbleMeColor: val,
                      })
                    }
                    onClear={() => onUpdateField('chatBubbleMeColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={
                      isId ? 'Bubble Penerima (Lawan / Kiri)' : 'Receiver Bubble (Them / Left)'
                    }
                    value={safeData.chatBubbleThemColor}
                    defaultHex={currentThemeMode === 'dark' ? '#262629' : '#F1F1F2'}
                    onChange={(val) =>
                      onUpdateFields({
                        useCustomColors: true,
                        themePreset: 'custom_color',
                        chatBubbleThemColor: val,
                      })
                    }
                    onClear={() => onUpdateField('chatBubbleThemColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={isId ? 'Latar Header Atas' : 'Header Bar Background'}
                    value={safeData.customHeaderBg}
                    defaultHex={currentThemeMode === 'dark' ? '#0E0E10' : '#FFFFFF'}
                    onChange={(val) =>
                      onUpdateFields({ useCustomColors: true, customHeaderBg: val })
                    }
                    onClear={() => onUpdateField('customHeaderBg', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={isId ? 'Warna Teks Header' : 'Header Text Color'}
                    value={safeData.customHeaderTextColor}
                    defaultHex={currentThemeMode === 'dark' ? '#FFFFFF' : '#161823'}
                    onChange={(val) =>
                      onUpdateFields({
                        useCustomColors: true,
                        customHeaderTextColor: val,
                      })
                    }
                    onClear={() => onUpdateField('customHeaderTextColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={
                      isId
                        ? 'Ikon Aksi (+, Mic, Galeri, Stiker)'
                        : 'Action Icons (+, Mic, Gallery, Sticker)'
                    }
                    value={safeData.customIconColor}
                    defaultHex={currentThemeMode === 'dark' ? '#FFFFFF' : '#161823'}
                    onChange={(val) =>
                      onUpdateFields({ useCustomColors: true, customIconColor: val })
                    }
                    onClear={() => onUpdateField('customIconColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={isId ? 'Latar Kolom Input' : 'Input Bar Background'}
                    value={safeData.customPillBg}
                    defaultHex={currentThemeMode === 'dark' ? '#1F1F23' : '#F1F1F2'}
                    onChange={(val) =>
                      onUpdateFields({ useCustomColors: true, customPillBg: val })
                    }
                    onClear={() => onUpdateField('customPillBg', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={isId ? 'Warna Teks Saya (Kanan)' : 'Outgoing Text Color (Me)'}
                    value={safeData.chatBubbleMeTextColor}
                    defaultHex="#FFFFFF"
                    onChange={(val) =>
                      onUpdateFields({
                        useCustomColors: true,
                        chatBubbleMeTextColor: val,
                      })
                    }
                    onClear={() => onUpdateField('chatBubbleMeTextColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={isId ? 'Warna Teks Lawan (Kiri)' : 'Incoming Text Color (Them)'}
                    value={safeData.chatBubbleThemTextColor}
                    defaultHex={currentThemeMode === 'dark' ? '#FFFFFF' : '#161823'}
                    onChange={(val) =>
                      onUpdateFields({
                        useCustomColors: true,
                        chatBubbleThemTextColor: val,
                      })
                    }
                    onClear={() => onUpdateField('chatBubbleThemTextColor', '')}
                  />
                  <ColorInputRow
                    isId={isId}
                    label={
                      isId
                        ? 'Warna Teks Sekunder (Waktu & Subjudul)'
                        : 'Secondary Text Color (Timestamps & Subtitles)'
                    }
                    value={safeData.customSecondaryTextColor}
                    defaultHex={currentThemeMode === 'dark' ? '#a1a1aa' : '#6E717C'}
                    onChange={(val) =>
                      onUpdateFields({
                        useCustomColors: true,
                        customSecondaryTextColor: val,
                      })
                    }
                    onClear={() => onUpdateField('customSecondaryTextColor', '')}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </FormSectionCard>
    </div>
  );
};

