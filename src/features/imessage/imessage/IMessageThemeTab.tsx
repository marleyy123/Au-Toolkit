import React from 'react';
import { Check, Image as ImageIcon, Moon, Palette, RotateCcw, Sparkles, Sun, User, Users } from 'lucide-react';
import { IMessageChatData } from '../../../types';
import { IMESSAGE_CHAT_PRESETS, IMessagePresetTheme } from '../../../data/imessagePresets';
import { toHexForPicker } from '../../../utils/colorUtils';
import { ImageUploader } from '../../../components/FormControls';
import { FORM_INPUT_CLS, FORM_LABEL_CLS, FORM_SUBBOX_CLS, FormSectionCard } from '../../../components/FormSectionUI';

interface IMessageThemeTabProps {
  data: IMessageChatData;
  isId: boolean;
  onChange: (updated: IMessageChatData) => void;
  updateField: <K extends keyof IMessageChatData>(key: K, value: IMessageChatData[K]) => void;
  isThemeCustomizationOpen: boolean;
  showFineTuneColors: boolean;
  setShowFineTuneColors: React.Dispatch<React.SetStateAction<boolean>>;
  onToggleThemeCustomization: (e?: React.MouseEvent) => void;
  onSwitchThemeMode: (nextTheme: 'dark' | 'light') => void;
  onApplyPreset: (preset: IMessagePresetTheme) => void;
  onResetCustomColors: () => void;
}

