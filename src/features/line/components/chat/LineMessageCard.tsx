import React from 'react';
import { LineChatData, LineChatMessage, LineMessageType } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import { formatLineTimestamp } from './LineThemeHelpers';
import { AutoTimeMode } from '../../../../utils/chatTimeUtils';
import { CustomLineSticker } from '../../../../utils/stickerUtils';
import { toHexForPicker } from '../../../../utils/colorUtils';
import {
  FormListItemCard,
  FORM_INPUT_CLS,
  FORM_TEXTAREA_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TOGGLE_CHIP_CLS,
} from '../../../../components/FormSectionUI';
import { Check, Smile, Ban, X } from 'lucide-react';

interface GroupMemberChip {
  name: string;
  color: string;
  avatar?: string;
}

interface LineMessageCardProps {
  msg: LineChatMessage;
  index: number;
  total: number;
  data: LineChatData;
  isId: boolean;
  isCollapsed: boolean;
  isSenderPanelOpenByUser: boolean | undefined;
  groupMemberChips: GroupMemberChip[];
  customStickers: CustomLineSticker[];
  onToggleCollapse: () => void;
  onSetSenderPanelOpen: (open: boolean) => void;
  onUpdateMessage: (index: number, updatedField: Partial<LineChatMessage>) => void;
  onRemoveMessage: (index: number) => void;
  onMoveMessage: (index: number, direction: 'up' | 'down') => void;
  onUpdateTimeWithCascade: (index: number, newTime: string) => void;
  onApplyTimeToDownstream: (index: number, modeOverride?: AutoTimeMode) => void;
}

