import React from 'react';
import { Crop, Image as ImageIcon, Layers, LayoutGrid, Mic, Plus, Rows3, Trash2, User, X } from 'lucide-react';
import { IMessageChatData, IMessagePhotoLayout } from '../../../types';
import { ImageUploader } from '../../../components/FormControls';
import {
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SELECT_CLS,
  FORM_SUBBOX_CLS,
  FORM_TOGGLE_CHIP_CLS,
  FormSectionCard,
} from '../../../components/FormSectionUI';

interface IMessageHeaderTabProps {
  data: IMessageChatData;
  isId: boolean;
  onChange: (updated: IMessageChatData) => void;
  updateField: <K extends keyof IMessageChatData>(key: K, value: IMessageChatData[K]) => void;
  stagedComposerImages: string[];
  multiPhotoInputRef: React.RefObject<HTMLInputElement | null>;
  onBatchComposerUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onAdjustStagedPhoto: (idx: number, imgUrl: string) => void;
  onRemoveStagedPhoto: (removeIdx: number) => void;
  onClearAllStagedPhotos: () => void;
}

export const IMessageHeaderTab: React.FC<IMessageHeaderTabProps> = ({
  data,
  isId,
  onChange,
  updateField,
  stagedComposerImages,
  multiPhotoInputRef,
  onBatchComposerUpload,
  onAdjustStagedPhoto,
  onRemoveStagedPhoto,
  onClearAllStagedPhotos,
}) => {
  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Header Kontak & Navigasi Atas' : 'Contact & Top Navigation'}
        icon={<User className="w-3.5 h-3.5" />}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className={FORM_LABEL_CLS}>
              {data.chatType === 'group' ? (isId ? 'Nama Grup (GC)' : 'Group Name') : (isId ? 'Nama Kontak' : 'Contact Name')}
            </label>
            <input
              type="text"
              value={data.contactName ?? ''}
              onChange={(e) => updateField('contactName', e.target.value)}
              placeholder={data.chatType === 'group' ? (isId ? 'Nama Grup' : 'Group Name') : (isId ? 'Nama' : 'Name')}
              className={`${FORM_INPUT_CLS} font-bold`}
            />
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Angka Tombol Kembali (Unread)' : 'Unread / Back Count'}</label>
            <input
              type="text"
              value={data.backBadgeCount ?? ''}
              onChange={(e) => updateField('backBadgeCount', e.target.value)}
              placeholder="18"
              className={`${FORM_INPUT_CLS} font-bold`}
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={data.showBackBadge !== false}
              onChange={(e) => updateField('showBackBadge', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
            />
            <span>{isId ? 'Tampilkan Angka Badge Kembali' : 'Show Back Unread Badge'}</span>
          </label>

          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={data.showInputBar !== false}
              onChange={(e) => updateField('showInputBar', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
            />
            <span>{isId ? 'Tampilkan Composer Bawah' : 'Show Bottom Composer'}</span>
          </label>
        </div>

        {data.chatType === 'group' ? (
          <div className="space-y-3 pt-1">
            <div>
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Daftar Nama Anggota Grup (Pisahkan dengan koma)' : 'Group Member Names (Comma separated)'}
              </label>
              <input
                type="text"
                value={(data as any).groupMembers || ''}
                onChange={(e) => onChange({ ...data, groupMembers: e.target.value } as IMessageChatData)}
                placeholder={isId ? 'cth. Raka, Nadira, Sena' : 'e.g. Member 1, Member 2, Member 3'}
                className={FORM_INPUT_CLS}
              />
            </div>

            <div className={`${FORM_SUBBOX_CLS} grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center`}>
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-200 block mb-0.5">
                  {isId ? 'Tampilan Nama Pengirim' : 'Sender Name Display'}
                </label>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
                  {(data.groupSenderNameMode || 'auto') === 'auto'
                    ? (isId
                        ? 'Otomatis: menyembunyikan nama berulang pada bubble berurutan dari pengirim yang sama'
                        : 'Auto: hides repeated names on consecutive bubbles from the same sender')
                    : data.groupSenderNameMode === 'on'
                      ? (isId
                          ? 'Aktif: selalu menampilkan nama pengirim di setiap pesan masuk'
                          : 'On: shows sender name on every incoming message')
                      : (isId
                          ? 'Nonaktif: menyembunyikan nama pengirim di semua pesan masuk'
                          : 'Off: hides sender names on all incoming messages')}
                </p>
              </div>
              <select
                value={data.groupSenderNameMode || 'auto'}
                onChange={(e) => updateField('groupSenderNameMode', e.target.value as 'auto' | 'on' | 'off')}
                className={FORM_SELECT_CLS}
              >
                <option value="auto">{isId ? 'Otomatis (Grup Cerdas)' : 'Auto (Smart Grouping)'}</option>
                <option value="on">{isId ? 'Aktif (Selalu Tampil)' : 'On (Always Show)'}</option>
                <option value="off">{isId ? 'Nonaktif (Sembunyikan)' : 'Off (Hide All)'}</option>
              </select>
            </div>

            <div className="flex items-center justify-between">
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Foto Profil Anggota Group' : 'Group Member Profile Photos'}
              </label>
              <button
                type="button"
                onClick={() => {
                  const current =
                    data.groupAvatars && data.groupAvatars.length > 0 ? [...data.groupAvatars] : ['', '', ''];
                  updateField('groupAvatars', [...current, '']);
                }}
                className="py-1 px-2.5 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-[11px] font-bold flex items-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>{isId ? 'Tambah Anggota' : 'Add Member'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {(data.groupAvatars && data.groupAvatars.length > 0 ? data.groupAvatars : ['', '', '']).map(
                (avatarUrl, idx, arr) => (
                  <div key={idx} className={FORM_SUBBOX_CLS}>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">
                        {isId ? `Anggota #${idx + 1}` : `Member #${idx + 1}`}
                      </span>
                      {arr.length > 1 && (
                        <button
                          type="button"
                          onClick={() => {
                            const updated = [...arr];
                            updated.splice(idx, 1);
                            updateField('groupAvatars', updated);
                          }}
                          className="text-rose-500 hover:text-rose-700 p-1 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer"
                          title={isId ? 'Hapus foto ini' : 'Remove photo'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                    <ImageUploader
                      label=""
                      value={avatarUrl || ''}
                      onChange={(url) => {
                        const updated = [...arr];
                        updated[idx] = url;
                        updateField('groupAvatars', updated);
                        if (idx === 0) {
                          updateField('contactAvatar', url);
                          updateField('groupAvatar', url);
                        }
                      }}
                      cropShape="round"
                      aspectHint="1:1"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        ) : (
          <ImageUploader
            label={isId ? 'Foto Profil Kontak' : 'Contact Profile Photo'}
            value={data.contactAvatar || ''}
            onChange={(url) => updateField('contactAvatar', url)}
            cropShape="round"
            aspectHint="1:1 Circle"
          />
        )}
      </FormSectionCard>

      <FormSectionCard
        title={isId ? 'Composer & Multi-Foto Bawah' : 'Bottom Composer & Multi-Photo'}
        icon={<ImageIcon className="w-3.5 h-3.5" />}
        rightSlot={
          stagedComposerImages.length > 0 ? (
            <button
              type="button"
              onClick={onClearAllStagedPhotos}
              className="text-rose-500 hover:text-rose-700 text-[11px] font-bold cursor-pointer shrink-0"
            >
              {isId ? `Hapus Semua (${stagedComposerImages.length})` : `Clear All (${stagedComposerImages.length})`}
            </button>
          ) : undefined
        }
      >
        <input
          ref={multiPhotoInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={onBatchComposerUpload}
          className="hidden"
        />

        <div className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isId
                ? `Foto di Dalam Composer (${stagedComposerImages.length})`
                : `Staged Composer Photos (${stagedComposerImages.length})`}
            </span>
            <button
              type="button"
              onClick={() => multiPhotoInputRef.current?.click()}
              className="px-2.5 py-1.5 rounded-lg bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 border border-purple-200 dark:border-purple-800 text-purple-700 dark:text-purple-300 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isId ? 'Upload Banyak Foto' : 'Upload Photo(s)'}</span>
            </button>
          </div>

          {stagedComposerImages.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 p-2.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl">
              {stagedComposerImages.map((imgUrl, idx) => (
                <div
                  key={idx}
                  onClick={() => onAdjustStagedPhoto(idx, imgUrl)}
                  title={isId ? 'Klik untuk crop & atur rasio foto' : 'Click to crop & adjust photo'}
                  className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 group cursor-pointer"
                >
                  <img
                    src={imgUrl}
                    alt={`Composer photo ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover block"
                  />
                  <span className="absolute bottom-1 left-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-[9.5px] font-bold flex items-center gap-0.5 opacity-90 group-hover:opacity-100">
                    <Crop className="w-2.5 h-2.5" />
                    <span>Crop</span>
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveStagedPhoto(idx);
                    }}
                    title={isId ? 'Hapus foto ini' : 'Remove photo'}
                    className="absolute top-1 right-1 w-5 h-5 rounded-full bg-black/75 hover:bg-rose-600 text-white flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <X className="w-3 h-3" strokeWidth={2.5} />
                  </button>
                </div>
              ))}
              <button
                type="button"
                onClick={() => multiPhotoInputRef.current?.click()}
                className="aspect-square rounded-lg border-2 border-dashed border-purple-300 dark:border-purple-700 bg-purple-50/50 dark:bg-purple-950/30 hover:bg-purple-50 text-purple-600 dark:text-purple-400 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span className="text-[10px] font-bold">{isId ? 'Tambah' : 'Add'}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => multiPhotoInputRef.current?.click()}
              className="w-full py-4 px-3 rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 hover:bg-slate-100/70 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 flex flex-col items-center justify-center gap-1 cursor-pointer transition-colors"
            >
              <ImageIcon className="w-5 h-5 text-purple-500" />
              <span className="text-xs font-bold">
                {isId ? 'Pilih 1 atau banyak foto sekaligus untuk composer' : 'Select one or multiple photos for composer'}
              </span>
            </button>
          )}
        </div>

        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between mb-1">
            <label className="text-xs font-semibold text-slate-700 dark:text-slate-300">
              {isId ? 'Ukuran Foto (Image Size)' : 'Photo Size (Image Size)'}
            </label>
            <span className="text-[11px] font-bold text-purple-600 tabular-nums">
              {data.composerImageSize ?? data.imageSize ?? 235}px
            </span>
          </div>
          <input
            type="range"
            min={80}
            max={310}
            step={5}
            value={data.composerImageSize ?? data.imageSize ?? 235}
            onChange={(e) => {
              const nextSize = Number(e.target.value);
              onChange({
                ...data,
                composerImageSize: nextSize,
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
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Desain Susunan Foto (Jika > 1 Foto)' : 'Multi-Photo Layout Style'}
          </label>
          <div className="grid grid-cols-3 gap-1.5">
            {([
              { id: 'grid', label: isId ? 'Grid (Jadi Satu)' : 'Grid (Unified)', Icon: LayoutGrid },
              { id: 'stacked', label: isId ? 'Satu per Satu' : 'One by One', Icon: Rows3 },
              { id: 'overlapping', label: isId ? 'Timpa-timpa' : 'Overlapping', Icon: Layers },
            ] as const).map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => updateField('composerPhotoLayout', id as IMessagePhotoLayout)}
                className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  (data.composerPhotoLayout || 'grid') === id
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                <Icon className="w-3 h-3 shrink-0" />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>
            {isId ? 'Ikon Kanan Bar Pesan (Mikrofon / Musik / Send)' : 'Composer Right Icon (Mic / Music / Send)'}
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {([
              { id: 'auto', label: 'Auto (🎙 / ↑)' },
              { id: 'mic', label: isId ? 'Mikrofon' : 'Microphone' },
              { id: 'music', label: isId ? 'Musik' : 'Music' },
              { id: 'send', label: 'Send (↑)' },
            ] as const).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => updateField('composerRightIcon', opt.id)}
                className={`py-1.5 px-2 rounded-lg border text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  (data.composerRightIcon || 'auto') === opt.id
                    ? 'bg-purple-600 text-white border-purple-600'
                    : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                }`}
              >
                {opt.id === 'mic' && <Mic className="w-3 h-3 shrink-0" />}
                {opt.id === 'music' && (
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round">
                    <line x1="4" y1="9.5" x2="4" y2="14.5" />
                    <line x1="8" y1="6.5" x2="8" y2="17.5" />
                    <line x1="12" y1="3.5" x2="12" y2="20.5" />
                    <line x1="16" y1="6.5" x2="16" y2="17.5" />
                    <line x1="20" y1="9.5" x2="20" y2="14.5" />
                  </svg>
                )}
                <span>{opt.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className={FORM_LABEL_CLS}>{isId ? 'Teks Input Composer' : 'Composer Input'}</label>
          <input
            type="text"
            value={data.messageText ?? ''}
            onChange={(e) => updateField('messageText', e.target.value)}
            placeholder={data.messagePlaceholder || 'iMessage'}
            className={FORM_INPUT_CLS}
          />
        </div>

        {data.uiStyle === 'classic' && (
          <label className={FORM_TOGGLE_CHIP_CLS}>
            <input
              type="checkbox"
              checked={data.showCameraIcon !== false}
              onChange={(e) => updateField('showCameraIcon', e.target.checked)}
              className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
            />
            <span>{isId ? 'Ikon Kamera Fill' : 'Filled Camera Icon'}</span>
          </label>
        )}

        <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between">
            <label className={FORM_LABEL_CLS}>{isId ? 'Show Seen Status' : 'Show Seen Status'}</label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-slate-700 dark:text-slate-300">
              <input
                type="checkbox"
                checked={data.showSeenStatusPreview !== false}
                onChange={(e) => updateField('showSeenStatusPreview', e.target.checked)}
                className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
              />
              <span>Preview</span>
            </label>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {([
              { id: 'none', label: isId ? 'Tidak Tampil' : 'None' },
              { id: 'read', label: 'Read' },
              { id: 'delivered', label: 'Delivered' },
            ] as const).map((opt) => (
              <label
                key={opt.id}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer transition-colors ${
                  (data.seenStatus || 'none') === opt.id
                    ? 'bg-purple-50 dark:bg-purple-950/40 border-purple-500 text-purple-700 dark:text-purple-300'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                }`}
              >
                <input
                  type="radio"
                  name="imessage-seen-status"
                  value={opt.id}
                  checked={(data.seenStatus || 'none') === opt.id}
                  onChange={() => updateField('seenStatus', opt.id)}
                  className="accent-purple-600 cursor-pointer"
                />
                <span>{opt.label}</span>
              </label>
            ))}
            {(data.seenStatus || 'none') === 'read' && (
              <input
                type="text"
                value={data.seenTime ?? '15.08'}
                onChange={(e) => updateField('seenTime', e.target.value)}
                placeholder="15.08"
                className="w-20 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-mono text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            )}
          </div>
        </div>
      </FormSectionCard>
    </div>
  );
};
