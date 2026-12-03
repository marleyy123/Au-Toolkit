import React from 'react';
import { CornerDownRight, Layers, LayoutGrid, Plus, Rows3, X } from 'lucide-react';
import { IMessageChatData, IMessageItem } from '../../../types';
import { updateIMessageDateTextTime } from '../../../utils/chatTimeUtils';
import { ImageUploader } from '../../../components/FormControls';
import {
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TEXTAREA_CLS,
  FORM_TOGGLE_CHIP_CLS,
  FormListItemCard,
} from '../../../components/FormSectionUI';

interface GroupMemberChip {
  name: string;
  avatar?: string;
}

interface IMessageMessageCardProps {
  msg: IMessageItem;
  idx: number;
  total: number;
  data: IMessageChatData;
  isId: boolean;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isSenderNameOpen: boolean;
  onToggleSenderNameOpen: (checked: boolean) => void;
  groupMemberChips: GroupMemberChip[];
  onUpdateMessage: (idx: number, patch: Partial<IMessageItem>) => void;
  onMoveMessage: (idx: number, direction: 'up' | 'down') => void;
  onRemoveMessage: (idx: number) => void;
}

export const IMessageMessageCard: React.FC<IMessageMessageCardProps> = ({
  msg,
  idx,
  total,
  data,
  isId,
  isCollapsed,
  onToggleCollapse,
  isSenderNameOpen,
  onToggleSenderNameOpen,
  groupMemberChips,
  onUpdateMessage,
  onMoveMessage,
  onRemoveMessage,
}) => {
  const isMe = msg.sender === 'me';
  const hasDateHeader = Boolean(msg.showDateHeader || (msg.dateText && msg.dateText.trim() !== ''));
  const hasPhotos = Boolean(
    msg.hasImages ||
      msg.type === 'grid' ||
      msg.type === 'image' ||
      (msg.images && msg.images.length > 0 && msg.images.some((u) => u && u.trim() !== ''))
  );

  const summary = [
    isMe ? (isId ? 'Keluar' : 'Outgoing') : (data.chatType === 'group' && msg.senderName ? msg.senderName : (isId ? 'Masuk' : 'Incoming')),
    msg.text || msg.dateText || (hasPhotos ? (isId ? '[Foto]' : '[Photo]') : msg.type),
    msg.time,
  ]
    .filter(Boolean)
    .join(' · ');

  const isGroupSenderAutoActive = (data.groupSenderNameMode || 'auto') !== 'off';
  const hasSenderName = Boolean(msg.senderName && msg.senderName.trim() !== '');
  const isSenderPanelOpen =
    msg.senderNameMode === 'off'
      ? false
      : Boolean(isSenderNameOpen || hasSenderName || msg.senderAvatar || isGroupSenderAutoActive);

  return (
    <FormListItemCard
      index={idx}
      total={total}
      isHighlighted={isMe}
      isCollapsed={isCollapsed}
      onToggleCollapse={onToggleCollapse}
      collapsedSummary={summary}
      headerLeft={
        <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => onUpdateMessage(idx, { sender: 'them' })}
            className={`px-2 py-0.5 text-[10.5px] font-bold rounded-md cursor-pointer transition-colors ${
              !isMe
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
            }`}
          >
            {isId ? 'Masuk' : 'Incoming'}
          </button>
          <button
            type="button"
            onClick={() => onUpdateMessage(idx, { sender: 'me' })}
            className={`px-2 py-0.5 text-[10.5px] font-bold rounded-md cursor-pointer transition-colors ${
              isMe
                ? 'bg-purple-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-white/60 dark:hover:bg-slate-700'
            }`}
          >
            {isId ? 'Keluar' : 'Outgoing'}
          </button>
        </div>
      }
      onMoveUp={() => onMoveMessage(idx, 'up')}
      onMoveDown={() => onMoveMessage(idx, 'down')}
      onDelete={() => onRemoveMessage(idx)}
      moveUpTitle={isId ? 'Naikkan' : 'Move up'}
      moveDownTitle={isId ? 'Turunkan' : 'Move down'}
      deleteTitle={isId ? 'Hapus pesan' : 'Delete message'}
    >
      {data.chatType === 'group' && !isMe && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label className="inline-flex items-center space-x-1.5 cursor-pointer select-none px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors">
              <input
                type="checkbox"
                checked={isSenderPanelOpen}
                onChange={(e) => {
                  const checked = e.target.checked;
                  onToggleSenderNameOpen(checked);
                  onUpdateMessage(idx, {
                    senderNameMode: checked ? 'inherit' : 'off',
                  });
                }}
                className="rounded text-purple-600 focus:ring-0 w-3.5 h-3.5 cursor-pointer accent-purple-600"
              />
              <span className="font-semibold text-[11px]">{isId ? 'Nama & PP Pengirim' : 'Sender Name & PP'}</span>
            </label>
            {msg.senderName && (
              <span className="text-[11px] font-semibold text-purple-600 dark:text-purple-400 truncate max-w-[160px]">
                {msg.senderName}
              </span>
            )}
          </div>

          {isSenderPanelOpen && (
            <div className={`${FORM_SUBBOX_CLS} space-y-2.5`}>
              <div>
                <label className={FORM_LABEL_CLS}>{isId ? 'Nama Pengirim (Anggota Grup)' : 'Sender Name (Group Member)'}</label>
                <div className="relative">
                  <input
                    type="text"
                    value={msg.senderName || ''}
                    onChange={(e) => {
                      const nextName = e.target.value;
                      const matchedChip = groupMemberChips.find(
                        (c) => c.name.toLowerCase() === nextName.trim().toLowerCase()
                      );
                      onUpdateMessage(idx, {
                        senderName: nextName,
                        ...(matchedChip?.avatar && !msg.senderAvatar ? { senderAvatar: matchedChip.avatar } : {}),
                      });
                    }}
                    placeholder={isId ? 'Pengirim' : 'Sender'}
                    className={`${FORM_INPUT_CLS} pr-7`}
                  />
                  {msg.senderName && (
                    <button
                      type="button"
                      onClick={() => onUpdateMessage(idx, { senderName: '' })}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 p-0.5 cursor-pointer"
                      title={isId ? 'Hapus nama' : 'Clear name'}
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>

              <ImageUploader
                label={isId ? 'Foto Profil Pengirim (PP)' : 'Sender Profile Photo (PP)'}
                value={msg.senderAvatar || ''}
                onChange={(url) => onUpdateMessage(idx, { senderAvatar: url })}
                onClear={() => onUpdateMessage(idx, { senderAvatar: '' })}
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
                          onUpdateMessage(idx, {
                            senderName: chip.name,
                            ...(chip.avatar ? { senderAvatar: chip.avatar } : {}),
                            senderNameMode: 'inherit',
                          })
                        }
                        className={`px-2 py-0.5 rounded-md text-[10.5px] font-bold border transition-all cursor-pointer flex items-center gap-1 ${
                          isCurrentChip
                            ? 'bg-purple-600 text-white border-purple-600 shadow-2xs'
                            : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-purple-400'
                        }`}
                      >
                        {chip.avatar && (
                          <img src={chip.avatar} alt="" className="w-3.5 h-3.5 rounded-full object-cover shrink-0" />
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

      {msg.type === 'voice_note' && (
        <div className={FORM_SUBBOX_CLS}>
          <label className={FORM_LABEL_CLS}>{isId ? 'Durasi Suara' : 'Voice Duration'}</label>
          <input
            type="text"
            value={msg.voiceDuration || ''}
            onChange={(e) => onUpdateMessage(idx, { voiceDuration: e.target.value })}
            placeholder="0:12"
            className={FORM_INPUT_CLS}
          />
        </div>
      )}

      {msg.type === 'view_once' && (
        <div className={FORM_SUBBOX_CLS}>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-slate-700 dark:text-slate-300">{isId ? 'Sekali Lihat' : 'View Once'}</span>
            <label className="flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(msg.viewOnceOpened)}
                onChange={(e) =>
                  onUpdateMessage(idx, {
                    viewOnceOpened: e.target.checked,
                    text: e.target.checked ? (isId ? 'Dibuka' : 'Opened') : (isId ? 'Foto' : 'Photo'),
                  })
                }
                className="accent-purple-600"
              />
              <span>{isId ? 'Dibuka' : 'Opened'}</span>
            </label>
          </div>
        </div>
      )}

      <div>
        <label className={FORM_LABEL_CLS}>{isId ? 'Teks Pesan' : 'Message Text'}</label>
        <textarea
          rows={2}
          value={msg.text || ''}
          onChange={(e) => onUpdateMessage(idx, { text: e.target.value })}
          placeholder={isId ? 'Kirim pesan' : 'Send a message'}
          className={FORM_TEXTAREA_CLS}
        />
      </div>

      <div className="flex items-center gap-2">
        <CornerDownRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
        <input
          type="text"
          value={msg.repliesText || ''}
          onChange={(e) => onUpdateMessage(idx, { repliesText: e.target.value })}
          placeholder={isId ? 'Indikator balasan (misal: 2 Replies)' : 'Reply indicator (e.g. 2 Replies)'}
          className={FORM_INPUT_CLS}
        />
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={hasDateHeader}
            onChange={(e) => {
              const checked = e.target.checked;
              const fallbackTime = msg.time || '15.15';
              onUpdateMessage(idx, {
                showDateHeader: checked,
                dateText: checked
                  ? msg.dateText || updateIMessageDateTextTime('Today 11:24 AM', fallbackTime)
                  : '',
              });
            }}
            className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5"
          />
          <span>{isId ? 'Tampilkan Timestamp di Atas Pesan' : 'Show Timestamp Above Message'}</span>
        </label>

        {hasDateHeader && (
          <input
            type="text"
            value={msg.dateText || ''}
            onChange={(e) => onUpdateMessage(idx, { dateText: e.target.value })}
            placeholder={isId ? 'Hari ini 11.24' : 'Today 11:24 AM'}
            className={FORM_INPUT_CLS}
          />
        )}
      </div>

      <div className="pt-2 border-t border-slate-100 dark:border-slate-800 space-y-2">
        <label className={FORM_TOGGLE_CHIP_CLS}>
          <input
            type="checkbox"
            checked={hasPhotos}
            onChange={(e) => {
              const checked = e.target.checked;
              onUpdateMessage(idx, {
                hasImages: checked,
                images: checked ? (msg.images && msg.images.length > 0 ? msg.images : ['']) : [],
              });
            }}
            className="rounded text-purple-600 accent-purple-600 w-3.5 h-3.5"
          />
          <span>{isId ? 'Lampirkan Foto / Koleksi Foto' : 'Attach Photo(s)'}</span>
        </label>

        {hasPhotos && (
          <div className={FORM_SUBBOX_CLS}>
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-[10.5px] font-semibold text-slate-700 dark:text-slate-300">
                  {isId ? 'Ukuran Foto' : 'Image Size'}
                </label>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10.5px] font-bold text-purple-600 tabular-nums">
                    {msg.imageSize ?? data.imageSize ?? 235}px
                  </span>
                  {msg.imageSize !== undefined && (
                    <button
                      type="button"
                      onClick={() => onUpdateMessage(idx, { imageSize: undefined })}
                      className="text-[9.5px] font-semibold text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>
              <input
                type="range"
                min={80}
                max={310}
                step={5}
                value={msg.imageSize ?? data.imageSize ?? 235}
                onChange={(e) => onUpdateMessage(idx, { imageSize: Number(e.target.value) })}
                className="w-full accent-purple-600 cursor-pointer"
              />
            </div>

            {(msg.images || []).length >= 2 && (
              <div>
                <label className="text-[10.5px] font-semibold text-slate-600 dark:text-slate-400 block mb-1">
                  {isId ? 'Desain Tampilan Foto' : 'Photo Layout Design'}
                </label>
                <div className="grid grid-cols-3 gap-1">
                  {([
                    { id: 'grid', label: 'Grid', Icon: LayoutGrid },
                    { id: 'stacked', label: isId ? 'Satu-satu' : 'Stacked', Icon: Rows3 },
                    { id: 'overlapping', label: isId ? 'Timpa-timpa' : 'Overlap', Icon: Layers },
                  ] as const).map(({ id, label, Icon }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => onUpdateMessage(idx, { photoLayout: id })}
                      className={`py-1 px-1.5 rounded-md border text-[10.5px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                        (msg.photoLayout || 'grid') === id
                          ? 'bg-purple-600 text-white border-purple-600'
                          : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                      }`}
                    >
                      <Icon className="w-3 h-3 shrink-0" />
                      <span className="truncate">{label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              {(msg.images && msg.images.length > 0 ? msg.images : ['']).map((imgUrl, imgIdx) => (
                <div key={imgIdx} className="relative">
                  <ImageUploader
                    label={isId ? `Foto ${imgIdx + 1}` : `Photo ${imgIdx + 1}`}
                    value={imgUrl || ''}
                    onChange={(url) => {
                      const imgs = [...(msg.images || [''])];
                      imgs[imgIdx] = url;
                      onUpdateMessage(idx, { images: imgs, hasImages: true });
                    }}
                    cropShape="rect"
                    aspectHint="1:1"
                  />
                  {(msg.images || []).length > 1 && (
                    <button
                      type="button"
                      onClick={() => {
                        const imgs = (msg.images || []).filter((_, i) => i !== imgIdx);
                        onUpdateMessage(idx, { images: imgs });
                      }}
                      className="absolute top-1 right-1 bg-rose-600 text-white w-4 h-4 rounded-full text-[10px] flex items-center justify-center hover:bg-rose-700 cursor-pointer"
                      title={isId ? 'Hapus foto' : 'Remove photo'}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}
            </div>

            {(!msg.images || msg.images.length < 8) && (
              <button
                type="button"
                onClick={() => {
                  const currentImgs = msg.images || [''];
                  onUpdateMessage(idx, { images: [...currentImgs, ''] });
                }}
                className="w-full py-1.5 rounded-lg border border-purple-200 dark:border-purple-800 bg-purple-50 dark:bg-purple-950/30 hover:bg-purple-100 text-purple-700 dark:text-purple-300 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-colors"
              >
                <Plus className="w-3 h-3" />
                <span>{isId ? 'Tambah Foto Lagi' : 'Add Another Photo'}</span>
              </button>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center flex-wrap gap-1">
          <span className="text-[10.5px] font-semibold text-slate-500 dark:text-slate-400">Tapback:</span>
          {(['none', 'love', 'like', 'dislike', 'haha', 'exclamation', 'question'] as const).map((tap) => (
            <button
              key={tap}
              type="button"
              onClick={() => onUpdateMessage(idx, { tapback: tap === 'none' ? undefined : tap })}
              className={`px-1.5 py-0.5 text-[11px] rounded border transition-colors cursor-pointer ${
                (msg.tapback || 'none') === tap
                  ? 'bg-purple-600 text-white border-purple-600'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
              }`}
            >
              {tap === 'none'
                ? 'X'
                : tap === 'love'
                ? '❤️'
                : tap === 'like'
                ? '👍'
                : tap === 'dislike'
                ? '👎'
                : tap === 'haha'
                ? 'HA'
                : tap === 'exclamation'
                ? '!!'
                : '?'}
            </button>
          ))}
        </div>

        <label className="flex items-center gap-1.5 cursor-pointer text-[11px] font-medium text-slate-600 dark:text-slate-300">
          <input
            type="checkbox"
            checked={msg.showReplay === true}
            onChange={(e) => onUpdateMessage(idx, { showReplay: e.target.checked })}
            className="rounded text-purple-600 accent-purple-600"
          />
          <span>↺ Replay</span>
        </label>
      </div>
    </FormListItemCard>
  );
};
