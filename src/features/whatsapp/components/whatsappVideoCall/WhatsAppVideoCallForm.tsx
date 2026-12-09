import React, { useState } from 'react';
import { CharacterPreset } from '../../../../types';
import { CharacterSelector, ImageUploader, SaveProfileButton } from '../../../../components/FormControls';
import { FormCategoryTabs, FormCategoryCard } from '../../../../components/FormSectionUI';
import { Camera, LayoutGrid, Mic, MicOff, Moon, Move, Sliders, Sun, Video, Volume2 } from 'lucide-react';
import { useLanguage } from '../../../../context/LanguageContext';

export type WhatsAppVideoCallPipPosition =
  | 'top-left'
  | 'top-center'
  | 'top-right'
  | 'bottom-left'
  | 'bottom-right'
  | 'custom';

export interface WhatsAppVideoCallData {
  callerName?: string;
  durationOrStatus?: string;
  mainVideoUrl?: string;
  selfVideoUrl?: string;
  remoteVideoImage?: string;
  selfVideoImage?: string;
  pipPosition?: WhatsAppVideoCallPipPosition;
  pipCustomX?: number;
  pipCustomY?: number;
  aspectRatio?: '9:16' | '4:5' | '1:1';
  theme?: 'light' | 'dark';
  isCameraOn?: boolean;
  isCameraOff?: boolean;
  isSpeakerOn?: boolean;
  isMuted?: boolean;
  showPipButtons?: boolean;
  showWatermark?: boolean;
  watermarkText?: string;
}

interface Props {
  data: WhatsAppVideoCallData;
  onChange: (updated: WhatsAppVideoCallData) => void;
  characters?: CharacterPreset[];
  activeCharacterId?: string;
  onSaveCharacter?: () => void;
  onSaveProfile?: () => void;
  onSelectCharacter?: (char: CharacterPreset) => void;
  onDeleteCharacter?: (id: string) => void;
  onRenameCharacter?: (id: string, newName: string) => void;
}

type VideoCallTab = 'cameras' | 'controls';

