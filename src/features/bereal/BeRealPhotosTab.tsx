import React from 'react';
import { ArrowLeftRight, Camera, Eye, EyeOff, RotateCcw, User } from 'lucide-react';
import { BeRealData, BeRealPipPosition } from '../../types';
import { ImageUploader } from '../../components/FormControls';
import { FormSectionCard, FORM_LABEL_CLS, FORM_SUBBOX_CLS, FORM_TOGGLE_CHIP_CLS } from '../../components/FormSectionUI';

interface BeRealPhotosTabProps {
  safeData: BeRealData;
  isId: boolean;
  updateField: <K extends keyof BeRealData>(field: K, value: BeRealData[K]) => void;
  updateFields: (patch: Partial<BeRealData>) => void;
}

export const BeRealPhotosTab: React.FC<BeRealPhotosTabProps> = ({
  safeData,
  isId,
  updateField,
  updateFields,
}) => (
  <div className="space-y-4">
    {/* 1. MAIN PHOTO */}
    <FormSectionCard
      title={isId ? 'Main Photo (Foto Utama)' : 'Main Photo'}
      subtitle={isId ? 'Unggah, crop, zoom, dan atur posisi foto utama' : 'Upload, crop, zoom, and position main photo'}
      icon={<Camera className="w-3.5 h-3.5" />}
    >
      <ImageUploader
        label={isId ? 'Foto Utama (Belakang)' : 'Main Photo (Back Camera)'}
        value={safeData.primaryImage || ''}
        onChange={(url) =>
          updateFields({
            primaryImage: url,
            savedPrimaryImage: url ? url : safeData.savedPrimaryImage || '',
          })
        }
        initialAspect={
          safeData.aspectRatio === '1:1'
            ? 1
            : safeData.aspectRatio === '4:5'
              ? 4 / 5
              : safeData.aspectRatio === '9:16'
                ? 9 / 16
                : 3 / 4
        }
        aspectHint="3:4, 4:5, 1:1"
      />

      <div className={FORM_SUBBOX_CLS}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">
            {isId ? 'Zoom & Posisi Foto Utama' : 'Main Photo Zoom & Position'}
          </span>
          <button
            type="button"
            onClick={() => updateFields({ mainImageScale: 1, mainImageX: 50, mainImageY: 50 })}
            className="text-[11px] text-purple-600 dark:text-purple-400 hover:underline font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-slate-600 dark:text-slate-300 font-medium">Zoom</span>
            <span className="font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">{(safeData.mainImageScale ?? 1).toFixed(2)}x</span>
          </div>
          <input
            type="range"
            min={1}
            max={3}
            step={0.05}
            value={safeData.mainImageScale ?? 1}
            onChange={(e) => updateField('mainImageScale', parseFloat(e.target.value))}
            className="w-full accent-purple-600 cursor-pointer"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600 dark:text-slate-300 font-medium">{isId ? 'Posisi Horizontal' : 'Position X'}</span>
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">{safeData.mainImageX ?? 50}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={safeData.mainImageX ?? 50}
              onChange={(e) => updateField('mainImageX', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
          <div>
            <div className="flex justify-between text-[11px] mb-1">
              <span className="text-slate-600 dark:text-slate-300 font-medium">{isId ? 'Posisi Vertikal' : 'Position Y'}</span>
              <span className="font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">{safeData.mainImageY ?? 50}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={safeData.mainImageY ?? 50}
              onChange={(e) => updateField('mainImageY', parseInt(e.target.value, 10))}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>
      </div>

      <label className={FORM_TOGGLE_CHIP_CLS}>
        <input
          type="checkbox"
          checked={safeData.showClearPhotoButton ?? true}
          onChange={(e) => updateField('showClearPhotoButton', e.target.checked)}
          className="rounded text-purple-600 focus:ring-0 accent-purple-600 cursor-pointer"
        />
        <span>
          {isId ? 'Tombol Hapus Foto (X) di Pojok Kanan Atas' : 'Top-Right Clear Photo (X) Button'}
        </span>
      </label>
    </FormSectionCard>

    {/* 2. SELFIE PHOTO (DUAL CAMERA PIP) */}
    <FormSectionCard
      title={isId ? 'Selfie Photo (Kamera Depan)' : 'Selfie Photo (Dual Camera)'}
      subtitle={isId ? 'Seret langsung di preview atau pilih sudut' : 'Drag on preview or pick a corner'}
      icon={<User className="w-3.5 h-3.5" />}
      rightSlot={
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => updateField('isSwapped', !safeData.isSwapped)}
            className="px-2 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeftRight className="w-3 h-3" />
            <span>{isId ? 'Tukar' : 'Swap'}</span>
          </button>
          <button
            type="button"
            onClick={() => updateField('showSelfie', !(safeData.showSelfie ?? true))}
            className={`p-1.5 rounded-lg border cursor-pointer ${
              safeData.showSelfie ?? true
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400'
            }`}
            title={isId ? 'Tampilkan / Sembunyikan Selfie' : 'Toggle Selfie'}
          >
            {safeData.showSelfie ?? true ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          </button>
        </div>
      }
    >
      {(safeData.showSelfie ?? true) && (
        <>
          <ImageUploader
            label={isId ? 'Foto Selfie (Depan)' : 'Selfie Photo (Front Camera)'}
            value={safeData.secondaryImage || ''}
            onChange={(url) => updateField('secondaryImage', url)}
            initialAspect={3 / 4}
            aspectHint="3:4, 1:1"
          />

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className={FORM_LABEL_CLS}>{isId ? 'Posisi Layout Selfie' : 'Selfie Layout Position'}</label>
              {safeData.pipUseCustomPos && (
                <span className="text-[10px] font-semibold text-purple-600 dark:text-purple-400">
                  {isId ? 'Posisi Drag Kustom' : 'Custom Drag Position'}
                </span>
              )}
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              {(
                [
                  { id: 'top-left', label: isId ? 'Kiri Atas' : 'Top Left' },
                  { id: 'top-right', label: isId ? 'Kanan Atas' : 'Top Right' },
                  { id: 'bottom-left', label: isId ? 'Kiri Bawah' : 'Bottom Left' },
                  { id: 'bottom-right', label: isId ? 'Kanan Bawah' : 'Bottom Right' },
                ] as const
              ).map((pos) => {
                const active = !safeData.pipUseCustomPos && (safeData.pipPosition || 'top-left') === pos.id;
                return (
                  <button
                    key={pos.id}
                    type="button"
                    onClick={() => updateFields({ pipPosition: pos.id as BeRealPipPosition, pipUseCustomPos: false })}
                    className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
                      active
                        ? 'bg-purple-600 border-purple-500 text-white'
                        : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {pos.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className={FORM_SUBBOX_CLS}>
            <div>
              <div className="flex justify-between text-[11px] mb-1">
                <span className="text-slate-600 dark:text-slate-300 font-medium">{isId ? 'Ukuran Selfie' : 'Selfie Size'}</span>
                <span className="font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">{safeData.pipSizePercent ?? 29}%</span>
              </div>
              <input
                type="range"
                min={18}
                max={42}
                value={safeData.pipSizePercent ?? 29}
                onChange={(e) => updateField('pipSizePercent', parseInt(e.target.value, 10))}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{isId ? 'Tebal Border Hitam' : 'Black Border'}</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">{safeData.pipBorderWidth ?? 3}px</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={6}
                  value={safeData.pipBorderWidth ?? 3}
                  onChange={(e) => updateField('pipBorderWidth', parseInt(e.target.value, 10))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
              <div>
                <div className="flex justify-between text-[11px] mb-1">
                  <span className="text-slate-600 dark:text-slate-300 font-medium">{isId ? 'Sudut Selfie' : 'Selfie Radius'}</span>
                  <span className="font-mono font-bold text-slate-800 dark:text-slate-100 tabular-nums">{safeData.pipRadius ?? 18}px</span>
                </div>
                <input
                  type="range"
                  min={8}
                  max={28}
                  value={safeData.pipRadius ?? 18}
                  onChange={(e) => updateField('pipRadius', parseInt(e.target.value, 10))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <div>
                <span className="block text-[10px] mb-1 text-slate-600 dark:text-slate-300 font-medium tabular-nums">
                  Zoom ({(safeData.secondaryImageScale ?? 1).toFixed(1)}x)
                </span>
                <input
                  type="range"
                  min={1}
                  max={3}
                  step={0.1}
                  value={safeData.secondaryImageScale ?? 1}
                  onChange={(e) => updateField('secondaryImageScale', parseFloat(e.target.value))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
              <div>
                <span className="block text-[10px] mb-1 text-slate-600 dark:text-slate-300 font-medium tabular-nums">
                  Pos X ({safeData.secondaryImageX ?? 50}%)
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={safeData.secondaryImageX ?? 50}
                  onChange={(e) => updateField('secondaryImageX', parseInt(e.target.value, 10))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
              <div>
                <span className="block text-[10px] mb-1 text-slate-600 dark:text-slate-300 font-medium tabular-nums">
                  Pos Y ({safeData.secondaryImageY ?? 50}%)
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={safeData.secondaryImageY ?? 50}
                  onChange={(e) => updateField('secondaryImageY', parseInt(e.target.value, 10))}
                  className="w-full accent-purple-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </>
      )}
    </FormSectionCard>
  </div>
);