export const LineMessageCard: React.FC<LineMessageCardProps> = ({
  msg,
  index,
  total,
  data,
  isId,
  isCollapsed,
  isSenderPanelOpenByUser,
  groupMemberChips,
  customStickers,
  onToggleCollapse,
  onSetSenderPanelOpen,
  onUpdateMessage,
  onRemoveMessage,
  onMoveMessage,
  onUpdateTimeWithCascade,
  onApplyTimeToDownstream,
}) => {
  const isOutgoing = msg.sender === 'outgoing';
  const isSystem = msg.sender === 'system' || msg.type === 'date_divider' || msg.type === 'system';
  const msgType = msg.type || (msg.stickerUrl ? 'sticker' : msg.imageUrl ? 'image' : 'text');

  const summary = [
    isSystem
      ? (isId ? 'TANGGAL' : 'DATE')
      : isOutgoing
      ? (isId ? 'SAYA' : 'ME')
      : (data.isGroupChat && msg.senderName ? msg.senderName : (isId ? 'KAMU' : 'YOU')),
    msg.text || (msg.stickerUrl ? '[Stiker]' : msg.imageUrl ? '[Gambar]' : msgType),
    formatLineTimestamp(msg.time),
  ]
    .filter(Boolean)
    .join(' · ');

  const isGroupSenderAutoActive = (data.groupSenderNameMode || 'auto') !== 'off';
  const hasSenderName = Boolean(msg.senderName && msg.senderName.trim() !== '');
  const isSenderPanelOpen =
    msg.senderNameMode === 'off'
      ? false
      : Boolean(isSenderPanelOpenByUser || hasSenderName || msg.senderAvatar || isGroupSenderAutoActive);

  return (
    <FormListItemCard
      index={index}
      total={total}
      isHighlighted={isOutgoing}
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      collapsedSummary={summary}
      headerLeft={
        <div className="flex items-center gap-1.5 flex-wrap">
          {!isSystem && (
            <div className="inline-flex items-center rounded-lg bg-slate-100 dark:bg-slate-800 p-0.5 border border-slate-200 dark:border-slate-700 shrink-0">
              <button
                type="button"
                onClick={() => onUpdateMessage(index, { sender: 'incoming' })}
                className={`text-[10.5px] px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  !isOutgoing
                    ? 'bg-purple-600 text-white font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium'
                }`}
              >
                {isId ? 'KAMU' : 'YOU'}
              </button>
              <button
                type="button"
                onClick={() => onUpdateMessage(index, { sender: 'outgoing' })}
                className={`text-[10.5px] px-2 py-0.5 rounded-md transition-colors cursor-pointer ${
                  isOutgoing
                    ? 'bg-purple-600 text-white font-bold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-medium'
                }`}
              >
                {isId ? 'SAYA' : 'ME'}
              </button>
            </div>
          )}

          <select
            value={msgType}
            onChange={(e) => {
              const nextType = e.target.value as LineMessageType;
              onUpdateMessage(index, {
                type: nextType,
                ...(nextType === 'date_divider' || nextType === 'system'
                  ? { sender: 'system' }
                  : msg.sender === 'system'
                  ? { sender: 'incoming' }
                  : {}),
              });
            }}
            className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-0.5 text-[11px] font-medium text-slate-800 dark:text-slate-200 focus:outline-none shrink-0 cursor-pointer"
          >
            <option value="text">{isId ? 'Pesan Teks' : 'Text Message'}</option>
            <option value="image">{isId ? 'Lampiran Gambar' : 'Image Attachment'}</option>
            <option value="sticker">{isId ? 'Elemen Stiker (1:1)' : 'Sticker Element (1:1)'}</option>
            <option value="voice_note">{isId ? 'Pesan Suara' : 'Voice Note'}</option>
            <option value="view_once">{isId ? 'Lihat Sekali' : 'View Once'}</option>
            <option value="document">{isId ? 'Dokumen / File' : 'Document / File'}</option>
            <option value="location">{isId ? 'Lokasi' : 'Location'}</option>
            <option value="voice_call">{isId ? 'Panggilan Suara' : 'Voice Call'}</option>
            <option value="video_call">{isId ? 'Panggilan Video' : 'Video Call'}</option>
            <option value="missed_voice_call">{isId ? 'Panggilan Tak Terjawab' : 'Missed Call'}</option>
            <option value="missed_video_call">{isId ? 'Video Call Tak Terjawab' : 'Missed Video Call'}</option>
            <option value="date_divider">{isId ? 'Pembatas Tanggal' : 'Date Divider'}</option>
          </select>
        </div>
      }
      extraActions={
        !isSystem ? (
          <button
            type="button"
            onClick={() => {
              const isNowRecalled = !(msg.isRecalled || msg.type === 'recalled');
              onUpdateMessage(index, {
                isRecalled: isNowRecalled,
                type: isNowRecalled ? 'recalled' : (msg.imageUrl ? 'image' : 'text'),
              });
            }}
            className={`p-1 cursor-pointer rounded transition-colors ${
              msg.isRecalled || msg.type === 'recalled'
                ? 'text-rose-600 bg-rose-100 dark:bg-rose-950/60'
                : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
            }`}
            title={
              msg.isRecalled || msg.type === 'recalled'
                ? (isId ? 'Batalkan Tarik Pesan' : 'Restore Message')
                : (isId ? 'Tarik Pesan (Unsend / Recall)' : 'Unsend / Recall Message')
            }
          >
            <Ban className="w-3.5 h-3.5" />
          </button>
        ) : undefined
      }
      onMoveUp={() => onMoveMessage(index, 'up')}
      onMoveDown={() => onMoveMessage(index, 'down')}
      onDelete={() => onRemoveMessage(index)}
      moveUpTitle={isId ? 'Pindah ke Atas' : 'Move Up'}
      moveDownTitle={isId ? 'Pindah ke Bawah' : 'Move Down'}
      deleteTitle={isId ? 'Hapus Pesan' : 'Delete Message'}
    >
      {!isOutgoing && !isSystem && data.isGroupChat && (
        <div className="space-y-2 pb-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center space-x-1.5 cursor-pointer select-none px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={isSenderPanelOpen}
                onChange={(e) => {
                  const checked = e.target.checked;
                  onSetSenderPanelOpen(checked);
                  onUpdateMessage(index, {
                    senderNameMode: checked ? 'inherit' : 'off',
                  });
                }}
                className="rounded text-purple-600 focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-purple-600"
              />
              <span className="font-semibold text-[11px]">{isId ? 'Nama Pengirim & PP' : 'Sender Name & PP'}</span>
            </label>
            {msg.senderName && (
              <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 truncate max-w-[160px]">
                {msg.senderName}
              </span>
            )}
          </div>

          {isSenderPanelOpen && (
            <div className={`${FORM_SUBBOX_CLS} space-y-2.5`}>
              <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2 items-end">
                <div>
                  <label className="block text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {isId ? 'Nama Pengirim' : 'Sender Name'}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={msg.senderName || ''}
                      onChange={(e) => {
                        const nextName = e.target.value;
                        const matchedChip = groupMemberChips.find(
                          (c) => c.name.toLowerCase() === nextName.trim().toLowerCase()
                        );
                        onUpdateMessage(index, {
                          senderName: nextName,
                          ...(matchedChip?.avatar && !msg.senderAvatar ? { senderAvatar: matchedChip.avatar } : {}),
                          ...(matchedChip?.color && !msg.senderColor ? { senderColor: matchedChip.color } : {}),
                        });
                      }}
                      placeholder={isId ? 'Nama anggota...' : 'Member name...'}
                      className={`${FORM_INPUT_CLS} pr-7`}
                    />
                    {msg.senderName && (
                      <button
                        type="button"
                        onClick={() => onUpdateMessage(index, { senderName: '' })}
                        className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                        title={isId ? 'Hapus nama' : 'Clear name'}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-[10.5px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                    {isId ? 'Warna Nama' : 'Name Color'}
                  </label>
                  <div className="flex items-center space-x-1.5">
                    <input
                      type="color"
                      value={toHexForPicker(msg.senderColor, '#06C755')}
                      onChange={(e) => onUpdateMessage(index, { senderColor: e.target.value })}
                      className="w-7 h-7 rounded cursor-pointer border border-slate-300 dark:border-slate-600 p-0 shrink-0"
                    />
                    {msg.senderColor && (
                      <button
                        type="button"
                        onClick={() => onUpdateMessage(index, { senderColor: '' })}
                        className="text-[10px] text-slate-500 hover:text-rose-500 font-medium cursor-pointer"
                        title={isId ? 'Gunakan warna default' : 'Use default color'}
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <ImageUploader
                label={isId ? 'Foto Profil Pengirim (PP)' : 'Sender Profile Photo (PP)'}
                value={msg.senderAvatar || ''}
                onChange={(url) => onUpdateMessage(index, { senderAvatar: url })}
                onClear={() => onUpdateMessage(index, { senderAvatar: '' })}
                cropShape="round"
                aspectHint="1:1"
              />

              {groupMemberChips.length > 0 && (
                <div className="flex flex-wrap items-center gap-1 pt-0.5">
                  <span className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mr-0.5">
                    {isId ? 'Anggota:' : 'Members:'}
                  </span>
                  {groupMemberChips.map((chip) => {
                    const isCurrentChip =
                      (msg.senderName || '').trim().toLowerCase() === chip.name.toLowerCase();
                    return (
                      <button
                        key={chip.name}
                        type="button"
                        onClick={() =>
                          onUpdateMessage(index, {
                            senderName: chip.name,
                            ...(chip.avatar ? { senderAvatar: chip.avatar } : {}),
                            ...(chip.color ? { senderColor: chip.color } : {}),
                            senderNameMode: 'inherit',
                          })
                        }
                        className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                          isCurrentChip
                            ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-400'
                        }`}
                      >
                        {chip.avatar ? (
                          <img src={chip.avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover shrink-0" />
                        ) : (
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: isCurrentChip ? '#ffffff' : chip.color }}
                          />
                        )}
                        <span>{chip.name}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {msgType === 'text' && (
        <textarea
          rows={2}
          value={msg.text || ''}
          onChange={(e) => onUpdateMessage(index, { text: e.target.value })}
          placeholder={isId ? 'Kirim pesan' : 'Send a message'}
          className={FORM_TEXTAREA_CLS}
        />
      )}

      {msgType === 'image' && (
        <div className="space-y-2">
          <ImageUploader
            label={isId ? 'URL Gambar Pesan' : 'Message Image URL'}
            value={msg.imageUrl || (msg.text?.startsWith('http') ? msg.text : '') || ''}
            onChange={(url) => {
              const existingCaption = msg.text && !msg.text.startsWith('http') && !msg.text.startsWith('data:') ? msg.text : '';
              onUpdateMessage(index, { imageUrl: url, text: existingCaption });
            }}
            onClear={() => onUpdateMessage(index, { imageUrl: '', text: '' })}
          />
          <div>
            <label className={FORM_LABEL_CLS}>
              {isId ? 'Teks Keterangan Opsional' : 'Optional Caption Text'}
            </label>
            <input
              type="text"
              value={msg.text && !msg.text.startsWith('http') && !msg.text.startsWith('data:') ? msg.text : ''}
              onChange={(e) => onUpdateMessage(index, { text: e.target.value })}
              placeholder={isId ? 'Tambahkan keterangan di bawah gambar' : 'Add caption below image'}
              className={FORM_INPUT_CLS}
            />
          </div>
          <div className="pt-1.5 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between mb-1">
              <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                {isId ? 'Ukuran Foto' : 'Photo Size'}
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-[10.5px] font-bold text-purple-600 tabular-nums">
                  {msg.imageSize ?? data.imageSize ?? 240}px
                </span>
                {msg.imageSize !== undefined && (
                  <button
                    type="button"
                    onClick={() => onUpdateMessage(index, { imageSize: undefined })}
                    className="text-[10px] font-semibold text-slate-400 hover:text-purple-600 cursor-pointer"
                  >
                    Reset
                  </button>
                )}
              </div>
            </div>
            <input
              type="range"
              min={100}
              max={300}
              step={5}
              value={msg.imageSize ?? data.imageSize ?? 240}
              onChange={(e) => onUpdateMessage(index, { imageSize: Number(e.target.value) })}
              className="w-full accent-purple-600 cursor-pointer"
            />
          </div>
        </div>
      )}

      {msgType === 'sticker' && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between">
            <label className="text-xs text-slate-800 dark:text-slate-200 font-bold flex items-center gap-1.5">
              <Smile className="w-4 h-4 text-purple-600" />
              <span>{isId ? 'Koleksi Stiker' : 'Sticker Collection'}</span>
            </label>
            <span className="text-[10px] text-slate-500 font-medium">{isId ? '1:1 Transparan' : '1:1 Transparent'}</span>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 max-h-48 overflow-y-auto p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg">
            {customStickers.map((stk) => {
              const isSelected = Boolean(msg.stickerUrl && msg.stickerUrl.trim() === stk.url.trim());
              return (
                <button
                  key={stk.id}
                  type="button"
                  onClick={() => onUpdateMessage(index, { stickerUrl: stk.url })}
                  className={`relative aspect-square rounded-lg p-1.5 border transition-colors cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? 'border-purple-600 bg-purple-50 dark:bg-purple-950/50 ring-2 ring-purple-500'
                      : 'border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700'
                  }`}
                  title={stk.name}
                >
                  <img
                    src={stk.url}
                    alt={stk.name}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      (e.target as HTMLElement).style.opacity = '0.3';
                    }}
                  />
                  {isSelected && (
                    <div className="absolute top-1 right-1 bg-purple-600 text-white rounded-full p-0.5">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {msgType === 'voice_note' && (
        <div>
          <label className={FORM_LABEL_CLS}>{isId ? 'Durasi Pesan Suara' : 'Voice Note Duration'}</label>
          <input
            type="text"
            value={msg.voiceDuration || ''}
            onChange={(e) => onUpdateMessage(index, { voiceDuration: e.target.value })}
            placeholder="0:12"
            className={FORM_INPUT_CLS}
          />
        </div>
      )}

      {msgType === 'document' && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
          <div className="sm:col-span-2">
            <label className={FORM_LABEL_CLS}>{isId ? 'Nama File' : 'File Name'}</label>
            <input
              type="text"
              value={msg.fileName || ''}
              onChange={(e) => onUpdateMessage(index, { fileName: e.target.value })}
              placeholder="Document.pdf"
              className={FORM_INPUT_CLS}
            />
          </div>
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Ukuran' : 'Size'}</label>
            <input
              type="text"
              value={msg.fileSize || ''}
              onChange={(e) => onUpdateMessage(index, { fileSize: e.target.value })}
              placeholder="1.2 MB"
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>
      )}

      {msgType === 'location' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Nama Lokasi' : 'Location Name'}</label>
            <input
              type="text"
              value={msg.locationName || ''}
              onChange={(e) => onUpdateMessage(index, { locationName: e.target.value })}
              placeholder={isId ? 'Nama tempat...' : 'Place name...'}
              className={FORM_INPUT_CLS}
            />
          </div>
          <div>
            <label className={FORM_LABEL_CLS}>{isId ? 'Alamat' : 'Address'}</label>
            <input
              type="text"
              value={msg.locationAddress || ''}
              onChange={(e) => onUpdateMessage(index, { locationAddress: e.target.value })}
              placeholder={isId ? 'Alamat...' : 'Address...'}
              className={FORM_INPUT_CLS}
            />
          </div>
        </div>
      )}

      {msgType !== 'text' && msgType !== 'image' && msgType !== 'sticker' && msgType !== 'voice_note' && msgType !== 'document' && msgType !== 'location' && (
        <div>
          <label className={FORM_LABEL_CLS}>{isId ? 'Label / Teks Pesan' : 'Message Text'}</label>
          <input
            type="text"
            value={msg.text || ''}
            onChange={(e) => onUpdateMessage(index, { text: e.target.value })}
            placeholder={isSystem ? (isId ? 'Hari ini' : 'Today') : (isId ? 'Teks / label pesan...' : 'Message label / text...')}
            className={FORM_INPUT_CLS}
          />
        </div>
      )}

      {!isSystem && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 items-end">
          <div>
            <label className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold block mb-1">
              {isId ? 'Waktu Kirim' : 'Timestamp'}
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={formatLineTimestamp(msg.time) || ''}
                onChange={(e) => onUpdateTimeWithCascade(index, e.target.value)}
                placeholder="12.00"
                className="w-20 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg px-2 py-1 text-xs font-mono font-bold text-center text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={() => onApplyTimeToDownstream(index, 'step_1')}
                className="px-2 py-1 text-[10px] font-bold bg-purple-600 hover:bg-purple-700 text-white rounded cursor-pointer"
                title={isId ? 'Auto urutkan +1 menit ke bawah' : 'Auto sequence +1m downstream'}
              >
                +1m↓
              </button>
              <button
                type="button"
                onClick={() => onApplyTimeToDownstream(index, 'same')}
                className="px-2 py-1 text-[10px] font-bold bg-purple-50 dark:bg-purple-950/50 hover:bg-purple-100 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800 rounded cursor-pointer"
                title={isId ? 'Samakan jam ini ke bawah' : 'Same time downstream'}
              >
                {isId ? 'Sama↓' : 'Same↓'}
              </button>
            </div>
          </div>

          {isOutgoing && (
            <label className={FORM_TOGGLE_CHIP_CLS}>
              <input
                type="checkbox"
                checked={msg.isRead !== false}
                onChange={(e) => onUpdateMessage(index, { isRead: e.target.checked })}
                className="rounded text-purple-600 w-3.5 h-3.5 accent-purple-600"
              />
              <span className="text-[11px]">
                {isId ? `Tampilkan "${msg.readText || data.readTextLabel || 'read'}"` : `Show "${msg.readText || data.readTextLabel || 'read'}"`}
              </span>
            </label>
          )}
        </div>
      )}
    </FormListItemCard>
  );
};