export const IMessageThemeTab: React.FC<IMessageThemeTabProps> = ({
  data,
  isId,
  onChange,
  updateField,
  isThemeCustomizationOpen,
  showFineTuneColors,
  setShowFineTuneColors,
  onToggleThemeCustomization,
  onSwitchThemeMode,
  onApplyPreset,
  onResetCustomColors,
}) => {
  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Tampilan, Mode & Rasio' : 'Appearance, Mode & Ratio'}
        icon={<Sparkles className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Tipe Percakapan' : 'Conversation Type'}</label>
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={() => updateField('chatType', 'direct')}
                className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
                  (data.chatType || 'direct') === 'direct'
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <User className="w-3.5 h-3.5" />
                <span>Personal</span>
              </button>
              <button
                type="button"
                onClick={() => updateField('chatType', 'group')}
                className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
                  data.chatType === 'group'
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>{isId ? 'Grup Chat' : 'Group Chat'}</span>
              </button>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className={FORM_LABEL_CLS}>{isId ? 'Mode Tema' : 'Dark / Light Mode'}</label>
              {isThemeCustomizationOpen && (
                <span className="text-[10px] font-bold text-amber-600 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 px-1.5 py-0.5 rounded border border-amber-200 dark:border-amber-800">
                  {isId ? 'Kustom' : 'Custom'}
                </span>
              )}
            </div>
            <div className={`flex items-center space-x-2 transition-all ${isThemeCustomizationOpen ? 'opacity-40 pointer-events-none grayscale' : ''}`}>
              <button
                type="button"
                disabled={isThemeCustomizationOpen}
                onClick={() => onSwitchThemeMode('light')}
                className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
                  (data.theme || 'light') === 'light'
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Light</span>
              </button>
              <button
                type="button"
                disabled={isThemeCustomizationOpen}
                onClick={() => onSwitchThemeMode('dark')}
                className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
                  (data.theme || 'light') === 'dark'
                    ? 'bg-purple-600 border-purple-600 text-white'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Dark</span>
              </button>
            </div>
          </div>
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>{isId ? 'Gaya Antarmuka iOS' : 'iOS Interface Style'}</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChange({ ...data, uiStyle: 'ios26-glass', showPlusButton: true })}
              className={`py-1.5 px-3 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                (data.uiStyle || 'ios26-glass') === 'ios26-glass'
                  ? 'bg-purple-600 border-purple-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              iOS Liquid Glass
            </button>
            <button
              type="button"
              onClick={() => onChange({ ...data, uiStyle: 'classic', showCameraIcon: true })}
              className={`py-1.5 px-3 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                data.uiStyle === 'classic'
                  ? 'bg-purple-600 border-purple-600 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              Classic iOS
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1">
            <label className={FORM_LABEL_CLS}>{isId ? 'Rasio Viewport' : 'Viewport Aspect Ratio'}</label>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {(['1:1', '3:4', '4:5', '9:16'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => updateField('aspectRatio', r)}
                className={`py-1.5 px-2 text-center text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                  (data.aspectRatio || '4:5') === r
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{isId ? 'Ukuran Teks Pesan' : 'Message Text Size'}</label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.textSize ?? 15}px</span>
            </div>
            <input
              type="range"
              min={12}
              max={20}
              step={1}
              value={data.textSize ?? 15}
              onChange={(e) => updateField('textSize', Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{isId ? 'Ukuran Foto' : 'Photo Size'}</label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.imageSize ?? 235}px</span>
            </div>
            <input
              type="range"
              min={80}
              max={310}
              step={5}
              value={data.imageSize ?? 235}
              onChange={(e) => {
                const nextSize = Number(e.target.value);
                onChange({
                  ...data,
                  imageSize: nextSize,
                  composerImageSize: nextSize,
                  messages: (data.messages || []).map((m) =>
                    m.imageSize !== undefined ? { ...m, imageSize: undefined } : m
                  ),
                });
              }}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{isId ? 'Lebar Bubble' : 'Bubble Width'}</label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.bubbleMaxWidth ?? 82}%</span>
            </div>
            <input
              type="range"
              min={50}
              max={95}
              step={1}
              value={data.bubbleMaxWidth ?? 82}
              onChange={(e) => updateField('bubbleMaxWidth', Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{isId ? 'Kelengkungan Bubble' : 'Bubble Roundness'}</label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.bubbleRoundness ?? 20}px</span>
            </div>
            <input
              type="range"
              min={6}
              max={26}
              step={1}
              value={data.bubbleRoundness ?? 20}
              onChange={(e) => updateField('bubbleRoundness', Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{isId ? 'Jarak Pengirim Sama' : 'Same Sender Gap'}</label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.sameSenderGap ?? 3}px</span>
            </div>
            <input
              type="range"
              min={0}
              max={16}
              step={1}
              value={data.sameSenderGap ?? 3}
              onChange={(e) => updateField('sameSenderGap', Number(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">{isId ? 'Jarak Beda Pengirim' : 'Different Sender Gap'}</label>
              <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.differentSenderGap ?? data.bubbleSpacing ?? 12}px</span>
            </div>
            <input
              type="range"
              min={2}
              max={28}
              step={1}
              value={data.differentSenderGap ?? data.bubbleSpacing ?? 12}
              onChange={(e) =>
                onChange({
                  ...data,
                  differentSenderGap: Number(e.target.value),
                  bubbleSpacing: Number(e.target.value),
                })
              }
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Wallpaper Latar Belakang' : 'Background Wallpaper'}
        icon={<ImageIcon className="w-3.5 h-3.5" />}
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isId ? 'Foto Wallpaper Chat (Opsional)' : 'Chat Wallpaper Photo (Optional)'}
            </span>
            {data.chatWallpaperUrl && (
              <button
                type="button"
                onClick={() => updateField('chatWallpaperUrl', '')}
                className="text-rose-500 hover:text-rose-700 text-[11px] font-bold cursor-pointer"
              >
                {isId ? 'Hapus Wallpaper' : 'Remove Wallpaper'}
              </button>
            )}
          </div>

          <ImageUploader
            label=""
            value={data.chatWallpaperUrl || ''}
            onChange={(url) => {
              onChange({
                ...data,
                chatWallpaperUrl: url,
                chatWallpaperType: url ? 'image' : 'solid',
              });
            }}
            cropShape="rect"
            aspectHint="3:4 Wallpaper"
          />

          {data.chatWallpaperUrl && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {isId ? 'Blur Foto Latar' : 'Wallpaper Blur'}
                  </label>
                  <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.wallpaperBlur ?? 22}px</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={48}
                  step={1}
                  value={data.wallpaperBlur ?? 22}
                  onChange={(e) => updateField('wallpaperBlur', Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-semibold text-slate-600 dark:text-slate-300">
                    {isId ? 'Gelap / Scrim Latar' : 'Wallpaper Dim'}
                  </label>
                  <span className="text-[11px] font-bold text-purple-600 tabular-nums">{data.wallpaperDim ?? 45}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={90}
                  step={1}
                  value={data.wallpaperDim ?? 45}
                  onChange={(e) => updateField('wallpaperDim', Number(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Preset Tema & Kustomisasi Warna' : 'Chat Theme Presets & Color Customization'}
        icon={<Palette className="w-3.5 h-3.5" />}
        rightSlot={
          <button
            type="button"
            id="imessage-enable-custom-theme-toggle"
            role="switch"
            aria-checked={isThemeCustomizationOpen}
            onClick={onToggleThemeCustomization}
            className="inline-flex items-center space-x-2 cursor-pointer px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all select-none shadow-xs shrink-0"
          >
            <div
              className={`w-4 h-4 rounded-md flex items-center justify-center transition-all shrink-0 ${
                isThemeCustomizationOpen
                  ? 'bg-purple-600 border border-purple-600 text-white shadow-xs'
                  : 'bg-white dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-500 hover:border-purple-500'
              }`}
            >
              {isThemeCustomizationOpen && <Check className="w-3 h-3 text-white stroke-[3.5]" />}
            </div>
            <span className="text-xs font-bold leading-none text-slate-900 dark:text-white whitespace-nowrap">
              {isId ? 'Aktifkan Tema Kustom' : 'Enable Theme Customization'}
            </span>
          </button>
        }
      >
        {isThemeCustomizationOpen ? (
          <div className={`${FORM_SUBBOX_CLS} space-y-4`}>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isId ? 'Preset Tema' : 'Theme Presets'}
                </label>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {IMESSAGE_CHAT_PRESETS.length} {isId ? 'pilihan' : 'options'}
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                {IMESSAGE_CHAT_PRESETS.map((preset) => {
                  const activePresetId = data.themePreset === 'classic-dark' ? 'monochrome' : data.themePreset;
                  const isSelected = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => onApplyPreset(preset)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-purple-700 text-white shadow-xs ring-2 ring-purple-300 dark:ring-purple-800'
                          : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 text-white" />}
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200 dark:border-slate-700 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showFineTuneColors}
                    onChange={(e) => setShowFineTuneColors(e.target.checked)}
                    className="w-3.5 h-3.5 rounded accent-purple-600 cursor-pointer"
                  />
                  <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                    {isId ? 'Sesuaikan elemen warna visual secara individual' : 'Fine-tune individual visual color elements'}
                  </span>
                </label>
                {showFineTuneColors && (
                  <button
                    type="button"
                    onClick={onResetCustomColors}
                    className="inline-flex items-center gap-1 text-[10px] font-bold text-slate-500 hover:text-red-500 dark:text-slate-400 dark:hover:text-red-400 transition-colors font-mono cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3 h-3" />
                    <span>{isId ? 'Reset Warna' : 'Reset All Colors'}</span>
                  </button>
                )}
              </div>

              {showFineTuneColors && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Latar Kanvas Solid' : 'Solid Background'}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={toHexForPicker(data.chatBackground, data.theme === 'dark' ? '#0E0E10' : '#FFFFFF')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, chatBackground: e.target.value })}
                        className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent shrink-0"
                      />
                      <input
                        type="text"
                        value={data.chatBackground || (data.theme === 'dark' ? '#0E0E10' : '#FFFFFF')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, chatBackground: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Warna Aksen' : 'Accent Color'}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={toHexForPicker(data.accentColor, '#007AFF')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, accentColor: e.target.value })}
                        className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent shrink-0"
                      />
                      <input
                        type="text"
                        value={data.accentColor || '#007AFF'}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, accentColor: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Bubble Pengirim (Saya)' : 'Outgoing Bubble (Me)'}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={toHexForPicker(data.senderBubbleColor, '#007AFF')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, senderBubbleColor: e.target.value })}
                        className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent shrink-0"
                      />
                      <input
                        type="text"
                        value={data.senderBubbleColor || '#007AFF'}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, senderBubbleColor: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Bubble Penerima (Lawan)' : 'Incoming Bubble (Them)'}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={toHexForPicker(data.receiverBubbleColor, data.theme === 'dark' ? '#262629' : '#E9E9EB')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, receiverBubbleColor: e.target.value })}
                        className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent shrink-0"
                      />
                      <input
                        type="text"
                        value={data.receiverBubbleColor || (data.theme === 'dark' ? '#262629' : '#E9E9EB')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, receiverBubbleColor: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Warna Teks Pengirim' : 'Outgoing Text Color'}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={toHexForPicker(data.senderTextColor, '#FFFFFF')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, senderTextColor: e.target.value })}
                        className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent shrink-0"
                      />
                      <input
                        type="text"
                        value={data.senderTextColor || '#FFFFFF'}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, senderTextColor: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                      />
                    </div>
                  </div>

                  <div>
                    <label className={FORM_LABEL_CLS}>{isId ? 'Warna Teks Penerima' : 'Incoming Text Color'}</label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={toHexForPicker(data.receiverTextColor, data.theme === 'dark' ? '#FFFFFF' : '#000000')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, receiverTextColor: e.target.value })}
                        className="w-8 h-8 rounded border border-slate-300 dark:border-slate-600 cursor-pointer p-0 bg-transparent shrink-0"
                      />
                      <input
                        type="text"
                        value={data.receiverTextColor || (data.theme === 'dark' ? '#FFFFFF' : '#000000')}
                        onChange={(e) => onChange({ ...data, useCustomColors: true, receiverTextColor: e.target.value })}
                        className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isId
              ? 'Centang "Aktifkan Tema Kustom" di atas untuk memilih preset tema iMessage atau menyesuaikan warna bubble & latar.'
              : 'Check "Enable Theme Customization" above to choose iMessage theme presets or customize bubble & background colors.'}
          </p>
        )}
      </FormSectionCard>
    </div>
  );
};
