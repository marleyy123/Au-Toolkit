import React, { useEffect, useState } from 'react';
import {
  Bookmark,
  BookmarkPlus,
  Check,
  Moon,
  Palette,
  Sun,
  Trash2,
} from 'lucide-react';
import { WhatsAppChatListData } from '../../../../types';
import { WHATSAPP_CHAT_PRESETS, WhatsAppPresetTheme } from '../../../../data/whatsappPresets';
import { toHexForPicker } from '../../../../utils/colorUtils';
import { useLanguage } from '../../../../context/LanguageContext';
import {
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
} from '../../../../components/FormSectionUI';
import { getWaUserStorageKey } from './chatListHelpers';

interface ColorInputRowProps {
  label: string;
  value?: string;
  defaultHex: string;
  onChange: (val: string) => void;
  onClear: () => void;
}

const ColorInputRow: React.FC<ColorInputRowProps> = ({
  label,
  value,
  defaultHex,
  onChange,
  onClear,
}) => {
  const { isId } = useLanguage();
  const currentVal = value ?? '';
  const isFilled = Boolean(currentVal.trim());

  return (
    <div>
      <div className="flex items-center justify-between mb-1">
        <label className="block text-[11px] font-semibold truncate text-slate-700 dark:text-slate-300">
          {label}
        </label>
        {isFilled && (
          <button
            type="button"
            onClick={onClear}
            className="text-[10px] text-slate-400 hover:text-red-500 transition-colors font-mono cursor-pointer px-1 rounded"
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
            className={`${FORM_INPUT_CLS} !pl-2 !pr-7 font-mono`}
          />
          {isFilled && (
            <button
              type="button"
              onClick={onClear}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-red-500 p-0.5 rounded cursor-pointer transition-colors"
            >
              <Trash2 className="w-3 h-3" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

interface Props {
  data: WhatsAppChatListData;
  isId: boolean;
  onChange: (updated: WhatsAppChatListData) => void;
  onUpdateField: <K extends keyof WhatsAppChatListData>(
    key: K,
    value: WhatsAppChatListData[K]
  ) => void;
}

export const WhatsAppChatListThemeTab: React.FC<Props> = ({
  data,
  isId,
  onChange,
  onUpdateField,
}) => {
  const [savedCustomThemes, setSavedCustomThemes] = useState<WhatsAppPresetTheme[]>(() => {
    try {
      const storageKey = getWaUserStorageKey();
      let stored = localStorage.getItem(storageKey);
      if (!stored) {
        stored = localStorage.getItem('au_toolkit_wa_saved_custom_themes');
      }
      if (!stored) return [];
      const parsed = JSON.parse(stored);
      return Array.isArray(parsed)
        ? parsed.filter((t) => t && typeof t === 'object' && t.id)
        : [];
    } catch {
      return [];
    }
  });
  const [newThemeName, setNewThemeName] = useState('');
  const [saveSuccessMsg, setSaveSuccessMsg] = useState(false);
  const [isThemeCustomizationOpen, setIsThemeCustomizationOpen] = useState<boolean>(
    Boolean(data.useCustomColors)
  );
  const [showFineTuneColors, setShowFineTuneColors] = useState(false);

  useEffect(() => {
    if (typeof data.useCustomColors === 'boolean') {
      setIsThemeCustomizationOpen(data.useCustomColors);
    }
  }, [data.useCustomColors]);

  const handleToggleThemeCustomization = () => {
    const nextState = !isThemeCustomizationOpen;
    setIsThemeCustomizationOpen(nextState);
    if (nextState) {
      const isLightMode = (data.theme || 'light') === 'light';
      const fallbackPreset =
        WHATSAPP_CHAT_PRESETS.find(
          (p) => p.id === (isLightMode ? 'wa-classic-light' : 'wa-classic-dark')
        ) || WHATSAPP_CHAT_PRESETS[0];
      onChange({
        ...data,
        useCustomColors: true,
        activeThemePreset:
          data.activeThemePreset ||
          fallbackPreset?.id ||
          (isLightMode ? 'wa-classic-light' : 'wa-classic-dark'),
        chatBgColor:
          data.chatBgColor ||
          fallbackPreset?.chatBgColor ||
          (isLightMode ? '#efeae2' : '#0b141a'),
        headerBgColor:
          data.headerBgColor ||
          fallbackPreset?.headerBgColor ||
          (isLightMode ? '#ffffff' : '#1c1c1e'),
        headerTextColor:
          data.headerTextColor ||
          fallbackPreset?.headerTextColor ||
          (isLightMode ? '#111b21' : '#ffffff'),
        inputBgColor:
          data.inputBgColor ||
          fallbackPreset?.inputBgColor ||
          (isLightMode ? '#f0f2f5' : '#1c1c1e'),
        cameraBgColor:
          data.cameraBgColor ||
          fallbackPreset?.cameraBgColor ||
          (isLightMode ? '#1dab61' : '#00a884'),
        cameraIconColor:
          data.cameraIconColor || fallbackPreset?.cameraIconColor || '#ffffff',
        iconColor:
          data.iconColor ||
          fallbackPreset?.iconColor ||
          (isLightMode ? '#1dab61' : '#00a884'),
        mainTextColor:
          data.mainTextColor ||
          fallbackPreset?.mainTextColor ||
          (isLightMode ? '#111b21' : '#ffffff'),
        secondaryTextColor:
          data.secondaryTextColor ||
          fallbackPreset?.secondaryTextColor ||
          (isLightMode ? '#667781' : '#8696a0'),
        timestampColor:
          data.timestampColor ||
          fallbackPreset?.timestampColor ||
          (isLightMode ? '#667781' : '#8696a0'),
      });
    } else {
      onUpdateField('useCustomColors', false);
    }
  };

  const handleApplyPreset = (preset?: WhatsAppPresetTheme) => {
    if (!preset) return;
    setIsThemeCustomizationOpen(true);
    onChange({
      ...data,
      useCustomColors: true,
      activeThemePreset: preset.id,
      theme: preset.theme,
      chatBgColor: preset.chatBgColor,
      headerBgColor: preset.headerBgColor,
      headerTextColor: preset.headerTextColor,
      inputBgColor: preset.inputBgColor,
      cameraBgColor: preset.cameraBgColor,
      cameraIconColor: preset.cameraIconColor,
      iconColor: preset.iconColor,
      mainTextColor: preset.mainTextColor,
      secondaryTextColor: preset.secondaryTextColor,
      timestampColor: preset.timestampColor || preset.secondaryTextColor,
    });
  };

  const handleSaveCustomTheme = () => {
    const trimmed = newThemeName.trim();
    if (!trimmed) return;
    const newPreset: WhatsAppPresetTheme = {
      id: 'custom-' + Date.now(),
      name: trimmed,
      description: 'User saved custom theme',
      chatBgColor: data.chatBgColor || '#0b141a',
      senderBubbleColor: '#005C4B',
      receiverBubbleColor: '#202c33',
      inputBgColor: data.inputBgColor || '#1c1c1e',
      cameraBgColor: data.cameraBgColor || '#00a884',
      cameraIconColor: data.cameraIconColor || '#ffffff',
      iconColor: data.iconColor || '#00a884',
      headerBgColor: data.headerBgColor || '#1c1c1e',
      headerTextColor: data.headerTextColor || data.mainTextColor || '#ffffff',
      mainTextColor: data.mainTextColor || '#ffffff',
      secondaryTextColor: data.secondaryTextColor || '#8696a0',
      timestampColor: data.timestampColor || data.secondaryTextColor || '#8696a0',
      theme: data.theme || 'light',
    };
    const updated = [newPreset, ...savedCustomThemes];
    setSavedCustomThemes(updated);
    try {
      localStorage.setItem(getWaUserStorageKey(), JSON.stringify(updated));
    } catch {}
    setNewThemeName('');
    setSaveSuccessMsg(true);
    setTimeout(() => setSaveSuccessMsg(false), 2500);
    onUpdateField('activeThemePreset', newPreset.id);
  };

  const handleDeleteCustomTheme = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const filtered = savedCustomThemes.filter((t) => t && t.id !== id);
    setSavedCustomThemes(filtered);
    try {
      localStorage.setItem(getWaUserStorageKey(), JSON.stringify(filtered));
    } catch {}
  };

  return (
    <FormSectionCard
      title={isId ? 'Tema & Kustomisasi Warna' : 'Theme & Color Customization'}
      icon={<Palette className="w-3.5 h-3.5 text-purple-600" />}
    >
      <div>
        <label className={FORM_LABEL_CLS}>
          {isId ? 'Mode Tema' : 'Theme Mode'}{' '}
          {data.useCustomColors && (
            <span className="text-amber-500 font-normal text-[10px]">
              ({isId ? 'Kustom Aktif' : 'Custom Active'})
            </span>
          )}
        </label>
        <div className="grid grid-cols-2 gap-2">
          {(['light', 'dark'] as const).map((t) => {
            const isDisabled = Boolean(data.useCustomColors);
            const isSelected = !isDisabled && (data.theme || 'light') === t;
            return (
              <button
                key={t}
                type="button"
                disabled={isDisabled}
                onClick={() => onUpdateField('theme', t)}
                className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                  isDisabled
                    ? 'opacity-50 cursor-not-allowed border-slate-200 dark:border-slate-700'
                    : isSelected
                      ? 'bg-purple-600 border-purple-500 text-white cursor-pointer'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer'
                }`}
              >
                {t === 'light' ? (
                  <>
                    <Sun className="w-3.5 h-3.5" />
                    <span>{isId ? 'Terang' : 'Light'}</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5" />
                    <span>{isId ? 'Gelap' : 'Dark'}</span>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <span className="text-xs font-bold">
            {isId
              ? 'Preset Tema & Warna Kustom'
              : 'Chat Theme Presets & Color Customization'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isThemeCustomizationOpen}
            onClick={handleToggleThemeCustomization}
            className="inline-flex items-center space-x-2 cursor-pointer px-3 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white transition-all select-none shrink-0"
          >
            <div
              className={`w-4 h-4 rounded flex items-center justify-center transition-all ${
                isThemeCustomizationOpen
                  ? 'bg-purple-600 border border-purple-600 text-white'
                  : 'border-2 border-slate-400'
              }`}
            >
              {isThemeCustomizationOpen && <Check className="w-3 h-3 stroke-[3]" />}
            </div>
            <span className="text-xs font-bold whitespace-nowrap">
              {isId ? 'Aktifkan Tema Kustom' : 'Enable Theme Customization'}
            </span>
          </button>
        </div>

        {isThemeCustomizationOpen && (
          <div className={FORM_SUBBOX_CLS}>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-semibold">
                  {isId ? 'Preset Tema' : 'Theme Presets'}
                </label>
                <span className="text-[10px] text-slate-400 font-mono tabular-nums">
                  {WHATSAPP_CHAT_PRESETS.length + savedCustomThemes.length}{' '}
                  {isId ? 'pilihan' : 'options'}
                </span>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                {WHATSAPP_CHAT_PRESETS.map((preset) => {
                  const isSelected = data.activeThemePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center space-x-1.5 cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600 text-white ring-2 ring-purple-300 dark:ring-purple-500/40'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full border border-white/30 shrink-0"
                        style={{ backgroundColor: preset.cameraBgColor || preset.chatBgColor }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  );
                })}

                {savedCustomThemes.map((theme) => {
                  const isSelected = data.activeThemePreset === theme.id;
                  return (
                    <div
                      key={theme.id}
                      onClick={() => handleApplyPreset(theme)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-purple-600 text-white border-purple-600 ring-2 ring-purple-300'
                          : 'bg-white dark:bg-slate-900 border-purple-300 dark:border-purple-800 text-purple-800 dark:text-purple-300'
                      }`}
                    >
                      <Bookmark className="w-3 h-3" />
                      <span>{theme.name}</span>
                      <button
                        type="button"
                        onClick={(e) => handleDeleteCustomTheme(theme.id, e)}
                        className="ml-1 p-0.5 rounded hover:bg-red-500 hover:text-white cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2">
              <label className="text-xs font-semibold flex items-center gap-1.5">
                <BookmarkPlus className="w-3.5 h-3.5 text-purple-500" />
                <span>{isId ? 'Simpan Tema Kustom' : 'Save Current Custom Theme'}</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newThemeName}
                  onChange={(e) => setNewThemeName(e.target.value)}
                  placeholder={isId ? 'Nama preset (misal: Sunset)' : 'Preset name (e.g. Sunset)'}
                  className={`${FORM_INPUT_CLS} flex-1`}
                />
                <button
                  type="button"
                  onClick={handleSaveCustomTheme}
                  disabled={!newThemeName.trim()}
                  className="px-3 py-1.5 bg-purple-600 text-white rounded-lg text-xs font-bold hover:bg-purple-700 disabled:opacity-50 cursor-pointer shrink-0"
                >
                  {isId ? 'Simpan' : 'Save'}
                </button>
              </div>
              {saveSuccessMsg && (
                <p className="text-[11px] font-semibold text-purple-500">
                  {isId ? 'Preset kustom tersimpan!' : 'Custom preset saved!'}
                </p>
              )}
            </div>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-700 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={showFineTuneColors}
                    onChange={(e) => setShowFineTuneColors(e.target.checked)}
                    className="w-3.5 h-3.5 rounded accent-purple-600 cursor-pointer"
                  />
                  <span className="text-[11px] font-bold">
                    {isId
                      ? 'Sesuaikan elemen warna visual secara individual'
                      : 'Fine-tune individual visual color elements'}
                  </span>
                </label>
                {showFineTuneColors && (
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...data,
                        useCustomColors: false,
                        activeThemePreset: '',
                        chatBgColor: '',
                        headerBgColor: '',
                        headerTextColor: '',
                        inputBgColor: '',
                        cameraBgColor: '',
                        cameraIconColor: '',
                        iconColor: '',
                        mainTextColor: '',
                        secondaryTextColor: '',
                        timestampColor: '',
                      })
                    }
                    className="text-[10px] text-slate-400 hover:text-red-500 font-mono cursor-pointer shrink-0"
                  >
                    {isId ? 'Reset Warna' : 'Reset Colors'}
                  </button>
                )}
              </div>

              {showFineTuneColors && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <ColorInputRow
                    label={isId ? 'Latar Daftar Chat' : 'Chat List Background'}
                    value={data.chatBgColor}
                    defaultHex="#0b141a"
                    onChange={(val) =>
                      onChange({ ...data, useCustomColors: true, chatBgColor: val })
                    }
                    onClear={() =>
                      onChange({ ...data, useCustomColors: true, chatBgColor: '' })
                    }
                  />
                  <ColorInputRow
                    label={isId ? 'Latar Header & Nav Bawah' : 'Header & Bottom Nav BG'}
                    value={data.headerBgColor}
                    defaultHex="#1c1c1e"
                    onChange={(val) =>
                      onChange({ ...data, useCustomColors: true, headerBgColor: val })
                    }
                    onClear={() =>
                      onChange({ ...data, useCustomColors: true, headerBgColor: '' })
                    }
                  />
                  <ColorInputRow
                    label={isId ? 'Latar Search & Tombol' : 'Search Bar & Pill BG'}
                    value={data.inputBgColor}
                    defaultHex="#242424"
                    onChange={(val) =>
                      onChange({ ...data, useCustomColors: true, inputBgColor: val })
                    }
                    onClear={() =>
                      onChange({ ...data, useCustomColors: true, inputBgColor: '' })
                    }
                  />
                  <ColorInputRow
                    label={isId ? 'Warna Aksen & Badge' : 'Accent & Unread Badge'}
                    value={data.iconColor}
                    defaultHex="#25D366"
                    onChange={(val) =>
                      onChange({
                        ...data,
                        useCustomColors: true,
                        iconColor: val,
                        cameraBgColor: val,
                      })
                    }
                    onClear={() =>
                      onChange({
                        ...data,
                        useCustomColors: true,
                        iconColor: '',
                        cameraBgColor: '',
                      })
                    }
                  />
                  <ColorInputRow
                    label={isId ? 'Warna Teks Utama' : 'Primary Text Color'}
                    value={data.mainTextColor}
                    defaultHex="#ffffff"
                    onChange={(val) =>
                      onChange({
                        ...data,
                        useCustomColors: true,
                        mainTextColor: val,
                        headerTextColor: val,
                      })
                    }
                    onClear={() =>
                      onChange({
                        ...data,
                        useCustomColors: true,
                        mainTextColor: '',
                        headerTextColor: '',
                      })
                    }
                  />
                  <ColorInputRow
                    label={isId ? 'Warna Teks Sekunder' : 'Secondary Text Color'}
                    value={data.secondaryTextColor}
                    defaultHex="#8696a0"
                    onChange={(val) =>
                      onChange({
                        ...data,
                        useCustomColors: true,
                        secondaryTextColor: val,
                        timestampColor: val,
                      })
                    }
                    onClear={() =>
                      onChange({
                        ...data,
                        useCustomColors: true,
                        secondaryTextColor: '',
                        timestampColor: '',
                      })
                    }
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </FormSectionCard>
  );
};
