import React from 'react';
import { BellOff, CircleDot, Heart, Pin, Trash2, X } from 'lucide-react';
import { WhatsAppChatListItem } from '../../../../types';
import {
  ChatListPalette,
  getSlotPlaceholder,
  readImageAsDataUrl,
} from './chatListHelpers';
import { DefaultChatAvatar } from './WhatsAppChatListIcons';

interface Props {
  editingChat: WhatsAppChatListItem;
  isAddingNewChat: boolean;
  useCustomColors?: boolean;
  rawChats: WhatsAppChatListItem[];
  customGridDraft: string | null;
  isId: boolean;
  palette: ChatListPalette;
  onChangeEditingChat: (updated: WhatsAppChatListItem) => void;
  onChangeCustomGridDraft: (val: string | null) => void;
  onSave: () => void;
  onDelete: (chatId: string) => void;
  onClose: () => void;
}

export const WhatsAppChatListEditModal: React.FC<Props> = ({
  editingChat,
  isAddingNewChat,
  useCustomColors,
  rawChats,
  customGridDraft,
  isId,
  palette,
  onChangeEditingChat,
  onChangeCustomGridDraft,
  onSave,
  onDelete,
  onClose,
}) => {
  const modalIdx = Math.max(
    0,
    rawChats.findIndex((c) => c.id === editingChat.id)
  );
  const modalPh = getSlotPlaceholder(modalIdx, editingChat.isGroup, isId);
  const modalInputStyle: React.CSSProperties = {
    backgroundColor: palette.surfaceBg,
    borderColor: palette.dividerColor,
    color: palette.primaryText,
  };
  const timeVal = editingChat.timestamp ?? editingChat.time ?? '';

  return (
    <div
      data-html2canvas-ignore="true"
      className="absolute inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-3"
      onClick={onClose}
    >
      <div
        style={{
          backgroundColor: palette.isLight
            ? useCustomColors
              ? palette.canvasBg
              : '#FFFFFF'
            : useCustomColors
            ? palette.canvasBg
            : '#1B1D1E',
          borderColor: palette.dividerColor,
          color: palette.primaryText,
        }}
        className="w-full max-w-[340px] max-h-[90%] overflow-y-auto rounded-2xl border p-4 shadow-2xl space-y-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-[14px] font-bold">
            {isAddingNewChat
              ? isId
                ? 'Tambah Chat AU'
                : 'Add AU Chat'
              : 'Edit Chat'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            style={{ color: palette.secondaryText }}
            className="p-1 hover:opacity-80 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center gap-3">
          <DefaultChatAvatar
            avatar={editingChat.avatar}
            name={editingChat.name || 'Chat'}
            isGroup={editingChat.isGroup}
            isLightPalette={palette.isLight}
            hasStatus={editingChat.hasStatus}
            statusCount={editingChat.statusCount}
          />
          <div className="flex flex-wrap items-center gap-1.5">
            <label
              style={{
                backgroundColor: palette.surfaceBg,
                color: palette.primaryText,
                borderColor: palette.dividerColor,
              }}
              className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer hover:opacity-90"
            >
              {isId ? 'Upload Foto' : 'Upload Photo'}
              <input
                type="file"
                accept="image/*"
                className="hidden"
                onChange={async (e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const url = await readImageAsDataUrl(file);
                  onChangeEditingChat({ ...editingChat, avatar: url });
                  e.target.value = '';
                }}
              />
            </label>
            {editingChat.avatar && (
              <button
                type="button"
                onClick={() => onChangeEditingChat({ ...editingChat, avatar: '' })}
                className="px-2 py-1 rounded-lg bg-rose-500/20 text-rose-400 text-[11px] font-semibold cursor-pointer"
              >
                {isId ? 'Hapus Foto' : 'Clear'}
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-1.5">
          <button
            type="button"
            onClick={() => onChangeEditingChat({ ...editingChat, isGroup: false })}
            style={
              !editingChat.isGroup
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="py-1.5 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer"
          >
            {isId ? 'Chat Pribadi' : 'Personal Chat'}
          </button>
          <button
            type="button"
            onClick={() => onChangeEditingChat({ ...editingChat, isGroup: true })}
            style={
              editingChat.isGroup
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="py-1.5 rounded-lg text-[11.5px] font-semibold transition-colors cursor-pointer"
          >
            {isId ? 'Chat Grup' : 'Group Chat'}
          </button>
        </div>

        <div>
          <label
            className="block text-[11px] mb-1"
            style={{ color: palette.secondaryText }}
          >
            {editingChat.isGroup
              ? isId
                ? 'Nama Grup'
                : 'Group Name'
              : isId
              ? 'Nama Kontak'
              : 'Contact Name'}
          </label>
          <input
            type="text"
            value={editingChat.name}
            onChange={(e) =>
              onChangeEditingChat({ ...editingChat, name: e.target.value })
            }
            placeholder={modalPh.name}
            style={modalInputStyle}
            className="w-full px-2.5 py-1.5 rounded-lg border text-[12.5px] focus:outline-none"
          />
        </div>

        {editingChat.isGroup && (
          <div>
            <label
              className="block text-[11px] mb-1"
              style={{ color: palette.secondaryText }}
            >
              {isId ? 'Pengirim Terakhir' : 'Last Sender Name'}
            </label>
            <input
              type="text"
              value={editingChat.lastSenderName || ''}
              onChange={(e) =>
                onChangeEditingChat({
                  ...editingChat,
                  lastSenderName: e.target.value,
                })
              }
              placeholder={modalPh.lastSenderName || (isId ? 'Anggota 1' : 'Member 1')}
              style={modalInputStyle}
              className="w-full px-2.5 py-1.5 rounded-lg border text-[12.5px] focus:outline-none"
            />
          </div>
        )}

        <div>
          <label
            className="block text-[11px] mb-1"
            style={{ color: palette.secondaryText }}
          >
            {isId ? 'Preview Pesan Terakhir' : 'Last Message'}
          </label>
          <textarea
            rows={2}
            value={editingChat.lastMessage}
            onChange={(e) =>
              onChangeEditingChat({
                ...editingChat,
                lastMessage: e.target.value,
              })
            }
            placeholder={modalPh.lastMessage}
            style={modalInputStyle}
            className="w-full px-2.5 py-1.5 rounded-lg border text-[12.5px] focus:outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label
              className="block text-[11px] mb-1"
              style={{ color: palette.secondaryText }}
            >
              {isId ? 'Waktu' : 'Timestamp'}
            </label>
            <input
              type="text"
              value={timeVal}
              onChange={(e) =>
                onChangeEditingChat({
                  ...editingChat,
                  timestamp: e.target.value,
                  time: e.target.value,
                })
              }
              placeholder={modalPh.timestamp}
              style={modalInputStyle}
              className="w-full px-2.5 py-1.5 rounded-lg border text-[12.5px] focus:outline-none"
            />
          </div>
          <div>
            <label
              className="block text-[11px] mb-1"
              style={{ color: palette.secondaryText }}
            >
              {isId ? 'Jumlah Belum Dibaca' : 'Unread Count'}
            </label>
            <input
              type="text"
              inputMode="numeric"
              value={
                editingChat.unreadCount !== undefined &&
                editingChat.unreadCount !== null
                  ? String(editingChat.unreadCount)
                  : ''
              }
              onChange={(e) => {
                const digits = e.target.value.replace(/\D/g, '');
                onChangeEditingChat({
                  ...editingChat,
                  unreadCount:
                    digits === '' ? undefined : parseInt(digits, 10),
                });
              }}
              placeholder="0"
              style={modalInputStyle}
              className="w-full px-2.5 py-1.5 rounded-lg border text-[12.5px] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            className="block text-[11px] mb-1"
            style={{ color: palette.secondaryText }}
          >
            {isId ? 'Status Centang' : 'Checkmark Status'}
          </label>
          <div className="grid grid-cols-4 gap-1">
            {(
              [
                { id: 'none', label: isId ? 'Masuk' : 'In' },
                { id: 'sent', label: '✓' },
                { id: 'delivered', label: '✓✓' },
                { id: 'read', label: isId ? '✓✓ Biru' : '✓✓ Blue' },
              ] as const
            ).map((opt) => {
              const active =
                opt.id === 'none'
                  ? editingChat.isIncoming || editingChat.messageStatus === 'none'
                  : !editingChat.isIncoming && editingChat.messageStatus === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() =>
                    onChangeEditingChat({
                      ...editingChat,
                      isIncoming: opt.id === 'none',
                      messageStatus: opt.id,
                      isRead: opt.id === 'read',
                    })
                  }
                  style={
                    active
                      ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                      : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
                  }
                  className="py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer"
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 pt-1">
          <button
            type="button"
            onClick={() =>
              onChangeEditingChat({ ...editingChat, isPinned: !editingChat.isPinned })
            }
            style={
              editingChat.isPinned
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Pin className="w-3 h-3" />
            <span>{isId ? 'Sematkan' : 'Pin'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeEditingChat({
                ...editingChat,
                isFavorite: !editingChat.isFavorite,
              })
            }
            style={
              editingChat.isFavorite
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <Heart className="w-3 h-3" />
            <span>{isId ? 'Favorit' : 'Favorite'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeEditingChat({ ...editingChat, isMuted: !editingChat.isMuted })
            }
            style={
              editingChat.isMuted
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <BellOff className="w-3 h-3" />
            <span>{isId ? 'Bisukan' : 'Mute'}</span>
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeEditingChat({ ...editingChat, isTyping: !editingChat.isTyping })
            }
            style={
              editingChat.isTyping
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer"
          >
            {isId ? 'Mengetik' : 'Typing'}
          </button>
          <button
            type="button"
            onClick={() =>
              onChangeEditingChat({
                ...editingChat,
                hasStatus: !editingChat.hasStatus,
                statusCount: editingChat.statusCount || 1,
              })
            }
            style={
              editingChat.hasStatus
                ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                : { backgroundColor: palette.surfaceBg, color: palette.secondaryText }
            }
            className="px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer"
          >
            <CircleDot className="w-3 h-3 text-[#25D366]" />
            <span>{isId ? 'Status WA' : 'WA Status'}</span>
          </button>
        </div>

        {editingChat.hasStatus && (
          <div
            style={{
              backgroundColor: palette.surfaceBg,
              borderColor: palette.dividerColor,
            }}
            className="p-2.5 rounded-xl border space-y-2"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold text-[#25D366]">
                {isId ? 'Grid Status WA' : 'WA Status Grid'}
              </span>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4].map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      onChangeCustomGridDraft(null);
                      onChangeEditingChat({ ...editingChat, statusCount: num });
                    }}
                    style={
                      (editingChat.statusCount || 1) === num && customGridDraft === null
                        ? { backgroundColor: palette.plusBtnBg, color: palette.plusBtnIcon }
                        : { backgroundColor: palette.canvasBg, color: palette.secondaryText }
                    }
                    className="w-6 h-6 rounded text-[10.5px] font-bold cursor-pointer"
                  >
                    {num}
                  </button>
                ))}
                <input
                  type="text"
                  inputMode="numeric"
                  value={
                    customGridDraft !== null
                      ? customGridDraft
                      : editingChat.statusCount && editingChat.statusCount > 4
                      ? String(editingChat.statusCount)
                      : ''
                  }
                  onFocus={(e) => {
                    if (customGridDraft === null) {
                      onChangeCustomGridDraft(
                        editingChat.statusCount && editingChat.statusCount > 4
                          ? String(editingChat.statusCount)
                          : ''
                      );
                    }
                    e.currentTarget.select();
                  }}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, '');
                    onChangeCustomGridDraft(digits);
                    if (digits !== '') {
                      onChangeEditingChat({
                        ...editingChat,
                        statusCount: Math.max(1, Math.min(20, parseInt(digits, 10))),
                      });
                    }
                  }}
                  onBlur={() => onChangeCustomGridDraft(null)}
                  placeholder={isId ? 'Kustom' : 'Custom'}
                  style={{
                    backgroundColor: palette.canvasBg,
                    borderColor: palette.dividerColor,
                    color: palette.primaryText,
                  }}
                  className="w-14 h-6 px-1.5 rounded border text-[10.5px] text-center focus:outline-none"
                />
              </div>
            </div>
          </div>
        )}

        <div
          style={{ borderColor: palette.dividerColor }}
          className="flex items-center justify-between pt-2 border-t"
        >
          {!isAddingNewChat ? (
            <button
              type="button"
              onClick={() => onDelete(editingChat.id)}
              className="px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-400 text-[11.5px] font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{isId ? 'Hapus' : 'Delete'}</span>
            </button>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={onSave}
            style={{
              backgroundColor: palette.plusBtnBg,
              color: palette.plusBtnIcon,
            }}
            className="px-4 py-1.5 rounded-lg text-[12px] font-bold cursor-pointer hover:opacity-90"
          >
            {isId ? 'Simpan' : 'Save'}
          </button>
        </div>
      </div>
    </div>
  );
};
