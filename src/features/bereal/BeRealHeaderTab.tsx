import React from 'react';
import { Clock, Music, Pause, Play, Trash2 } from 'lucide-react';
import { BeRealData, BeRealMusicIconType } from '../../types';
import { FormSectionCard, FORM_INPUT_CLS, FORM_LABEL_CLS, FORM_SUBBOX_CLS, FORM_TOGGLE_CHIP_CLS } from '../../components/FormSectionUI';

interface BeRealHeaderTabProps {
  safeData: BeRealData;
  isId: boolean;
  updateField: <K extends keyof BeRealData>(field: K, value: BeRealData[K]) => void;
  updateFields: (patch: Partial<BeRealData>) => void;
}

export const BeRealHeaderTab: React.FC<BeRealHeaderTabProps> = ({
  safeData,
  isId,
  updateField,
  updateFields,
}) => (
  <div className="space-y-4">
    {/* 3. TIMER & HEADER */}
    <FormSectionCard
      title={isId ? 'Timer & Header BeReal' : 'Timer & Header'}
      icon={<Clock className="w-3.5 h-3.5" />}
      rightSlot={
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={safeData.showTimer ?? true}
            onChange={(e) => updateField('showTimer', e.target.checked)}
            className="rounded text-purple-600 focus:ring-0 accent-purple-600"
          />
          <span>{isId ? 'Timer' : 'Show Timer'}</span>
        </label>
      }
    >
      {(safeData.showTimer ?? true) && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className={FORM_LABEL_CLS}>HH ({isId ? 'Jam' : 'Hrs'})</label>
              <input
                type="number"
                min={0}
                max={99}
                value={safeData.timerHours ?? 1}
                onChange={(e) =>
                  updateField('timerHours', Math.max(0, Math.min(99, parseInt(e.target.value || '0', 10) || 0)))
                }
                className={`${FORM_INPUT_CLS} font-mono text-center`}
              />
            </div>
            <div>
              <label className={FORM_LABEL_CLS}>MM ({isId ? 'Menit' : 'Min'})</label>
              <input
                type="number"
                min={0}
                max={59}
                value={safeData.timerMinutes ?? 26}
                onChange={(e) =>
                  updateField('timerMinutes', Math.max(0, Math.min(59, parseInt(e.target.value || '0', 10) || 0)))
                }
                className={`${FORM_INPUT_CLS} font-mono text-center`}
              />
            </div>
            <div>
              <label className={FORM_LABEL_CLS}>SS ({isId ? 'Detik' : 'Sec'})</label>
              <input
                type="number"
                min={0}
                max={59}
                value={safeData.timerSeconds ?? 48}
                onChange={(e) =>
                  updateField('timerSeconds', Math.max(0, Math.min(59, parseInt(e.target.value || '0', 10) || 0)))
                }
                className={`${FORM_INPUT_CLS} font-mono text-center`}
              />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => updateField('timerRunning', !(safeData.timerRunning ?? true))}
              className={`flex-1 py-1.5 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                safeData.timerRunning ?? true
                  ? 'bg-purple-600 border-purple-500 text-white'
                  : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {safeData.timerRunning ?? true ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>{isId ? 'Countdown Aktif (Jeda)' : 'Running (Pause)'}</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>{isId ? 'Dijeda (Lanjutkan)' : 'Paused (Resume)'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => updateFields({ timerHours: 1, timerMinutes: 26, timerSeconds: 48 })}
              className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-mono font-semibold cursor-pointer"
            >
              01:26:48
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className={FORM_LABEL_CLS}>{isId ? 'Teks Logo' : 'Logo Text'}</label>
          <input
            type="text"
            value={safeData.logoText || ''}
            onChange={(e) => updateField('logoText', e.target.value)}
            placeholder="BeReal."
            className={FORM_INPUT_CLS}
          />
        </div>
        <div className="flex flex-col justify-end gap-1.5">
          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={safeData.showLogo ?? true}
              onChange={(e) => updateField('showLogo', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span>{isId ? 'Tampilkan Logo BeReal.' : 'Show BeReal. Logo'}</span>
          </label>
          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={safeData.showBackButton ?? true}
              onChange={(e) => updateField('showBackButton', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span>{isId ? 'Tampilkan Chevron Kiri Atas' : 'Show Back Chevron'}</span>
          </label>
        </div>
      </div>
    </FormSectionCard>

    {/* 4. MUSIC */}
    <FormSectionCard
      title={isId ? 'Musik' : 'Music'}
      icon={<Music className="w-3.5 h-3.5" />}
      rightSlot={
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={safeData.showMusic ?? true}
            onChange={(e) => updateField('showMusic', e.target.checked)}
            className="rounded text-purple-600 focus:ring-0 accent-purple-600"
          />
          <span>{isId ? 'Tampilkan' : 'Show'}</span>
        </label>
      }
    >
      {(safeData.showMusic ?? true) && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Judul Lagu' : 'Song Title'}</label>
              <input
                type="text"
                value={safeData.musicSong || ''}
                onChange={(e) => updateField('musicSong', e.target.value)}
                placeholder={isId ? 'Contoh: Supernatural' : 'e.g. Supernatural'}
                className={FORM_INPUT_CLS}
              />
            </div>
            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Nama Artis' : 'Artist Name'}</label>
              <input
                type="text"
                value={safeData.musicArtist || ''}
                onChange={(e) => updateField('musicArtist', e.target.value)}
                placeholder={isId ? 'Contoh: NewJeans' : 'e.g. NewJeans'}
                className={FORM_INPUT_CLS}
              />
            </div>
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Ikon Musik' : 'Music Icon'}</label>
            <div className="grid grid-cols-4 gap-1.5">
              {(
                [
                  { id: 'notes', label: isId ? 'Not' : 'Notes' },
                  { id: 'disc', label: isId ? 'Piringan' : 'Disc' },
                  { id: 'spotify', label: 'Spotify' },
                  { id: 'apple', label: 'Apple' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updateField('musicIconType', opt.id as BeRealMusicIconType)}
                  className={`py-1.5 rounded-lg border text-[11px] font-bold cursor-pointer ${
                    (safeData.musicIconType || 'notes') === opt.id
                      ? 'bg-purple-600 border-purple-500 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 pt-1">
            <label className={FORM_TOGGLE_CHIP_CLS}>
              <input
                type="checkbox"
                checked={safeData.showMusicLabel ?? true}
                onChange={(e) => updateField('showMusicLabel', e.target.checked)}
                className="rounded text-purple-600 focus:ring-0 accent-purple-600"
              />
              <span>{isId ? 'Tampilkan Judul Musik' : 'Show Song Title'}</span>
            </label>

            {(safeData.musicSong || safeData.musicArtist) && (
              <button
                type="button"
                onClick={() => updateFields({ musicSong: '', musicArtist: '' })}
                className="px-2.5 py-1 rounded-lg bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-900 text-rose-600 dark:text-rose-400 text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{isId ? 'Hapus' : 'Remove'}</span>
              </button>
            )}
          </div>
        </>
      )}
    </FormSectionCard>
  </div>
);