export const WhatsAppVideoCallForm: React.FC<Props> = ({
  data,
  onChange,
  characters = [],
  activeCharacterId,
  onSaveCharacter,
  onSaveProfile,
  onSelectCharacter,
  onDeleteCharacter,
  onRenameCharacter,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';
  const [activeTab, setActiveTab] = useState<VideoCallTab>('cameras');

  const safeData = data || ({} as WhatsAppVideoCallData);
  const mainVideoValue = safeData.mainVideoUrl || safeData.remoteVideoImage || '';
  const selfVideoValue = safeData.selfVideoUrl || safeData.selfVideoImage || '';
  const isCameraOn =
    safeData.isCameraOn !== undefined
      ? safeData.isCameraOn
      : safeData.isCameraOff !== undefined
        ? !safeData.isCameraOff
        : true;
  const isSpeakerOn = safeData.isSpeakerOn ?? true;
  const isMuted = safeData.isMuted ?? false;

  const updateField = <K extends keyof WhatsAppVideoCallData>(
    key: K,
    value: WhatsAppVideoCallData[K]
  ) => {
    onChange({ ...safeData, [key]: value });
  };

  const positionOptions: Array<{ id: WhatsAppVideoCallPipPosition; label: string }> = [
    { id: 'top-left', label: isId ? 'Atas Kiri' : 'Top Left' },
    { id: 'top-center', label: isId ? 'Atas Tengah' : 'Top Center' },
    { id: 'top-right', label: isId ? 'Atas Kanan' : 'Top Right' },
    { id: 'bottom-left', label: isId ? 'Bawah Kiri' : 'Bottom Left' },
    { id: 'bottom-right', label: isId ? 'Bawah Kanan' : 'Bottom Right' },
  ];

  return (
    <div className="space-y-4 text-slate-800 dark:text-slate-100">
      <CharacterSelector
        characters={characters}
        activeCharacterId={activeCharacterId}
        onSelect={onSelectCharacter}
        onSaveCurrent={onSaveCharacter}
        onDeleteCharacter={onDeleteCharacter}
        onRenameCharacter={onRenameCharacter}
        addLabel={isId ? '+ Tambah Folder' : '+ Add Folder'}
      />

      <FormCategoryTabs<VideoCallTab>
        activeTab={activeTab}
        onChange={setActiveTab}
        tabs={[
          { id: 'cameras', label: isId ? 'Kamera Video' : 'Camera Feeds', icon: <Camera className="w-3.5 h-3.5" /> },
          { id: 'controls', label: isId ? 'Posisi & Kontrol' : 'Position & Controls', icon: <Sliders className="w-3.5 h-3.5" /> },
        ]}
      />

      {activeTab === 'cameras' && (
        <FormCategoryCard
          title={isId ? 'Tampilan Kamera Video Call' : 'Video Call Camera Feeds'}
          icon={<Camera className="w-3.5 h-3.5 text-purple-600" />}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold block mb-1">
                {isId ? 'Nama Penelepon (Opsional)' : 'Caller Name (Optional)'}
              </label>
              <input
                type="text"
                value={safeData.callerName || ''}
                onChange={(e) => updateField('callerName', e.target.value)}
                placeholder={isId ? 'Nama kontak' : 'Contact name'}
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1">
                {isId ? 'Durasi / Status (Opsional)' : 'Duration / Status (Optional)'}
              </label>
              <input
                type="text"
                value={safeData.durationOrStatus || ''}
                onChange={(e) => updateField('durationOrStatus', e.target.value)}
                placeholder="04:21"
                className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs"
              />
            </div>
          </div>

          <ImageUploader
            label={isId ? 'Layar Penuh (Lawan Bicara)' : 'Full Screen (Main Video)'}
            value={mainVideoValue}
            onChange={(url) => onChange({ ...safeData, mainVideoUrl: url, remoteVideoImage: url })}
            onClear={() => onChange({ ...safeData, mainVideoUrl: '', remoteVideoImage: '' })}
            aspectRatio="9:16"
            allow916
          />

          <ImageUploader
            label={isId ? 'Kotak Kecil (Kamera Anda)' : 'Small Box (Self View)'}
            value={selfVideoValue}
            onChange={(url) => onChange({ ...safeData, selfVideoUrl: url, selfVideoImage: url })}
            onClear={() => onChange({ ...safeData, selfVideoUrl: '', selfVideoImage: '' })}
            aspectRatio="3:4"
          />
        </FormCategoryCard>
      )}

      {activeTab === 'controls' && (
        <div className="space-y-4">
          <FormCategoryCard
            title={isId ? 'Posisi Kotak Kecil & Rasio' : 'Small Box Position & Ratio'}
            icon={<Move className="w-3.5 h-3.5 text-purple-600" />}
          >
            <div className="grid grid-cols-3 gap-2">
              {positionOptions.map((pos) => (
                <button
                  key={pos.id}
                  type="button"
                  onClick={() =>
                    onChange({
                      ...safeData,
                      pipPosition: pos.id,
                      pipCustomX: undefined,
                      pipCustomY: undefined,
                    })
                  }
                  className={`py-2 px-2 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center truncate ${
                    (safeData.pipPosition || 'bottom-right') === pos.id
                      ? 'bg-purple-600 text-white border-purple-600'
                      : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {pos.label}
                </button>
              ))}
            </div>

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-1.5 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>{isId ? 'Mode Tema' : 'Theme Mode'}</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['light', 'dark'] as const).map((tMode) => {
                  const active = (safeData.theme || 'dark') === tMode;
                  return (
                    <button
                      key={tMode}
                      type="button"
                      onClick={() => updateField('theme', tMode)}
                      className={`py-1.5 px-2 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        active
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      {tMode === 'light' ? (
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

            <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
              <label className="text-xs text-slate-700 dark:text-slate-300 font-semibold mb-1.5 flex items-center gap-1.5">
                <LayoutGrid className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                <span>{isId ? 'Rasio Layar' : 'Aspect Ratio'}</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['9:16', '4:5', '1:1'] as const).map((ratio) => (
                  <button
                    key={ratio}
                    type="button"
                    onClick={() => updateField('aspectRatio', ratio)}
                    className={`py-1.5 px-2 rounded-lg border text-xs font-bold transition-all cursor-pointer text-center ${
                      (safeData.aspectRatio || '9:16') === ratio
                        ? 'bg-purple-600 text-white border-purple-600'
                        : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {ratio}
                  </button>
                ))}
              </div>
            </div>
          </FormCategoryCard>

          <FormCategoryCard
            title={isId ? 'Status Tombol Kontrol' : 'Call Control Buttons'}
            icon={<Sliders className="w-3.5 h-3.5 text-purple-600" />}
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => onChange({ ...safeData, isCameraOn: !isCameraOn, isCameraOff: isCameraOn })}
                className={`p-2 rounded-lg border flex items-center justify-between text-xs font-semibold cursor-pointer transition-all ${
                  isCameraOn
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <Video className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                  <span className="truncate">{isId ? 'Kamera' : 'Camera'}</span>
                </span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0">
                  {isCameraOn ? (isId ? 'AKTIF' : 'ON') : (isId ? 'MATI' : 'OFF')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateField('isSpeakerOn', !isSpeakerOn)}
                className={`p-2 rounded-lg border flex items-center justify-between text-xs font-semibold cursor-pointer transition-all ${
                  isSpeakerOn
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  <Volume2 className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                  <span className="truncate">Speaker</span>
                </span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0">
                  {isSpeakerOn ? (isId ? 'AKTIF' : 'ON') : (isId ? 'MATI' : 'OFF')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateField('isMuted', !isMuted)}
                className={`p-2 rounded-lg border flex items-center justify-between text-xs font-semibold cursor-pointer transition-all ${
                  !isMuted
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span className="flex items-center gap-1.5 min-w-0">
                  {isMuted ? (
                    <MicOff className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  ) : (
                    <Mic className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400 shrink-0" />
                  )}
                  <span className="truncate">{isId ? 'Mikrofon' : 'Mic'}</span>
                </span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0">
                  {isMuted ? (isId ? 'BISU' : 'MUTED') : (isId ? 'AKTIF' : 'ON')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => updateField('showPipButtons', !(safeData.showPipButtons !== false))}
                className={`p-2 rounded-lg border flex items-center justify-between text-xs font-semibold cursor-pointer transition-all ${
                  safeData.showPipButtons !== false
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-300 dark:border-purple-800 text-purple-900 dark:text-purple-200'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                }`}
              >
                <span className="truncate">{isId ? 'Ikon Kotak Kecil' : 'Small Box Icons'}</span>
                <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shrink-0">
                  {safeData.showPipButtons !== false ? (isId ? 'AKTIF' : 'ON') : (isId ? 'MATI' : 'OFF')}
                </span>
              </button>
            </div>
          </FormCategoryCard>
        </div>
      )}

      {onSaveProfile && (
        <div className="pt-1">
          <SaveProfileButton onSave={onSaveProfile} />
        </div>
      )}
    </div>
  );
};
