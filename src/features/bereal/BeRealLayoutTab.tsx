import React from 'react';
import { Check, Layout, Lock, Moon, Plus, Send, Smartphone, Sun, UserPlus } from 'lucide-react';
import { BeRealAudience, BeRealData } from '../../types';
import { FormSectionCard, FORM_INPUT_CLS, FORM_LABEL_CLS, FORM_SUBBOX_CLS, FORM_TOGGLE_CHIP_CLS } from '../../components/FormSectionUI';

interface BeRealLayoutTabProps {
  safeData: BeRealData;
  isId: boolean;
  addedFriends: string[];
  friendInput: string;
  setFriendInput: (val: string) => void;
  updateField: <K extends keyof BeRealData>(field: K, value: BeRealData[K]) => void;
  updateFields: (patch: Partial<BeRealData>) => void;
}

export const BeRealLayoutTab: React.FC<BeRealLayoutTabProps> = ({
  safeData,
  isId,
  addedFriends,
  friendInput,
  setFriendInput,
  updateField,
  updateFields,
}) => (
  <div className="space-y-4">
    {/* 5. AUDIENCE */}
    <FormSectionCard
      title={isId ? 'Audiens Postingan' : 'Audience'}
      icon={<Lock className="w-3.5 h-3.5" />}
      rightSlot={
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={safeData.showAudience ?? true}
            onChange={(e) => updateField('showAudience', e.target.checked)}
            className="rounded text-purple-600 focus:ring-0 accent-purple-600"
          />
          <span>{isId ? 'Tampilkan' : 'Show'}</span>
        </label>
      }
    >
      {(safeData.showAudience ?? true) && (
        <>
          <div className="grid grid-cols-3 gap-1.5">
            {(
              [
                { id: 'my-friends', label: isId ? 'Teman Saya' : 'My Friends' },
                { id: 'friends-of-friends', label: isId ? 'Teman dari Teman' : 'Friends of Friends' },
                { id: 'everyone', label: isId ? 'Semua Orang' : 'Everyone' },
              ] as const
            ).map((aud) => {
              const active = (safeData.audience || 'my-friends') === aud.id;
              return (
                <button
                  key={aud.id}
                  type="button"
                  onClick={() => updateFields({ audience: aud.id as BeRealAudience, audienceLabel: '' })}
                  className={`py-2 px-2 rounded-lg border text-[11px] font-bold truncate cursor-pointer ${
                    active
                      ? 'bg-purple-600 border-purple-500 text-white'
                      : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                >
                  {aud.label}
                </button>
              );
            })}
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Label Kustom Tombol Audiens' : 'Custom Audience Label'}</label>
            <input
              type="text"
              value={safeData.audienceLabel || ''}
              onChange={(e) => updateField('audienceLabel', e.target.value)}
              placeholder={
                safeData.audience === 'friends-of-friends'
                  ? (isId ? 'Teman dari Teman' : 'Friends of Friends')
                  : safeData.audience === 'everyone'
                    ? (isId ? 'Semua Orang' : 'Everyone')
                    : (isId ? 'Teman Saya' : 'My Friends')
              }
              className={FORM_INPUT_CLS}
            />
          </div>
        </>
      )}
    </FormSectionCard>

    {/* 6. FLASH & ADD FRIEND */}
    <FormSectionCard
      title={isId ? 'Flash & Tambah Teman' : 'Flash & Add Friend'}
      icon={<Send className="w-3.5 h-3.5" />}
      rightSlot={
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={safeData.showActionBar ?? true}
            onChange={(e) => updateField('showActionBar', e.target.checked)}
            className="rounded text-purple-600 focus:ring-0 accent-purple-600"
          />
          <span>{isId ? 'Bilah Aksi' : 'Action Bar'}</span>
        </label>
      }
    >
      <div className={FORM_SUBBOX_CLS}>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Flash</span>
          <label className="flex items-center gap-1.5 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={safeData.showFlash ?? true}
              onChange={(e) => updateField('showFlash', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span>{isId ? 'Tampilkan' : 'Show'}</span>
          </label>
        </div>

        {(safeData.showFlash ?? true) && (
          <>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => updateField('flashEnabled', false)}
                className={`py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                  !safeData.flashEnabled
                    ? 'bg-purple-600 border-purple-500 text-white'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                Off
              </button>
              <button
                type="button"
                onClick={() => updateField('flashEnabled', true)}
                className={`py-1.5 rounded-lg border text-xs font-bold cursor-pointer ${
                  safeData.flashEnabled
                    ? 'bg-purple-600 border-purple-500 text-white'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                On
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                value={safeData.flashLabelOff || ''}
                onChange={(e) => updateField('flashLabelOff', e.target.value)}
                placeholder="Off"
                className={FORM_INPUT_CLS}
              />
              <input
                type="text"
                value={safeData.flashLabelOn || ''}
                onChange={(e) => updateField('flashLabelOn', e.target.value)}
                placeholder="On"
                className={FORM_INPUT_CLS}
              />
            </div>
          </>
        )}
      </div>

      <div className={FORM_SUBBOX_CLS}>
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold flex items-center gap-1.5">
            <UserPlus className="w-3.5 h-3.5 text-purple-500" />
            <span>{isId ? 'Tambah Teman' : 'Add Friend'}</span>
          </span>
          <div className="flex items-center gap-3 text-xs">
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={safeData.addFriendEnabled ?? true}
                onChange={(e) => updateField('addFriendEnabled', e.target.checked)}
                className="rounded text-purple-600 focus:ring-0 accent-purple-600"
              />
              <span>{isId ? 'Aktif' : 'Enabled'}</span>
            </label>
            <label className="flex items-center gap-1 cursor-pointer">
              <input
                type="checkbox"
                checked={safeData.showAddFriend ?? true}
                onChange={(e) => updateField('showAddFriend', e.target.checked)}
                className="rounded text-purple-600 focus:ring-0 accent-purple-600"
              />
              <span>{isId ? 'Tampilkan' : 'Show'}</span>
            </label>
          </div>
        </div>

        {(safeData.showAddFriend ?? true) && (
          <>
            <input
              type="text"
              value={safeData.addFriendLabel || ''}
              onChange={(e) => updateField('addFriendLabel', e.target.value)}
              placeholder={isId ? 'Label opsional (kosong = ikon saja)' : 'Optional label (empty = icon only)'}
              className={FORM_INPUT_CLS}
            />
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={friendInput}
                onChange={(e) => setFriendInput(e.target.value)}
                placeholder={isId ? 'Tambah @teman...' : 'Add @friend...'}
                className={`${FORM_INPUT_CLS} flex-1`}
              />
              <button
                type="button"
                onClick={() => {
                  const clean = friendInput.trim();
                  if (!clean) return;
                  updateField('addedFriends', [...addedFriends, clean]);
                  setFriendInput('');
                }}
                className="px-2.5 py-1.5 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{isId ? 'Tambah' : 'Add'}</span>
              </button>
            </div>
            {addedFriends.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {addedFriends.map((f, idx) => (
                  <span
                    key={`${f}-${idx}`}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 text-[11px] font-semibold"
                  >
                    <span>{f}</span>
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          'addedFriends',
                          addedFriends.filter((_, i) => i !== idx)
                        )
                      }
                      className="hover:text-rose-500 cursor-pointer"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </FormSectionCard>

    {/* 7. LAYOUT & SEND BUTTON */}
    <FormSectionCard title={isId ? 'Layout & Tombol SEND' : 'Layout & SEND Button'} icon={<Layout className="w-3.5 h-3.5" />}>
      <div>
        <label className={FORM_LABEL_CLS}>{isId ? 'Mode Tema (Light / Dark)' : 'Theme Mode (Light / Dark)'}</label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => updateField('theme', 'light')}
            className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              (safeData.theme || 'light') === 'light'
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Sun className="w-3.5 h-3.5" />
            <span>{isId ? 'Terang' : 'Light'}</span>
          </button>
          <button
            type="button"
            onClick={() => updateField('theme', 'dark')}
            className={`py-2 px-3 rounded-lg border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors whitespace-nowrap ${
              safeData.theme === 'dark'
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>{isId ? 'Gelap' : 'Dark'}</span>
          </button>
        </div>
      </div>

      <div>
        <label className={FORM_LABEL_CLS}>{isId ? 'Rasio Foto Utama' : 'Main Photo Aspect Ratio'}</label>
        <div className="grid grid-cols-4 gap-1.5">
          {(['3:4', '4:5', '1:1', '9:16'] as const).map((ratio) => (
            <button
              key={ratio}
              type="button"
              onClick={() => updateField('aspectRatio', ratio)}
              className={`py-1.5 rounded-lg border text-xs font-bold cursor-pointer tabular-nums ${
                (safeData.aspectRatio || '3:4') === ratio
                  ? 'bg-purple-600 border-purple-500 text-white'
                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
              }`}
            >
              {ratio}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-slate-500 dark:text-slate-400">{isId ? 'Radius Sudut Foto' : 'Photo Corner Radius'}</span>
            <span className="font-mono font-bold tabular-nums">{safeData.photoRadius ?? 24}px</span>
          </div>
          <input
            type="range"
            min={8}
            max={36}
            value={safeData.photoRadius ?? 24}
            onChange={(e) => updateField('photoRadius', parseInt(e.target.value, 10))}
            className="w-full accent-purple-600 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-[11px] mb-1">
            <span className="text-slate-500 dark:text-slate-400 flex items-center gap-1">
              <Smartphone className="w-3 h-3" />
              <span>{isId ? 'Lebar Preview (px)' : 'Preview Width (px)'}</span>
            </span>
            <span className="font-mono font-bold tabular-nums">{safeData.cardWidth || 390}px</span>
          </div>
          <input
            type="range"
            min={320}
            max={430}
            value={safeData.cardWidth || 390}
            onChange={(e) => updateField('cardWidth', parseInt(e.target.value, 10))}
            className="w-full accent-purple-600 cursor-pointer"
          />
        </div>
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-bold flex items-center gap-1.5">
            <Send className="w-3.5 h-3.5 text-purple-500" />
            <span>{isId ? 'Tombol SEND' : 'SEND Button'}</span>
          </span>
          <label className="flex items-center gap-1.5 text-xs cursor-pointer">
            <input
              type="checkbox"
              checked={safeData.showSendButton ?? true}
              onChange={(e) => updateField('showSendButton', e.target.checked)}
              className="rounded text-purple-600 focus:ring-0 accent-purple-600"
            />
            <span>{isId ? 'Tampilkan' : 'Show'}</span>
          </label>
        </div>

        {(safeData.showSendButton ?? true) && (
          <input
            type="text"
            value={safeData.sendButtonText || ''}
            onChange={(e) => updateField('sendButtonText', e.target.value)}
            placeholder="SEND"
            className={`${FORM_INPUT_CLS} font-bold uppercase`}
          />
        )}

        {safeData.submittedPost && (
          <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 flex items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2 min-w-0">
              <Check className="w-4 h-4 text-emerald-500 shrink-0" />
              <span className="truncate">
                {isId ? 'Postingan tersimpan' : 'Saved post'} · {safeData.submittedPost.createdAt} ({safeData.submittedPost.audienceLabel})
              </span>
            </div>
            <button
              type="button"
              onClick={() => updateField('submittedPost', null)}
              className="text-[11px] text-rose-500 hover:underline shrink-0 cursor-pointer"
            >
              {isId ? 'Hapus Log' : 'Clear'}
            </button>
          </div>
        )}
      </div>
    </FormSectionCard>
  </div>
);
