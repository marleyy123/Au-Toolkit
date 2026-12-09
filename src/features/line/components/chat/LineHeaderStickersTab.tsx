import React from 'react';
import { LineChatData, LineChatMessage } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import { PinAuthModal } from '../../../auth/components/access/PinAuthModal';
import { CustomLineSticker } from '../../../../utils/stickerUtils';
import { getLineCurrentTime } from './LineThemeHelpers';
import {
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_SELECT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../../components/FormSectionUI';
import { Plus, Trash2, Smile, Link as LinkIcon, Upload, Unlock, User, Users, RefreshCw } from 'lucide-react';

interface LineHeaderStickersTabProps {
  data: LineChatData;
  messages: LineChatMessage[];
  isId: boolean;
  updateField: <K extends keyof LineChatData>(key: K, value: LineChatData[K]) => void;
  updateFields: (fields: Partial<LineChatData>) => void;
  openSenderNameIds: Record<string, boolean>;
  setOpenSenderNameIds: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
  customStickers: CustomLineSticker[];
  isStickerAdminUnlocked: boolean;
  setIsStickerAdminUnlocked: (val: boolean) => void;
  showStickerManager: boolean;
  setShowStickerManager: React.Dispatch<React.SetStateAction<boolean>>;
  showPinModal: boolean;
  setShowPinModal: (val: boolean) => void;
  directStickerName: string;
  setDirectStickerName: (val: string) => void;
  directStickerUrl: string;
  setDirectStickerUrl: (val: string) => void;
  showBatchModal: boolean;
  setShowBatchModal: (val: boolean) => void;
  batchStickerText: string;
  setBatchStickerText: (val: string) => void;
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  isSyncingGDrive?: boolean;
  gdriveSyncStatus?: string | null;
  onSyncGoogleDrive?: () => void;
  onStickerIconClick: () => void;
  onAddDirectSticker: () => void;
  onImportBatchUrls: () => void;
  onResetDefaultStickers: () => void;
  onUploadLocalStickers: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onDeleteSticker: (id: string, e?: React.MouseEvent) => void;
}

export const LineHeaderStickersTab: React.FC<LineHeaderStickersTabProps> = ({
  data,
  messages,
  isId,
  updateField,
  updateFields,
  openSenderNameIds,
  setOpenSenderNameIds,
  customStickers,
  isStickerAdminUnlocked,
  setIsStickerAdminUnlocked,
  showStickerManager,
  setShowStickerManager,
  showPinModal,
  setShowPinModal,
  directStickerName,
  setDirectStickerName,
  directStickerUrl,
  setDirectStickerUrl,
  showBatchModal,
  setShowBatchModal,
  batchStickerText,
  setBatchStickerText,
  fileInputRef,
  isSyncingGDrive,
  gdriveSyncStatus,
  onSyncGoogleDrive,
  onStickerIconClick,
  onAddDirectSticker,
  onImportBatchUrls,
  onResetDefaultStickers,
  onUploadLocalStickers,
  onDeleteSticker,
}) => {
  return (
    <div className="space-y-4">
      <FormSectionCard
        title={isId ? 'Header LINE & Detail Kontak' : 'LINE Header & Contact Details'}
        icon={<User className="w-3.5 h-3.5" />}
        rightSlot={
          data.isGroupChat ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 text-[10px] font-bold">
              <Users className="w-3 h-3" />
              <span>{isId ? 'Mode Grup' : 'Group Mode'}</span>
            </span>
          ) : undefined
        }
      >
        <div
          className={`rounded-xl border p-3 space-y-2.5 transition-colors ${
            data.isGroupChat
              ? 'bg-purple-50/60 dark:bg-purple-950/25 border-purple-200 dark:border-purple-800/70'
              : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700/80'
          }`}
        >
          <label className="flex items-start space-x-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={Boolean(data.isGroupChat)}
              onChange={(e) => {
                const checked = e.target.checked;
                if (checked) {
                  const nextOpen: Record<string, boolean> = { ...openSenderNameIds };
                  messages.forEach((m, mIdx) => {
                    if (m.sender !== 'outgoing') {
                      nextOpen[m.id || String(mIdx)] = true;
                    }
                  });
                  setOpenSenderNameIds(nextOpen);
                  updateFields({
                    isGroupChat: true,
                    groupSenderNameMode:
                      data.groupSenderNameMode && data.groupSenderNameMode !== 'off'
                        ? data.groupSenderNameMode
                        : 'auto',
                  });
                } else {
                  updateField('isGroupChat', false);
                }
              }}
              className="mt-0.5 rounded text-purple-600 focus:ring-0 w-4 h-4 cursor-pointer accent-purple-600 shrink-0"
            />
            <div className="flex-1">
              <span className="text-xs font-bold text-slate-800 dark:text-slate-100 block">
                {isId ? 'Mode Chat Grup' : 'Group Chat Mode'}
              </span>
              <span className="text-[10.5px] text-slate-500 dark:text-slate-400 block">
                {isId
                  ? 'Aktifkan grup LINE dengan banyak pengirim, PP per anggota, nama berwarna, dan foto grup'
                  : 'Enable LINE group chat with multiple senders, per-member avatars, colored names, and group photo'}
              </span>
            </div>
          </label>

          {Boolean(data.isGroupChat) && (
            <div className="pt-2 border-t border-purple-200/70 dark:border-purple-800/60 grid grid-cols-1 sm:grid-cols-2 gap-2.5 items-center">
              <div>
                <label className="text-[11px] font-bold text-slate-700 dark:text-slate-200 block mb-0.5">
                  {isId ? 'Tampilan Nama Pengirim' : 'Sender Name Display'}
                </label>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-snug">
                  {(data.groupSenderNameMode || 'auto') === 'auto'
                    ? (isId ? 'Otomatis: sembunyikan nama berulang dari pengirim yang sama' : 'Auto: hides repeated names on consecutive bubbles from the same sender')
                    : data.groupSenderNameMode === 'on'
                    ? (isId ? 'Aktif: tampilkan nama pengirim di setiap pesan masuk' : 'On: shows sender name on every incoming message')
                    : (isId ? 'Nonaktif: sembunyikan nama pengirim di semua pesan masuk' : 'Off: hides sender names on all incoming messages')}
                </p>
              </div>
              <select
                value={data.groupSenderNameMode || 'auto'}
                onChange={(e) => {
                  const nextMode = e.target.value as 'auto' | 'on' | 'off';
                  updateField('groupSenderNameMode', nextMode);
                  if (nextMode !== 'off') {
                    const nextOpen: Record<string, boolean> = { ...openSenderNameIds };
                    messages.forEach((m, mIdx) => {
                      if (m.sender !== 'outgoing') {
                        nextOpen[m.id || String(mIdx)] = true;
                      }
                    });
                    setOpenSenderNameIds(nextOpen);
                  }
                }}
                className={FORM_SELECT_CLS}
              >
                <option value="auto">{isId ? 'Otomatis (Pengelompokan Cerdas)' : 'Auto (Smart Grouping)'}</option>
                <option value="on">{isId ? 'Aktif (Selalu Tampilkan)' : 'On (Always Show)'}</option>
                <option value="off">{isId ? 'Nonaktif (Sembunyikan Semua)' : 'Off (Hide All)'}</option>
              </select>
            </div>
          )}
        </div>

        <div className={data.isGroupChat ? 'grid grid-cols-1 sm:grid-cols-[1fr_110px] gap-2.5' : ''}>
          <div>
            <label className={FORM_LABEL_CLS}>
              {data.isGroupChat
                ? (isId ? 'Nama Grup LINE (Mendukung emoji)' : 'LINE Group Name (Supports emojis)')
                : (isId ? 'Nama Kontak (Mendukung emoji)' : 'Contact Name (Supports emojis)')}
            </label>
            <input
              type="text"
              value={data.contactName || ''}
              onChange={(e) => updateField('contactName', e.target.value)}
              placeholder={data.isGroupChat ? (isId ? 'Nama Grup' : 'Group Name') : (isId ? 'Nama' : 'Name')}
              className={FORM_INPUT_CLS}
            />
          </div>
          {data.isGroupChat && (
            <div>
              <label className={FORM_LABEL_CLS}>{isId ? 'Jumlah (Opsional)' : 'Count (Opt)'}</label>
              <input
                type="text"
                value={data.groupMemberCount || ''}
                onChange={(e) => updateField('groupMemberCount', e.target.value)}
                placeholder="4"
                className={FORM_INPUT_CLS}
              />
            </div>
          )}
        </div>

        {data.isGroupChat && (
          <div className="space-y-2.5">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1">
                <label className={FORM_LABEL_CLS}>
                  {isId ? 'Daftar Anggota Grup (Pisahkan dengan koma)' : 'Group Participants (Comma-separated)'}
                </label>
                <label className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={Boolean(data.showGroupParticipantsSubtitle)}
                    onChange={(e) => updateField('showGroupParticipantsSubtitle', e.target.checked)}
                    className="rounded accent-purple-600 w-3 h-3 cursor-pointer"
                  />
                  <span>{isId ? 'Tampilkan di Header' : 'Show in Header'}</span>
                </label>
              </div>
              <input
                type="text"
                value={data.groupParticipants || ''}
                onChange={(e) => updateField('groupParticipants', e.target.value)}
                placeholder={isId ? 'Anggota 1, Anggota 2, Saya' : 'Member 1, Member 2, Me'}
                className={FORM_INPUT_CLS}
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className={FORM_LABEL_CLS}>
                {isId ? 'Foto Profil Grup Header' : 'Group Header Profile Photo'}
              </label>
              <div className="inline-flex rounded-lg p-0.5 border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800">
                {(
                  [
                    { id: 'single', label: isId ? '1 Foto Profil' : '1 Profile Photo' },
                    { id: 'double', label: isId ? '2 Foto Profil' : '2 Profile Photos' },
                  ] as const
                ).map((opt) => {
                  const activeLayout = data.groupAvatarLayout || 'double';
                  const isActive = activeLayout === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateField('groupAvatarLayout', opt.id)}
                      className={`px-2.5 py-1 text-[10.5px] font-bold rounded-md transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-purple-600 text-white shadow-2xs'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {(data.groupAvatarLayout || 'double') === 'single' ? (
              <div className={FORM_SUBBOX_CLS}>
                <ImageUploader
                  label={isId ? 'PP Grup (1 Foto)' : 'Group Avatar (1 Photo)'}
                  value={data.groupAvatars?.[0] || data.contactAvatar || ''}
                  onChange={(url) => {
                    const second = data.groupAvatars?.[1] || '';
                    updateFields({
                      contactAvatar: url,
                      groupAvatars: [url, second],
                    });
                  }}
                  onClear={() => {
                    const second = data.groupAvatars?.[1] || '';
                    updateFields({
                      contactAvatar: '',
                      groupAvatars: ['', second],
                    });
                  }}
                  cropShape="round"
                  aspectHint="1:1"
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {[0, 1].map((idx) => {
                  const currentAvatars = data.groupAvatars && data.groupAvatars.length > 0
                    ? [data.groupAvatars[0] || '', data.groupAvatars[1] || '']
                    : [data.contactAvatar || '', ''];
                  return (
                    <div key={idx} className={FORM_SUBBOX_CLS}>
                      <ImageUploader
                        label={isId ? `PP Grup #${idx + 1}` : `Group Avatar #${idx + 1}`}
                        value={currentAvatars[idx] || ''}
                        onChange={(url) => {
                          const next = [...currentAvatars];
                          next[idx] = url;
                          updateFields({
                            groupAvatars: next,
                            ...(idx === 0 ? { contactAvatar: url } : {}),
                          });
                        }}
                        onClear={() => {
                          const next = [...currentAvatars];
                          next[idx] = '';
                          updateFields({
                            groupAvatars: next,
                            ...(idx === 0 ? { contactAvatar: '' } : {}),
                          });
                        }}
                        cropShape="round"
                        aspectHint="1:1"
                      />
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {!data.isGroupChat && (
          <ImageUploader
            label={isId ? 'Foto Profil Kontak (Avatar)' : 'Contact Profile Picture (Avatar)'}
            value={data.contactAvatar || ''}
            onChange={(url) => updateField('contactAvatar', url)}
            onClear={() => updateField('contactAvatar', '')}
          />
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100 dark:border-slate-800">
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Label Status Dibaca' : 'Read Status Label'}</label>
            <input
              type="text"
              value={data.readTextLabel === 'read' ? '' : (data.readTextLabel || '')}
              onChange={(e) => updateField('readTextLabel', e.target.value)}
              placeholder="e.g. read"
              className={FORM_INPUT_CLS}
            />
          </div>

          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Teks Draf / Placeholder' : 'Draft / Placeholder Text'}</label>
            <input
              type="text"
              value={data.inputPlaceholder || ''}
              onChange={(e) => updateField('inputPlaceholder', e.target.value)}
              placeholder="Aa"
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>

        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={data.showInputBar !== false}
            onChange={(e) => updateField('showInputBar', e.target.checked)}
            className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5 cursor-pointer"
          />
          <span>{isId ? 'Tampilkan Bilah Input Bawah' : 'Show Bottom Input Bar'}</span>
        </label>
      </FormSectionCard>

      <FormSectionCard
        title={`${isId ? 'Koleksi Stiker LINE' : 'LINE Sticker Collection'} (${customStickers.length})`}
        icon={
          <button
            type="button"
            onClick={onStickerIconClick}
            className="p-0.5 rounded hover:bg-purple-50 dark:hover:bg-purple-950/40 transition-colors cursor-pointer select-none focus:outline-none"
            title={isId ? 'Koleksi Stiker LINE' : 'LINE Sticker Collection'}
          >
            <Smile className="w-4 h-4 text-purple-600" />
          </button>
        }
        rightSlot={
          isStickerAdminUnlocked ? (
            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center space-x-1 px-2 py-0.5 bg-purple-50 dark:bg-purple-950/50 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded-full text-[10px] font-bold">
                <Unlock className="w-3 h-3 text-purple-600 dark:text-purple-400" />
                <span>{isId ? 'Admin Terbuka' : 'Unlocked'}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsStickerAdminUnlocked(false);
                  setShowStickerManager(false);
                }}
                className="text-[10.5px] text-slate-600 dark:text-slate-300 hover:text-slate-900 font-semibold cursor-pointer border border-slate-200 dark:border-slate-700 px-2 py-0.5 rounded-lg bg-slate-50 dark:bg-slate-800"
              >
                {isId ? 'Kunci' : 'Lock'}
              </button>
            </div>
          ) : undefined
        }
      >
        {gdriveSyncStatus && (
          <div className="text-[11px] font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 rounded-lg px-2.5 py-1.5">
            {gdriveSyncStatus}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-2 py-1">
          {customStickers.map((stk) => (
            <div
              key={stk.id}
              className="group relative w-12 h-12 shrink-0 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-1 flex items-center justify-center hover:border-purple-300 transition-colors cursor-pointer"
              title={stk.name}
              onClick={() => {
                const newMessage: LineChatMessage = {
                  id: 'line-msg-' + Date.now(),
                  sender: 'incoming',
                  type: 'sticker',
                  text: '',
                  imageUrl: '',
                  stickerUrl: stk.url,
                  time: getLineCurrentTime(),
                  isRead: true,
                  readText: data.readTextLabel || '',
                };
                updateField('messages', [...messages, newMessage]);
              }}
            >
              <img
                src={stk.url}
                alt={stk.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  (e.target as HTMLElement).style.opacity = '0.3';
                }}
              />
              {isStickerAdminUnlocked && (
                <button
                  type="button"
                  onClick={(e) => onDeleteSticker(stk.id, e)}
                  className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-rose-500 hover:bg-rose-600 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                  title={isId ? 'Hapus stiker dari koleksi' : 'Delete sticker from collection'}
                >
                  <Trash2 className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
          ))}

          {isStickerAdminUnlocked && (
            <button
              type="button"
              onClick={() => setShowStickerManager((prev) => !prev)}
              className="w-12 h-12 shrink-0 rounded-lg border border-dashed border-purple-300 dark:border-purple-700 hover:border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-950/40 text-slate-400 hover:text-purple-600 flex flex-col items-center justify-center text-[10px] font-bold transition-colors cursor-pointer"
              title={isId ? 'Tambah Stiker Baru' : 'Add New Sticker'}
            >
              <Plus className="w-4 h-4" />
              <span>{isId ? 'Tambah' : 'Add'}</span>
            </button>
          )}
        </div>

        {isStickerAdminUnlocked && showStickerManager && (
          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-3">
            <div className={FORM_SUBBOX_CLS}>
              <span className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                <LinkIcon className="w-3.5 h-3.5 text-purple-600" />
                <span>{isId ? 'Tambah Stiker via Tautan Gambar Langsung' : 'Add Sticker via Direct Image URL'}</span>
              </span>
              <p className="text-[11px] text-slate-500 dark:text-slate-400">
                {isId
                  ? 'Mendukung tautan gambar langsung (PNG transparan, WebP, JPG, Google Drive, Discord CDN, Imgur).'
                  : 'Supports direct image links (transparent PNG, WebP, JPG, Google Drive, Discord CDN, Imgur).'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={directStickerName}
                  onChange={(e) => setDirectStickerName(e.target.value)}
                  placeholder={isId ? 'Nama Stiker' : 'Sticker Name'}
                  className={FORM_INPUT_CLS}
                />
                <input
                  type="text"
                  value={directStickerUrl}
                  onChange={(e) => setDirectStickerUrl(e.target.value)}
                  placeholder={isId ? 'https://... (URL Gambar Langsung)' : 'https://... (Direct Image URL)'}
                  className={`sm:col-span-2 ${FORM_INPUT_CLS}`}
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <button
                  type="button"
                  onClick={onAddDirectSticker}
                  disabled={!directStickerUrl.trim()}
                  className="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{isId ? 'Tambahkan ke Koleksi' : 'Add to Collection'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowBatchModal(!showBatchModal)}
                  className="text-xs text-slate-600 dark:text-slate-300 hover:text-slate-900 font-semibold underline cursor-pointer"
                >
                  {showBatchModal
                    ? (isId ? 'Tutup Tautan Massal' : 'Close Batch Links')
                    : (isId ? 'Tempel Banyak URL (Massal)' : 'Paste Multiple URLs (Batch)')}
                </button>
              </div>

              {showBatchModal && (
                <div className="pt-2 space-y-2">
                  <label className={FORM_LABEL_CLS}>
                    {isId
                      ? 'Daftar Tautan Gambar (1 link per baris atau `Nama - URL`):'
                      : 'Image Links List (1 link per line or `Name - URL`):'}
                  </label>
                  <textarea
                    rows={4}
                    value={batchStickerText}
                    onChange={(e) => setBatchStickerText(e.target.value)}
                    placeholder={`https://example.com/sticker1.png\nSticker - https://example.com/sticker2.webp`}
                    className={`${FORM_TEXTAREA_CLS} font-mono`}
                  />
                  <button
                    type="button"
                    onClick={onImportBatchUrls}
                    disabled={!batchStickerText.trim()}
                    className="px-3 py-1 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
                  >
                    {isId ? 'Impor Semua Tautan' : 'Import All Links'}
                  </button>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={onUploadLocalStickers}
                  accept="image/png,image/webp,image/jpeg,image/gif"
                  multiple
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{isId ? 'Unggah Stiker dari Perangkat' : 'Upload Stickers from Device'}</span>
                </button>
                {onSyncGoogleDrive && (
                  <button
                    type="button"
                    disabled={isSyncingGDrive}
                    onClick={onSyncGoogleDrive}
                    className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 disabled:opacity-50 text-slate-800 dark:text-slate-200 text-xs font-semibold rounded-lg border border-slate-200 dark:border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isSyncingGDrive ? 'animate-spin' : ''}`} />
                    <span>{isId ? 'Sinkron Google Drive' : 'Sync Google Drive'}</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={onResetDefaultStickers}
                className="text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 font-medium cursor-pointer"
              >
                {isId ? 'Reset ke Koleksi Bawaan' : 'Reset to Default Collection'}
              </button>
            </div>
          </div>
        )}

        <PinAuthModal
          isOpen={showPinModal}
          onClose={() => setShowPinModal(false)}
          onSuccess={() => {
            setIsStickerAdminUnlocked(true);
            setShowStickerManager(true);
          }}
        />
      </FormSectionCard>
    </div>
  );
};
