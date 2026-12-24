import React, { useState } from 'react';
import {
  BellOff,
  Check,
  CheckCheck,
  CircleDot,
  GripVertical,
  Heart,
  MessageSquare,
  Pin,
  Plus,
  User,
  Users,
} from 'lucide-react';
import { WhatsAppChatListItem } from '../../../../types';
import { ImageUploader } from '../../../../components/FormControls';
import {
  FormCollapseAllButton,
  FormListItemCard,
  FormSectionCard,
  FORM_INPUT_CLS,
  FORM_LABEL_CLS,
  FORM_SUBBOX_CLS,
  FORM_TEXTAREA_CLS,
} from '../../../../components/FormSectionUI';
import { getSlotPlaceholder } from './chatListHelpers';

interface Props {
  chats: WhatsAppChatListItem[];
  isId: boolean;
  onAddChat: (isGroup: boolean) => void;
  onUpdateChat: (chatId: string, patch: Partial<WhatsAppChatListItem>) => void;
  onRemoveChat: (chatId: string) => void;
  onMoveChat: (index: number, direction: 'up' | 'down') => void;
  onReorderChats: (fromIndex: number, toIndex: number) => void;
  collapsedIds: Record<string, boolean>;
  onToggleCollapse: (chatId: string) => void;
  onToggleAllCollapse: () => void;
}

