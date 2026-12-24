import React from 'react';
import { LineChatData, LineThemePreset } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import { LINE_THEME_PRESETS_FORM, getLineColorPickers } from './LineThemePresets';
import { toHexForPicker } from '../../../../utils/colorUtils';
import {
  FormSectionCard,
  FORM_SELECT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TOGGLE_CHIP_CLS,
  FORM_INPUT_CLS,
} from '../../../../components/FormSectionUI';
import { Palette, Check, Sliders, Image as ImageIcon, RotateCcw, Sun, Moon } from 'lucide-react';

interface LineThemeTabProps {
  data: LineChatData;
  isId: boolean;
  onChange: (updated: LineChatData) => void;
  updateField: <K extends keyof LineChatData>(key: K, value: LineChatData[K]) => void;
  updateFields: (fields: Partial<LineChatData>) => void;
  isThemeCustomizationOpen: boolean;
  showFineTuneColors: boolean;
  setShowFineTuneColors: (val: boolean) => void;
  onToggleThemeCustomization: (e?: React.MouseEvent) => void;
  onApplyThemePreset: (presetId: LineThemePreset) => void;
  onResetCustomColors: () => void;
}

export const LineThemeTab: React.FC<LineThemeTabProps> = ({
  data,
  isId,
  onChange,
  updateField,
  updateFields,
  isThemeCustomizationOpen,
  showFineTuneColors,
  setShowFineTuneColors,
  onToggleThemeCustomization,
  onApplyThemePreset,
  onResetCustomColors,
}) => {
  const colorPickers = getLineColorPickers(data, isId);
  const isLineDarkMode = data.themePreset === 'dark';
  const classic = LINE_THEME_PRESETS_FORM[0];
  const darkObsidian = LINE_THEME_PRESETS_FORM.find((p) => p.id === 'dark');

  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Mode Tema (Light / Dark)' : 'Theme Mode (Light / Dark)'}
        icon={<Sun className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() =>
              onChange({
                ...data,
                themePreset: 'classic-sky',
                useCustomColors: false,
                chatWallpaperColor: classic.chatWallpaperColor,
                headerCustomBgColor: classic.headerCustomBgColor,
                headerTextColor: classic.headerTextColor,
                senderBubbleColor: classic.senderBubbleColor,
                receiverBubbleColor: classic.receiverBubbleColor,
                senderTextColor: classic.senderTextColor,
                receiverTextColor: classic.receiverTextColor,
                actionIconsColor: classic.actionIconsColor,
                plusButtonColor: classic.bottomIconsColor || classic.actionIconsColor,
                timestampColor: classic.timestampColor || '',
                bottomBarBgColor: classic.bottomBarBgColor || '',
                inputBgColor: classic.inputBgColor || '',
                inputBorderColor: classic.inputBorderColor || '',
                inputTextColor: classic.inputTextColor || '',
              })
            }
            className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
              !isLineDarkMode
                ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>Light</span>
          </button>
          <button
            type="button"
            onClick={() => {
              if (darkObsidian) {
                onChange({
                  ...data,
                  themePreset: 'dark',
                  useCustomColors: false,
                  chatWallpaperColor: darkObsidian.chatWallpaperColor,
                  headerCustomBgColor: darkObsidian.headerCustomBgColor,
                  headerTextColor: darkObsidian.headerTextColor,
                  senderBubbleColor: darkObsidian.senderBubbleColor,
                  receiverBubbleColor: darkObsidian.receiverBubbleColor,
                  senderTextColor: darkObsidian.senderTextColor,
                  receiverTextColor: darkObsidian.receiverTextColor,
                  actionIconsColor: darkObsidian.actionIconsColor,
                  plusButtonColor: darkObsidian.bottomIconsColor || darkObsidian.actionIconsColor,
                  timestampColor: darkObsidian.timestampColor || '',
                  bottomBarBgColor: darkObsidian.bottomBarBgColor || '',
                  inputBgColor: darkObsidian.inputBgColor || '',
                  inputBorderColor: darkObsidian.inputBorderColor || '',
                  inputTextColor: darkObsidian.inputTextColor || '',
                });
              }
            }}
            className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center space-x-1.5 transition-colors cursor-pointer ${
              isLineDarkMode
                ? 'bg-purple-600 border-purple-600 text-white shadow-xs'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Dark</span>
          </button>
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Kontrol Tata Letak & Spasi' : 'Layout & Spacing Controls'}
        icon={<Sliders className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{isId ? 'Jarak Pengirim Sama' : 'Same Sender Gap'}</label>
              <span className="text-xs font-mono font-bold text-purple-600 tabular-nums">{data.sameSenderGap ?? 14}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="40"
              value={data.sameSenderGap ?? 14}
              onChange={(e) => updateField('sameSenderGap', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{isId ? 'Jarak Pengirim Beda' : 'Different Sender Gap'}</label>
              <span className="text-xs font-mono font-bold text-purple-600 tabular-nums">{data.differentSenderGap ?? 18}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="60"
              value={data.differentSenderGap ?? 18}
              onChange={(e) => updateField('differentSenderGap', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{isId ? 'Kebulatan Balon' : 'Bubble Rounds'}</label>
              <span className="text-xs font-mono font-bold text-purple-600 tabular-nums">{data.bubbleRoundness ?? 18}px</span>
            </div>
            <input
              type="range"
              min="0"
              max="30"
              value={data.bubbleRoundness ?? 18}
              onChange={(e) => updateField('bubbleRoundness', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{isId ? 'Ukuran Foto' : 'Photo Size'}</label>
              <span className="text-xs font-mono font-bold text-purple-600 tabular-nums">{data.imageSize ?? 240}px</span>
            </div>
            <input
              type="range"
              min={100}
              max={300}
              step={5}
              value={data.imageSize ?? 240}
              onChange={(e) => {
                const nextSize = parseInt(e.target.value, 10);
                onChange({
                  ...data,
                  imageSize: nextSize,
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
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{isId ? 'Ukuran Teks Pesan' : 'Message Text Size'}</label>
              <span className="text-xs font-mono font-bold text-purple-600 tabular-nums">{data.messageTextSize ?? 14.5}px</span>
            </div>
            <input
              type="range"
              min={11}
              max={21}
              step={0.5}
              value={data.messageTextSize ?? 14.5}
              onChange={(e) => updateField('messageTextSize', parseFloat(e.target.value))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300">{isId ? 'Lebar Bubble' : 'Bubble Width'}</label>
              <span className="text-xs font-mono font-bold text-purple-600 tabular-nums">{data.bubbleMaxWidth ?? 82}%</span>
            </div>
            <input
              type="range"
              min={50}
              max={95}
              step={1}
              value={data.bubbleMaxWidth ?? 82}
              onChange={(e) => updateField('bubbleMaxWidth', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
          <label className={FORM_LABEL_CLS}>{isId ? 'Rasio Aspek' : 'Aspect Ratio'}</label>
          <select
            value={data.aspectRatio || '9:16'}
            onChange={(e) => updateField('aspectRatio', e.target.value as LineChatData['aspectRatio'])}
            className={FORM_SELECT_CLS}
          >
            <option value="9:16">9:16 ({isId ? 'Layar Penuh Ponsel' : 'Phone Fullscreen'})</option>
            <option value="4:5">4:5 ({isId ? 'Kartu Instagram' : 'Instagram Card'})</option>
            <option value="1:1">1:1 ({isId ? 'Persegi' : 'Square'})</option>
          </select>
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Wallpaper Chat (Latar Belakang)' : 'Chat Wallpaper (Background)'}
        icon={<ImageIcon className="w-3.5 h-3.5" />}
        rightSlot={
          data.chatWallpaperUrl ? (
            <button
              type="button"
              onClick={() =>
                updateFields({
                  chatWallpaperUrl: '',
                  chatWallpaperType: 'default-sky',
                })
              }
              className="text-rose-500 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 text-[11px] font-bold cursor-pointer"
            >
              {isId ? 'Hapus Wallpaper' : 'Remove Wallpaper'}
            </button>
          ) : undefined
        }
      >
        <div className="space-y-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Jenis Latar Belakang' : 'Background Mode'}
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(
                [
                  { id: 'default-sky', label: isId ? 'Ikuti Tema' : 'Theme Default' },
                  { id: 'custom-image', label: isId ? 'Gambar Upload' : 'Custom Image' },
                ] as const
              ).map((mode) => {
                const currentType =
                  data.chatWallpaperType === 'custom-image' ? 'custom-image' : 'default-sky';
                const isActive = currentType === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => updateField('chatWallpaperType', mode.id)}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-purple-600 border-purple-500 text-white shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {mode.label}
                  </button>
                );
              })}
            </div>
          </div>

          <ImageUploader
            label={isId ? 'Upload Gambar Wallpaper Chat' : 'Upload Chat Wallpaper Image'}
            value={data.chatWallpaperUrl || ''}
            onChange={(url) =>
              updateFields({
                chatWallpaperUrl: url,
                chatWallpaperType: url ? 'custom-image' : 'default-sky',
              })
            }
            onClear={() =>
              updateFields({
                chatWallpaperUrl: '',
                chatWallpaperType: 'default-sky',
              })
            }
            cropShape="rect"
            allow916={true}
            skipCompression={true}
            maxOutputDimension={2560}
            quality={0.96}
            aspectHint="9:16, 4:5, 1:1"
          />

          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={data.headerBgStyle === 'wallpaper'}
              onChange={(e) =>
                updateField('headerBgStyle', e.target.checked ? 'wallpaper' : 'light-gray')
              }
              className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
            />
            <span>
              {isId
                ? 'Header Transparan (Menyatu dengan Wallpaper)'
                : 'Transparent Header (Blend with Wallpaper)'}
            </span>
          </label>
        </div>
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Preset Tema & Kustomisasi Warna' : 'Chat Theme Presets & Color Customization'}
        icon={<Palette className="w-3.5 h-3.5" />}
        rightSlot={
          <button
            type="button"
            id="line-enable-custom-theme-toggle"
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
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                  {isId ? 'Preset Tema' : 'Theme Presets'}
                </label>
                <span className="text-[10px] text-slate-500 dark:text-slate-400 font-mono">
                  {LINE_THEME_PRESETS_FORM.length} {isId ? 'pilihan' : 'options'}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {LINE_THEME_PRESETS_FORM.map((p) => {
                  const isSelected =
                    data.themePreset === p.id ||
                    (p.id === 'wine' && data.themePreset === 'soft-red') ||
                    (p.id === 'soft-sage' && data.themePreset === 'yellow-green');
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onApplyThemePreset(p.id)}
                      className={`p-2 rounded-lg border text-left transition-colors cursor-pointer flex flex-col justify-between ${
                        isSelected
                          ? 'border-purple-600 bg-purple-50/70 dark:bg-purple-950/40 ring-1 ring-purple-500'
                          : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <span className="text-[11px] font-bold text-slate-800 dark:text-slate-100 truncate">
                          {p.id === 'pastel-purple'
                            ? (isId ? 'Ungu Pastel' : 'Pastel Purple')
                            : p.id === 'pastel-blue'
                            ? (isId ? 'Biru Pastel' : 'Pastel Blue')
                            : p.name}
                        </span>
                        {isSelected && <Check className="w-3 h-3 text-purple-600 shrink-0" />}
                      </div>
                      <div className="flex items-center space-x-1">
                        <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: p.chatWallpaperColor }} title="Canvas" />
                        <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: p.senderBubbleColor }} title="Send Bubble" />
                        <span className="w-3 h-3 rounded-full border border-black/10" style={{ backgroundColor: p.receiverBubbleColor }} title="Receive Bubble" />
                      </div>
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
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {colorPickers.map((item) => (
                    <div key={item.key}>
                      <label className="text-[11px] text-slate-600 dark:text-slate-300 font-semibold block mb-1 truncate">
                        {item.label}
                      </label>
                      <div className="flex items-center space-x-2">
                        <input
                          type="color"
                          value={toHexForPicker(item.value || item.fallback)}
                          onChange={(e) => {
                            updateFields({
                              [item.key]: e.target.value,
                              themePreset: 'custom',
                              useCustomColors: true,
                            });
                          }}
                          className="w-8 h-8 rounded-md cursor-pointer border border-slate-300 dark:border-slate-700 p-0 bg-transparent shrink-0"
                        />
                        <input
                          type="text"
                          value={item.value}
                          placeholder={item.placeholder}
                          onChange={(e) => {
                            updateFields({
                              [item.key]: e.target.value,
                              themePreset: 'custom',
                              useCustomColors: true,
                            });
                          }}
                          className={`${FORM_INPUT_CLS} font-mono text-[11px]`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {isId
              ? 'Centang "Aktifkan Tema Kustom" di atas untuk memilih preset tema LINE atau menyesuaikan warna chat.'
              : 'Check "Enable Theme Customization" above to choose LINE theme presets or customize chat colors.'}
          </p>
        )}
      </FormSectionCard>
    </div>
  );
};
