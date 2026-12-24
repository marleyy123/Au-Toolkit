import React from 'react';
import { Bookmark, BookmarkPlus, Check, Palette, RotateCcw, Sliders, Trash2 } from 'lucide-react';
import { InstagramDMData } from '../../../../../types';
import { INSTAGRAM_DM_PRESETS, InstagramDMPreset } from '../../../../../data/instagramPresets';
import { useLanguage } from '../../../../../context/LanguageContext';
import { useTheme } from '../../../../../context/ThemeContext';
import { InstagramDMColorInputRow } from './InstagramDMColorInputRow';

interface Props {
  data: InstagramDMData;
  updateField: <K extends keyof InstagramDMData>(field: K, value: InstagramDMData[K]) => void;
  isCustomThemeActive: boolean;
  savedCustomThemes: InstagramDMPreset[];
  newThemeName: string;
  setNewThemeName: (v: string) => void;
  saveSuccessMsg: boolean;
  handleSaveCustomTheme: () => void;
  handleDeleteCustomTheme: (id: string, e: React.MouseEvent) => void;
  handleResetColors: () => void;
  handleApplyPresetTheme: (presetId: string, customPreset?: InstagramDMPreset) => void;
  handleToggleCustomTheme: (enabled: boolean) => void;
}

export const InstagramDMThemeTab: React.FC<Props> = ({
  data,
  updateField,
  isCustomThemeActive,
  savedCustomThemes,
  newThemeName,
  setNewThemeName,
  saveSuccessMsg,
  handleSaveCustomTheme,
  handleDeleteCustomTheme,
  handleResetColors,
  handleApplyPresetTheme,
  handleToggleCustomTheme,
}) => {
  const { isId } = useLanguage();
  const { isDark: isEditorDark } = useTheme();

  return (
    <>
      {/* 3. Layout & Spacing Controls */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-4 shadow-sm">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center space-x-2">
          <Sliders className="w-4 h-4 text-purple-600" />
          <span>Layout & Spacing Controls</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700">
                Same Sender Gap
              </label>
              <span className="text-xs font-bold text-purple-600">
                {data.sameSenderGap ?? 0}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="24"
              step="1"
              value={data.sameSenderGap ?? 0}
              onChange={(e) => updateField('sameSenderGap', parseInt(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">
              Gap between consecutive messages from the same sender
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700">
                Different Sender Gap
              </label>
              <span className="text-xs font-bold text-purple-600">
                {data.differentSenderGap ?? 6}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={data.differentSenderGap ?? 6}
              onChange={(e) => updateField('differentSenderGap', parseInt(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">
              Gap between incoming/outgoing sender turns
            </span>
          </div>

          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="text-[11px] font-semibold text-slate-700">
                Bubble Roundness
              </label>
              <span className="text-xs font-bold text-purple-600">
                {data.bubbleRoundness ?? 22}px
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              step="1"
              value={data.bubbleRoundness ?? 22}
              onChange={(e) => updateField('bubbleRoundness', parseInt(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
            <span className="text-[10px] text-slate-500 block">
              Corner radius of message bubbles (0-30px)
            </span>
          </div>
        </div>

        <label className="flex items-center space-x-2 text-xs font-bold text-slate-800 cursor-pointer pt-2 border-t border-slate-100">
          <input
            type="checkbox"
            checked={data.showTimestamps !== false}
            onChange={(e) => updateField('showTimestamps', e.target.checked)}
            className="rounded border-slate-300 bg-white text-purple-600 focus:ring-0 w-4 h-4 accent-purple-600"
          />
          <span>{isId ? 'Tampilkan Timestamp Pesan' : 'Show Message Timestamps'}</span>
        </label>
      </div>

      {/* 4. Unified Theme & Color Settings */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-4 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
          <h3 className="text-xs font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider flex items-center space-x-2">
            <Palette className="w-4 h-4 text-purple-600" />
            <span>Chat Theme Presets & Color Customization</span>
          </h3>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
            isCustomThemeActive ? 'bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300' : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
          }`}>
            {isCustomThemeActive ? 'Custom Mode Enabled' : 'Base Mode (Dark/Light)'}
          </span>
        </div>

        <div className={`p-3 rounded-xl flex items-center justify-between transition-colors ${
          isEditorDark
            ? 'bg-slate-800/80 border border-slate-700'
            : 'bg-slate-50/90 border border-slate-200 shadow-2xs'
        }`}>
          <div>
            <label htmlFor="custom-theme-master-toggle" className={`text-xs font-bold flex items-center space-x-2 cursor-pointer ${
              isEditorDark ? 'text-slate-100' : 'text-slate-800'
            }`}>
              <span>Enable Custom Theme Mode (Master Switch)</span>
            </label>
            <p className={`text-[11px] mt-0.5 ${
              isEditorDark ? 'text-slate-400' : 'text-slate-500'
            }`}>
              Enable custom theme presets and manual color customization below.
            </p>
          </div>
          <input
            id="custom-theme-master-toggle"
            type="checkbox"
            checked={isCustomThemeActive}
            onChange={(e) => handleToggleCustomTheme(e.target.checked)}
            className="w-5 h-5 rounded border-slate-300 dark:border-slate-600 text-purple-600 focus:ring-purple-500 cursor-pointer shrink-0 accent-purple-600"
          />
        </div>

        {isCustomThemeActive && (
          <div className="space-y-4 pt-2 border-t border-slate-200 dark:border-slate-800 animate-fadeIn">
            <div className="space-y-2">
              <label className="block text-xs font-semibold text-slate-700">
                Theme Presets
              </label>
              <div className="flex items-center gap-1.5 flex-wrap pt-1">
                {INSTAGRAM_DM_PRESETS.map((preset) => {
                  const isSelected = isCustomThemeActive && (data.activeThemePreset || 'minion') === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      disabled={!isCustomThemeActive}
                      onClick={() => handleApplyPresetTheme(preset.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 ${
                        isSelected
                          ? 'bg-purple-700 text-white shadow-xs scale-105 ring-2 ring-purple-300'
                          : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                      } ${!isCustomThemeActive ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {savedCustomThemes.length > 0 && (
              <div className="pt-2 border-t border-purple-100 space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                    <Bookmark className="w-3.5 h-3.5 text-purple-600" />
                    <span>Tema Buatan Saya (Saved Custom Themes)</span>
                  </label>
                  <span className="text-[10px] text-slate-500 font-mono">
                    {savedCustomThemes.length} preset
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {savedCustomThemes.map((theme) => {
                    const isSelected = isCustomThemeActive && data.activeThemePreset === theme.id;
                    return (
                      <div
                        key={theme.id}
                        onClick={() => handleApplyPresetTheme(theme.id, theme)}
                        className={`group inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-purple-700 text-white border-purple-700 shadow-xs'
                            : 'bg-white border-purple-200 text-purple-900 hover:bg-purple-50'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 text-white" />}
                        <span>{theme.name}</span>
                        <button
                          type="button"
                          onClick={(e) => handleDeleteCustomTheme(theme.id, e)}
                          className="ml-1 p-0.5 rounded hover:bg-black/20 text-current transition-colors opacity-70 hover:opacity-100"
                          title="Hapus tema"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="pt-2 border-t border-purple-100 space-y-2">
              <label className="block text-xs font-semibold text-slate-700 flex items-center gap-1.5">
                <BookmarkPlus className="w-3.5 h-3.5 text-purple-600" />
                <span>Save Current Custom Theme</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newThemeName}
                  onChange={(e) => setNewThemeName(e.target.value)}
                  placeholder="Theme name (e.g., Neon Dreams)"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSaveCustomTheme();
                    }
                  }}
                  className="flex-1 bg-white border border-slate-300 rounded-lg px-3 py-1.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-purple-500"
                />
                <button
                  type="button"
                  onClick={handleSaveCustomTheme}
                  disabled={!newThemeName.trim()}
                  className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-bold hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <span>Save Preset</span>
                </button>
              </div>
              {saveSuccessMsg && (
                <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>Theme successfully saved as custom preset!</span>
                </p>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="p-3 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl space-y-3">
                <div className="flex items-center justify-between">
                  <p className="text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                    Fine-tune individual visual color elements:
                  </p>
                  <button
                    type="button"
                    onClick={handleResetColors}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-purple-600 dark:text-slate-400 dark:hover:text-purple-400 transition-colors cursor-pointer px-2 py-0.5 rounded-md hover:bg-slate-200 dark:hover:bg-slate-800"
                    title="Reset semua kustomisasi warna ke default tema"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>Reset All Colors</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <InstagramDMColorInputRow
                    label="Chat Canvas Background"
                    value={data.customBgColor}
                    defaultHex={data.theme === 'light' ? '#fafafa' : '#000000'}
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customBgColor', val);
                    }}
                    onClear={() => updateField('customBgColor', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Sender Bubble (ME (RIGHT))"
                    value={data.customOutgoingBg}
                    defaultHex="#a855f7"
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customOutgoingBg', val);
                    }}
                    onClear={() => updateField('customOutgoingBg', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Receiver Bubble (YOU (LEFT))"
                    value={data.customIncomingBg}
                    defaultHex="#262626"
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customIncomingBg', val);
                    }}
                    onClear={() => updateField('customIncomingBg', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Camera Button Background"
                    value={data.customCameraBg}
                    defaultHex="#0095f6"
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customCameraBg', val);
                    }}
                    onClear={() => updateField('customCameraBg', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Camera Icon Color"
                    value={data.customCameraIconColor}
                    defaultHex="#ffffff"
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customCameraIconColor', val);
                    }}
                    onClear={() => updateField('customCameraIconColor', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Action Icons (+, Mic, Gallery, Sticker)"
                    value={data.customIconColor}
                    defaultHex="#ffffff"
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customIconColor', val);
                    }}
                    onClear={() => updateField('customIconColor', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Input Bar Background"
                    value={data.customPillBg}
                    defaultHex={data.theme === 'light' ? '#efefef' : '#262626'}
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customPillBg', val);
                    }}
                    onClear={() => updateField('customPillBg', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Header Bar Background"
                    value={data.customHeaderBg}
                    defaultHex={data.theme === 'light' ? '#ffffff' : '#000000'}
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customHeaderBg', val);
                    }}
                    onClear={() => updateField('customHeaderBg', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Header Text Color"
                    value={data.customHeaderTextColor}
                    defaultHex={data.theme === 'light' ? '#000000' : '#ffffff'}
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customHeaderTextColor', val);
                    }}
                    onClear={() => updateField('customHeaderTextColor', '')}
                  />
                  <InstagramDMColorInputRow
                    label="Main Message Text Color"
                    value={data.customTextColor}
                    defaultHex="#ffffff"
                    onChange={(val) => {
                      updateField('useCustomTheme', true);
                      updateField('customTextColor', val);
                    }}
                    onClear={() => updateField('customTextColor', '')}
                  />
                  <div className="sm:col-span-2">
                    <InstagramDMColorInputRow
                      label="Secondary Text Color (Timestamps & Subtitles)"
                      value={data.customSecondaryTextColor}
                      defaultHex="#a3a3a3"
                      onChange={(val) => {
                        updateField('useCustomTheme', true);
                        updateField('customSecondaryTextColor', val);
                      }}
                      onClear={() => updateField('customSecondaryTextColor', '')}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};