export const WhatsAppChatListChatsTab: React.FC<Props> = ({
  chats,
  isId,
  onAddChat,
  onUpdateChat,
  onRemoveChat,
  onMoveChat,
  onReorderChats,
  collapsedIds,
  onToggleCollapse,
  onToggleAllCollapse,
}) => {
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [customGridDrafts, setCustomGridDrafts] = useState<Record<string, string>>({});

  const allCollapsed = chats.length > 0 && chats.every((c) => collapsedIds[c.id]);

  return (
    <FormSectionCard
      title={isId ? `Daftar Percakapan (${chats.length})` : `Conversations (${chats.length})`}
      subtitle={
        isId
          ? 'Kolom kosong menampilkan placeholder otomatis. Seret baris untuk ubah urutan.'
          : 'Empty fields use preview placeholders. Drag rows to reorder.'
      }
      icon={<MessageSquare className="w-3.5 h-3.5 text-purple-600" />}
      rightSlot={
        <div className="flex items-center gap-1.5">
          {chats.length > 0 && (
            <FormCollapseAllButton
              allCollapsed={allCollapsed}
              onToggle={onToggleAllCollapse}
              isId={isId}
            />
          )}
          <button
            type="button"
            onClick={() => onAddChat(false)}
            className="px-2 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Chat</span>
          </button>
          <button
            type="button"
            onClick={() => onAddChat(true)}
            className="px-2 py-1 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <Users className="w-3.5 h-3.5" />
            <span>{isId ? 'Grup' : 'Group'}</span>
          </button>
        </div>
      }
    >
      {chats.length === 0 ? (
        <div className="py-6 text-center text-xs rounded-xl border border-dashed border-slate-200 dark:border-slate-700 text-slate-400 dark:text-slate-500">
          {isId
            ? 'Belum ada percakapan. Klik + Chat atau + Grup untuk menambah.'
            : 'No chats yet. Click + Chat or + Group to add.'}
        </div>
      ) : (
        <div className="space-y-2.5">
          {chats.map((chat, idx) => {
            const ph = getSlotPlaceholder(idx, chat.isGroup, isId);
            const isCollapsed = Boolean(collapsedIds[chat.id]);
            const summaryName = chat.name?.trim() || ph.name;
            const unreadNum = chat.unreadCount ?? 0;
            const timeVal = chat.timestamp ?? chat.time ?? '';

            return (
              <div
                key={chat.id}
                draggable
                onDragStart={() => setDraggedIdx(idx)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => {
                  if (draggedIdx !== null && draggedIdx !== idx) {
                    onReorderChats(draggedIdx, idx);
                  }
                  setDraggedIdx(null);
                }}
                onDragEnd={() => setDraggedIdx(null)}
                className={draggedIdx === idx ? 'opacity-50' : ''}
              >
                <FormListItemCard
                  index={idx}
                  total={chats.length}
                  isCollapsed={isCollapsed}
                  onToggleCollapse={() => onToggleCollapse(chat.id)}
                  collapsedSummary={chat.lastMessage?.trim() || ph.lastMessage}
                  onMoveUp={() => onMoveChat(idx, 'up')}
                  onMoveDown={() => onMoveChat(idx, 'down')}
                  onDelete={() => onRemoveChat(chat.id)}
                  headerLeft={
                    <div className="flex items-center gap-1.5 min-w-0">
                      <GripVertical className="w-3.5 h-3.5 text-slate-400 shrink-0 cursor-grab" />
                      <div
                        className={`w-6 h-6 rounded-full overflow-hidden bg-slate-200 dark:bg-slate-700 shrink-0 flex items-center justify-center ${
                          chat.hasStatus ? 'ring-2 ring-[#25D366]' : ''
                        }`}
                      >
                        {chat.avatar ? (
                          <img
                            src={chat.avatar}
                            alt={summaryName}
                            className="w-full h-full object-cover"
                          />
                        ) : chat.isGroup ? (
                          <Users className="w-3 h-3 text-slate-500 dark:text-slate-300" />
                        ) : (
                          <User className="w-3 h-3 text-slate-500 dark:text-slate-300" />
                        )}
                      </div>
                      <span className="text-xs font-bold truncate max-w-[120px]">{summaryName}</span>
                      {chat.isPinned && <Pin className="w-3 h-3 text-purple-500 shrink-0" />}
                      {chat.isFavorite && (
                        <Heart className="w-3 h-3 text-rose-400 fill-rose-400 shrink-0" />
                      )}
                      {unreadNum > 0 && (
                        <span className="px-1.5 py-0.2 rounded-full bg-purple-500/20 text-purple-600 dark:text-purple-300 text-[10px] font-bold tabular-nums shrink-0">
                          {unreadNum}
                        </span>
                      )}
                    </div>
                  }
                >
                  <ImageUploader
                    label={
                      chat.isGroup
                        ? isId
                          ? 'Foto Grup'
                          : 'Group Avatar'
                        : isId
                          ? 'Foto Kontak'
                          : 'Contact Avatar'
                    }
                    value={chat.avatar}
                    onChange={(val) => onUpdateChat(chat.id, { avatar: val })}
                    cropShape="round"
                  />

                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => onUpdateChat(chat.id, { isGroup: false })}
                      className={`py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        !chat.isGroup
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {isId ? 'Chat Pribadi' : 'Personal Chat'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdateChat(chat.id, { isGroup: true })}
                      className={`py-1.5 rounded-lg border text-xs font-bold transition-colors cursor-pointer ${
                        chat.isGroup
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {isId ? 'Chat Grup' : 'Group Chat'}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className={FORM_LABEL_CLS}>
                        {chat.isGroup
                          ? isId
                            ? 'Nama Grup'
                            : 'Group Name'
                          : isId
                            ? 'Nama Kontak'
                            : 'Contact Name'}
                      </label>
                      <input
                        type="text"
                        value={chat.name}
                        onChange={(e) => onUpdateChat(chat.id, { name: e.target.value })}
                        placeholder={ph.name}
                        className={FORM_INPUT_CLS}
                      />
                    </div>

                    {chat.isGroup ? (
                      <div>
                        <label className={FORM_LABEL_CLS}>
                          {isId ? 'Pengirim Terakhir' : 'Last Sender Name'}
                        </label>
                        <input
                          type="text"
                          value={chat.lastSenderName || ''}
                          onChange={(e) =>
                            onUpdateChat(chat.id, { lastSenderName: e.target.value })
                          }
                          placeholder={ph.lastSenderName || (isId ? 'Anggota 1' : 'Member 1')}
                          className={FORM_INPUT_CLS}
                        />
                      </div>
                    ) : (
                      <div>
                        <label className={FORM_LABEL_CLS}>
                          {isId ? 'Waktu Pesan' : 'Timestamp'}
                        </label>
                        <input
                          type="text"
                          value={timeVal}
                          onChange={(e) => onUpdateChat(chat.id, { timestamp: e.target.value, time: e.target.value })}
                          placeholder={ph.timestamp}
                          className={FORM_INPUT_CLS}
                        />
                      </div>
                    )}
                  </div>

                  {chat.isGroup && (
                    <div>
                      <label className={FORM_LABEL_CLS}>
                        {isId ? 'Waktu Pesan' : 'Timestamp'}
                      </label>
                      <input
                        type="text"
                        value={timeVal}
                        onChange={(e) => onUpdateChat(chat.id, { timestamp: e.target.value, time: e.target.value })}
                        placeholder={ph.timestamp}
                        className={FORM_INPUT_CLS}
                      />
                    </div>
                  )}

                  <div>
                    <label className={FORM_LABEL_CLS}>
                      {isId ? 'Preview Pesan Terakhir' : 'Last Message Snippet'}
                    </label>
                    <textarea
                      rows={2}
                      value={chat.lastMessage}
                      onChange={(e) => onUpdateChat(chat.id, { lastMessage: e.target.value })}
                      placeholder={ph.lastMessage}
                      className={FORM_TEXTAREA_CLS}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5">
                    <div>
                      <label className={FORM_LABEL_CLS}>
                        {isId ? 'Jumlah Belum Dibaca' : 'Unread Count'}
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        value={
                          chat.unreadCount !== undefined && chat.unreadCount !== null
                            ? String(chat.unreadCount)
                            : ''
                        }
                        onChange={(e) => {
                          const digits = e.target.value.replace(/\D/g, '');
                          onUpdateChat(chat.id, {
                            unreadCount: digits === '' ? undefined : parseInt(digits, 10),
                          });
                        }}
                        placeholder="0"
                        className={`${FORM_INPUT_CLS} tabular-nums`}
                      />
                    </div>

                    <div>
                      <label className={FORM_LABEL_CLS}>
                        {isId ? 'Centang Pesan' : 'Message Status'}
                      </label>
                      <div className="grid grid-cols-4 gap-1">
                        {(
                          [
                            { id: 'none', title: isId ? 'Pesan Masuk' : 'Incoming', icon: null, label: '-' },
                            { id: 'sent', title: isId ? 'Terkirim (1)' : 'Sent (1)', icon: <Check className="w-3 h-3" />, label: '' },
                            { id: 'delivered', title: isId ? 'Tersampaikan (2)' : 'Delivered (2)', icon: <CheckCheck className="w-3 h-3" />, label: '' },
                            { id: 'read', title: isId ? 'Dibaca (2 Biru)' : 'Read (2 Blue)', icon: <CheckCheck className="w-3 h-3 text-sky-400" />, label: '' },
                          ] as const
                        ).map((st) => {
                          const active =
                            st.id === 'none'
                              ? chat.isIncoming || chat.messageStatus === 'none'
                              : !chat.isIncoming && chat.messageStatus === st.id;
                          return (
                            <button
                              key={st.id}
                              type="button"
                              title={st.title}
                              onClick={() =>
                                onUpdateChat(chat.id, {
                                  isIncoming: st.id === 'none',
                                  messageStatus: st.id,
                                  isRead: st.id === 'read',
                                })
                              }
                              className={`py-1.5 rounded-lg border text-[11px] font-bold flex items-center justify-center transition-colors cursor-pointer ${
                                active
                                  ? 'bg-purple-600 border-purple-500 text-white'
                                  : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {st.icon || st.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => onUpdateChat(chat.id, { isPinned: !chat.isPinned })}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                        chat.isPinned
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Pin className="w-3 h-3" />
                      <span>{isId ? 'Sematkan (Pin)' : 'Pinned'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateChat(chat.id, { isFavorite: !chat.isFavorite })}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                        chat.isFavorite
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <Heart className="w-3 h-3" />
                      <span>{isId ? 'Favorit' : 'Favorite'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateChat(chat.id, { isMuted: !chat.isMuted })}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                        chat.isMuted
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <BellOff className="w-3 h-3" />
                      <span>{isId ? 'Bisukan' : 'Muted'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onUpdateChat(chat.id, { isTyping: !chat.isTyping })}
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold transition-colors cursor-pointer ${
                        chat.isTyping
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {isId ? 'Mengetik...' : 'Typing...'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateChat(chat.id, {
                          hasStatus: !chat.hasStatus,
                          statusCount: chat.statusCount || 1,
                        })
                      }
                      className={`px-2.5 py-1 rounded-lg border text-[11px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
                        chat.hasStatus
                          ? 'bg-purple-600 border-purple-500 text-white'
                          : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <CircleDot className="w-3 h-3 text-[#25D366]" />
                      <span>{isId ? 'Status WA' : 'WA Status'}</span>
                    </button>
                  </div>

                  {chat.hasStatus && (
                    <div className={FORM_SUBBOX_CLS}>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#25D366] flex items-center gap-1.5">
                          <CircleDot className="w-3.5 h-3.5" />
                          <span>{isId ? 'Grid Status WA' : 'WA Status Grid'}</span>
                        </span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4].map((num) => (
                            <button
                              key={num}
                              type="button"
                              onClick={() => {
                                setCustomGridDrafts((prev) => {
                                  const next = { ...prev };
                                  delete next[chat.id];
                                  return next;
                                });
                                onUpdateChat(chat.id, { statusCount: num });
                              }}
                              className={`w-6 h-6 rounded text-[10.5px] font-bold cursor-pointer tabular-nums ${
                                (chat.statusCount || 1) === num &&
                                customGridDrafts[chat.id] === undefined
                                  ? 'bg-purple-600 text-white'
                                  : 'bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                              }`}
                            >
                              {num}
                            </button>
                          ))}
                          <input
                            type="text"
                            inputMode="numeric"
                            value={
                              customGridDrafts[chat.id] !== undefined
                                ? customGridDrafts[chat.id]
                                : chat.statusCount && chat.statusCount > 4
                                  ? String(chat.statusCount)
                                  : ''
                            }
                            onFocus={(e) => {
                              if (customGridDrafts[chat.id] === undefined) {
                                setCustomGridDrafts((prev) => ({
                                  ...prev,
                                  [chat.id]:
                                    chat.statusCount && chat.statusCount > 4
                                      ? String(chat.statusCount)
                                      : '',
                                }));
                              }
                              e.currentTarget.select();
                            }}
                            onChange={(e) => {
                              const digits = e.target.value.replace(/\D/g, '');
                              setCustomGridDrafts((prev) => ({
                                ...prev,
                                [chat.id]: digits,
                              }));
                              if (digits !== '') {
                                onUpdateChat(chat.id, {
                                  statusCount: Math.max(1, Math.min(20, parseInt(digits, 10))),
                                });
                              }
                            }}
                            onBlur={() =>
                              setCustomGridDrafts((prev) => {
                                const next = { ...prev };
                                delete next[chat.id];
                                return next;
                              })
                            }
                            placeholder="Custom"
                            className="w-16 h-6 px-2 rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 text-[10.5px] text-center focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </FormListItemCard>
              </div>
            );
          })}
        </div>
      )}
    </FormSectionCard>
  );
};
