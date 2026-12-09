import React, { useMemo, useRef, useState } from 'react';
import { WhatsAppChatListData, WhatsAppChatListItem } from '../../../../types';
import { useLanguage } from '../../../../context/LanguageContext';
import { InlineEditableText } from '../../../../components/InlinePreviewControls';
import {
  ChevronRight,
  Edit3,
  MessageSquarePlus,
  MoreHorizontal,
  Plus,
  Search,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  computeChatListPalette,
  getSlotPlaceholder,
  hexWithAlpha,
} from './chatListHelpers';
import { FilledCameraIcon } from './WhatsAppChatListIcons';
import { WhatsAppChatListRow } from './WhatsAppChatListRow';
import { WhatsAppChatListBottomNav } from './WhatsAppChatListBottomNav';
import { WhatsAppChatListEditModal } from './WhatsAppChatListEditModal';

interface Props {
  data: WhatsAppChatListData;
  onChange?: (updated: WhatsAppChatListData) => void;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  isPip?: boolean;
}

const FALLBACK_EMPTY_SLOTS: WhatsAppChatListItem[] = [
  {
    id: 'wacl-fallback-1',
    name: '',
    avatar: '',
    isGroup: false,
    lastMessage: '',
    messageStatus: 'none',
    isIncoming: true,
    timestamp: '',
    unreadCount: 2,
    isPinned: true,
    isFavorite: true,
  },
  {
    id: 'wacl-fallback-2',
    name: '',
    avatar: '',
    isGroup: true,
    lastSenderName: '',
    lastMessage: '',
    messageStatus: 'none',
    isIncoming: true,
    timestamp: '',
    isPinned: true,
    isMuted: true,
  },
  {
    id: 'wacl-fallback-3',
    name: '',
    avatar: '',
    isGroup: false,
    lastMessage: '',
    messageStatus: 'read',
    isIncoming: false,
    timestamp: '',
    isFavorite: true,
  },
];

export const WhatsAppChatListPreview: React.FC<Props> = ({
  data,
  onChange,
  previewRef,
  isPip = false,
}) => {
  const { language } = useLanguage();
  const isId = language === 'id';

  const safeData = data || ({} as WhatsAppChatListData);
  const rawChats =
    Array.isArray(safeData.chats) && safeData.chats.length > 0
      ? safeData.chats
      : FALLBACK_EMPTY_SLOTS;
  const effectiveWidth = Math.max(320, Math.min(430, safeData.cardWidth || 380));
  const activeFilter = safeData.activeFilter || 'all';
  const activeBottomTab = safeData.activeBottomTab || 'chats';

  const localRef = useRef<HTMLDivElement>(null);
  const targetRef = (previewRef as React.RefObject<HTMLDivElement>) || localRef;

  const [searchQuery, setSearchQuery] = useState('');
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [showNewChatMenu, setShowNewChatMenu] = useState(false);
  const [selectMode, setSelectMode] = useState(false);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [draggedChatId, setDraggedChatId] = useState<string | null>(null);
  const [dragOverChatId, setDragOverChatId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [editingChat, setEditingChat] = useState<WhatsAppChatListItem | null>(null);
  const [isAddingNewChat, setIsAddingNewChat] = useState(false);
  const [customGridDraft, setCustomGridDraft] = useState<string | null>(null);

  const palette = useMemo(() => computeChatListPalette(safeData), [safeData]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? null : cur));
    }, 2000);
  };

  const emitUpdate = (patch: Partial<WhatsAppChatListData>) => {
    if (!onChange) return;
    onChange({
      ...safeData,
      ...patch,
    });
  };

  const orderedChats = useMemo(() => {
    const pinned = rawChats
      .map((c, idx) => ({ chat: c, originalIdx: idx }))
      .filter((entry) => entry.chat.isPinned);
    const unpinned = rawChats
      .map((c, idx) => ({ chat: c, originalIdx: idx }))
      .filter((entry) => !entry.chat.isPinned);
    return [...pinned, ...unpinned];
  }, [rawChats]);

  const visibleChats = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedChats.filter(({ chat, originalIdx }) => {
      const ph = getSlotPlaceholder(originalIdx, chat.isGroup, isId);
      const dispName = (chat.name?.trim() || ph.name).toLowerCase();
      const dispMsg = (chat.lastMessage?.trim() || ph.lastMessage).toLowerCase();
      const dispSender = (chat.lastSenderName?.trim() || ph.lastSenderName || '').toLowerCase();
      const unreadNum = chat.unreadCount ?? 0;

      if (activeFilter === 'unread' && !(unreadNum > 0)) return false;
      if (activeFilter === 'favorites' && !chat.isFavorite) return false;
      if (activeFilter === 'groups' && !chat.isGroup) return false;

      if (q) {
        return dispName.includes(q) || dispMsg.includes(q) || dispSender.includes(q);
      }
      return true;
    });
  }, [orderedChats, activeFilter, searchQuery, isId]);

  const autoUnreadChatsCount = useMemo(
    () => rawChats.filter((c) => (c.unreadCount ?? 0) > 0).length,
    [rawChats]
  );
  const autoGroupsCount = useMemo(
    () => rawChats.filter((c) => c.isGroup).length,
    [rawChats]
  );

  const unreadPillCount =
    safeData.unreadFilterOverride !== undefined && safeData.unreadFilterOverride.trim() !== ''
      ? safeData.unreadFilterOverride.trim()
      : String(autoUnreadChatsCount);

  const groupsPillCount =
    safeData.groupsFilterOverride !== undefined && safeData.groupsFilterOverride.trim() !== ''
      ? safeData.groupsFilterOverride.trim()
      : String(autoGroupsCount);

  const chatsNavBadge =
    safeData.chatsBadgeCount !== undefined && safeData.chatsBadgeCount.trim() !== ''
      ? safeData.chatsBadgeCount.trim() === '0'
        ? ''
        : safeData.chatsBadgeCount.trim()
      : autoUnreadChatsCount > 0
      ? String(autoUnreadChatsCount)
      : '';

  const callsNavBadge =
    safeData.callsBadgeCount?.trim() && safeData.callsBadgeCount.trim() !== '0'
      ? safeData.callsBadgeCount.trim()
      : '';

  const rawPageTitle = safeData.pageTitle ?? safeData.headerTitle ?? '';
  const displayPageTitle = rawPageTitle.trim() || (isId ? 'Chat' : 'Chats');
  const displaySearchPlaceholder =
    safeData.searchPlaceholder?.trim() ||
    (isId ? 'Tanya Meta AI atau cari' : 'Ask Meta AI or search');

  const baseChatsForMutation =
    Array.isArray(safeData.chats) && safeData.chats.length > 0
      ? safeData.chats
      : rawChats;

  const handleOpenAddChatModal = (asGroup: boolean) => {
    setShowNewChatMenu(false);
    setShowMoreMenu(false);
    setIsAddingNewChat(true);
    setCustomGridDraft(null);
    setEditingChat({
      id: `wacl-${Date.now()}`,
      name: '',
      avatar: '',
      isGroup: asGroup,
      lastSenderName: '',
      lastMessage: '',
      messageStatus: 'none',
      isIncoming: true,
      timestamp: '',
      unreadCount: undefined,
      isPinned: false,
      isFavorite: false,
      isMuted: false,
      isTyping: false,
    });
  };

  const handleSaveModalChat = () => {
    if (!editingChat) return;
    if (isAddingNewChat) {
      emitUpdate({
        chats: [editingChat, ...baseChatsForMutation],
        selectedChatId: editingChat.id,
      });
      showToast(isId ? 'Chat ditambahkan' : 'Chat added');
    } else {
      emitUpdate({
        chats: baseChatsForMutation.map((c) => (c.id === editingChat.id ? editingChat : c)),
      });
      showToast(isId ? 'Chat diperbarui' : 'Chat updated');
    }
    setEditingChat(null);
    setIsAddingNewChat(false);
  };

  const handleDeleteModalChat = (chatId: string) => {
    emitUpdate({
      chats: baseChatsForMutation.filter((c) => c.id !== chatId),
    });
    setEditingChat(null);
    setIsAddingNewChat(false);
    showToast(isId ? 'Chat dihapus' : 'Chat deleted');
  };

  const handleDropChatReorder = (targetId: string) => {
    if (!draggedChatId || draggedChatId === targetId) return;
    const fromIdx = baseChatsForMutation.findIndex((c) => c.id === draggedChatId);
    const toIdx = baseChatsForMutation.findIndex((c) => c.id === targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const updated = [...baseChatsForMutation];
    const [moved] = updated.splice(fromIdx, 1);
    updated.splice(toIdx, 0, moved);
    emitUpdate({ chats: updated });
    setDraggedChatId(null);
    setDragOverChatId(null);
  };

  const toggleSelectChatId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleBulkAction = (action: 'pin' | 'read' | 'unread' | 'favorite' | 'delete') => {
    if (selectedIds.length === 0) return;
    if (action === 'delete') {
      emitUpdate({ chats: baseChatsForMutation.filter((c) => !selectedIds.includes(c.id)) });
      setSelectedIds([]);
      setSelectMode(false);
      return;
    }
    const updated = baseChatsForMutation.map((c) => {
      if (!selectedIds.includes(c.id)) return c;
      if (action === 'pin') return { ...c, isPinned: !c.isPinned };
      if (action === 'read') return { ...c, unreadCount: undefined };
      if (action === 'unread') return { ...c, unreadCount: Math.max(1, c.unreadCount ?? 0) };
      if (action === 'favorite') return { ...c, isFavorite: !c.isFavorite };
      return c;
    });
    emitUpdate({ chats: updated });
    setSelectedIds([]);
    setSelectMode(false);
  };

  const filterItems: {
    id: 'all' | 'unread' | 'favorites' | 'groups';
    label: string;
    count?: string;
  }[] = isId
    ? [
        { id: 'all', label: 'Semua' },
        { id: 'unread', label: 'Belum dibaca', count: unreadPillCount },
        { id: 'favorites', label: 'Favorit' },
        { id: 'groups', label: 'Grup', count: groupsPillCount },
      ]
    : [
        { id: 'all', label: 'All' },
        { id: 'unread', label: 'Unread', count: unreadPillCount },
        { id: 'favorites', label: 'Favorites' },
        { id: 'groups', label: 'Groups', count: groupsPillCount },
      ];

  return (
    <div
      ref={targetRef}
      id="export-wa-chat-list"
      data-au-export-target="true"
      style={{
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        borderRadius: 'var(--preview-corner-radius, 0px)',
        width: `${effectiveWidth}px`,
        minWidth: `${effectiveWidth}px`,
        maxWidth: `${effectiveWidth}px`,
        height: `${Math.round(effectiveWidth * (16 / 9))}px`,
        backgroundColor: palette.canvasBg,
        color: palette.primaryText,
      }}
      className="relative overflow-hidden shadow-2xl select-none flex flex-col mx-auto transition-colors duration-200"
    >
      {toastMsg && (
        <div
          data-html2canvas-ignore="true"
          style={{
            backgroundColor: palette.surfaceBg,
            color: palette.primaryText,
            borderColor: hexWithAlpha(palette.accentColor, 0.5),
          }}
          className="absolute top-12 left-1/2 -translate-x-1/2 z-50 px-3 py-1.5 rounded-full border text-[11px] font-semibold shadow-xl pointer-events-none whitespace-nowrap"
        >
          {toastMsg}
        </div>
      )}

      {/* 1. TOP HEADER BAR */}
      <div
        className="px-4 pt-3.5 pb-2 shrink-0 relative z-20 transition-colors"
        style={{ backgroundColor: palette.headerBg }}
      >
        <div className="flex items-center justify-between">
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setShowMoreMenu((v) => !v);
                setShowNewChatMenu(false);
              }}
              style={{
                backgroundColor: palette.surfaceBg,
                color: palette.primaryText,
              }}
              className="w-[32px] h-[32px] rounded-full flex items-center justify-center transition-opacity hover:opacity-85 cursor-pointer"
              title={isId ? 'Opsi Lainnya' : 'More Options'}
            >
              <MoreHorizontal className="w-[18px] h-[18px]" />
            </button>

            {showMoreMenu && (
              <div
                data-html2canvas-ignore="true"
                style={{
                  backgroundColor: palette.isLight
                    ? safeData.useCustomColors
                      ? palette.canvasBg
                      : '#FFFFFF'
                    : safeData.useCustomColors
                    ? palette.headerBg
                    : '#242424',
                  borderColor: palette.dividerColor,
                  color: palette.primaryText,
                }}
                className="absolute left-0 top-10 w-48 rounded-xl border shadow-2xl py-1.5 z-40 text-[13px]"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectMode((v) => !v);
                    setSelectedIds([]);
                    setShowMoreMenu(false);
                  }}
                  className={`w-full px-3.5 py-2 text-left flex items-center justify-between cursor-pointer ${
                    palette.isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
                  }`}
                >
                  <span>{isId ? 'Pilih Chat' : 'Select Chats'}</span>
                  <ChevronRight
                    className="w-3.5 h-3.5"
                    style={{ color: palette.secondaryText }}
                  />
                </button>
                {rawChats[0] && onChange && (
                  <button
                    type="button"
                    onClick={() => {
                      setShowMoreMenu(false);
                      setIsAddingNewChat(false);
                      setCustomGridDraft(null);
                      setEditingChat({ ...rawChats[0] });
                    }}
                    style={{ color: palette.plusBtnBg }}
                    className={`w-full px-3.5 py-2 text-left flex items-center justify-between font-medium cursor-pointer ${
                      palette.isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
                    }`}
                  >
                    <span>{isId ? 'Edit Daftar Chat' : 'Edit Chat List'}</span>
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2.5 relative">
            <button
              type="button"
              onClick={() =>
                showToast(isId ? 'Kamera WhatsApp' : 'WhatsApp Camera')
              }
              style={{
                backgroundColor: palette.surfaceBg,
                color: palette.primaryText,
                borderColor: palette.isLight
                  ? 'rgba(0, 0, 0, 0.12)'
                  : 'rgba(255, 255, 255, 0.14)',
              }}
              className="w-[32px] h-[32px] rounded-full border flex items-center justify-center transition-opacity hover:opacity-85 cursor-pointer"
              title={isId ? 'Kamera' : 'Camera'}
            >
              <FilledCameraIcon className="w-[19px] h-[19px]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setShowNewChatMenu((v) => !v);
                setShowMoreMenu(false);
              }}
              style={{
                backgroundColor: palette.plusBtnBg,
                color: palette.plusBtnIcon,
              }}
              className="w-[32px] h-[32px] rounded-full flex items-center justify-center transition-opacity hover:opacity-90 cursor-pointer shadow-sm"
              title={isId ? 'Chat Baru' : 'New Chat'}
            >
              <Plus className="w-[19px] h-[19px] stroke-[2.7]" />
            </button>

            {showNewChatMenu && (
              <div
                data-html2canvas-ignore="true"
                style={{
                  backgroundColor: palette.isLight
                    ? safeData.useCustomColors
                      ? palette.canvasBg
                      : '#FFFFFF'
                    : safeData.useCustomColors
                    ? palette.headerBg
                    : '#242424',
                  borderColor: palette.dividerColor,
                  color: palette.primaryText,
                }}
                className="absolute right-0 top-10 w-48 rounded-xl border shadow-2xl py-1.5 z-40 text-[13px]"
              >
                <button
                  type="button"
                  onClick={() => handleOpenAddChatModal(false)}
                  className={`w-full px-3.5 py-2 text-left flex items-center gap-2.5 cursor-pointer ${
                    palette.isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
                  }`}
                >
                  <UserPlus
                    className="w-4 h-4 shrink-0"
                    style={{ color: palette.plusBtnBg }}
                  />
                  <span>{isId ? 'Kontak Baru' : 'New Contact'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenAddChatModal(true)}
                  className={`w-full px-3.5 py-2 text-left flex items-center gap-2.5 cursor-pointer ${
                    palette.isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
                  }`}
                >
                  <Users
                    className="w-4 h-4 shrink-0"
                    style={{ color: palette.plusBtnBg }}
                  />
                  <span>{isId ? 'Grup Baru' : 'New Group'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenAddChatModal(false)}
                  className={`w-full px-3.5 py-2 text-left flex items-center gap-2.5 cursor-pointer ${
                    palette.isLight ? 'hover:bg-black/5' : 'hover:bg-white/10'
                  }`}
                >
                  <MessageSquarePlus
                    className="w-4 h-4 shrink-0"
                    style={{ color: palette.plusBtnBg }}
                  />
                  <span>{isId ? 'Buat Chat AU' : 'Create AU Chat'}</span>
                </button>
              </div>
            )}
          </div>
        </div>

        <h1
          className="mt-2.5 text-[32px] font-bold tracking-tight leading-[1.12]"
          style={{ color: palette.primaryText }}
        >
          <InlineEditableText
            value={rawPageTitle}
            emptyDisplay={displayPageTitle}
            placeholder={displayPageTitle}
            onSave={onChange && !isPip ? (val) => emitUpdate({ pageTitle: val, headerTitle: val }) : undefined}
            inputClassName="text-[28px] font-bold w-48"
          />
        </h1>
      </div>

      {selectMode && (
        <div
          data-html2canvas-ignore="true"
          style={{
            backgroundColor: palette.surfaceBg,
            borderColor: palette.dividerColor,
            color: palette.primaryText,
          }}
          className="mx-4 mb-2 px-3 py-2 rounded-xl border flex items-center justify-between text-[11px] shrink-0"
        >
          <span className="font-semibold">
            {selectedIds.length} {isId ? 'dipilih' : 'selected'}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleBulkAction('pin')}
              style={{ color: palette.plusBtnBg }}
              className="font-semibold hover:underline cursor-pointer"
            >
              Pin
            </button>
            <button
              type="button"
              onClick={() => handleBulkAction('read')}
              style={{ color: palette.primaryText }}
              className="opacity-85 hover:opacity-100 cursor-pointer"
            >
              {isId ? 'Dibaca' : 'Read'}
            </button>
            <button
              type="button"
              onClick={() => handleBulkAction('favorite')}
              style={{ color: palette.primaryText }}
              className="opacity-85 hover:opacity-100 cursor-pointer"
            >
              Fav
            </button>
            <button
              type="button"
              onClick={() => handleBulkAction('delete')}
              className="text-rose-500 hover:text-rose-400 cursor-pointer"
            >
              {isId ? 'Hapus' : 'Delete'}
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectMode(false);
                setSelectedIds([]);
              }}
              style={{ color: palette.secondaryText }}
              className="hover:opacity-100 ml-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. SEARCH BAR */}
      <div
        className="px-4 pb-2.5 shrink-0 transition-colors"
        style={{ backgroundColor: palette.headerBg }}
      >
        <div
          className="w-full h-[40px] rounded-full px-3.5 flex items-center gap-2.5"
          style={{ backgroundColor: palette.searchBg }}
        >
          <Search
            className="w-[17px] h-[17px] shrink-0 stroke-[2]"
            style={{ color: palette.secondaryText }}
          />
          <div className="relative flex-1 flex items-center min-w-0 h-full">
            {!searchQuery && (
              <span
                className="pointer-events-none truncate text-[15px]"
                style={{ color: palette.secondaryText }}
              >
                {displaySearchPlaceholder}
              </span>
            )}
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ color: palette.primaryText }}
              className="absolute inset-0 w-full h-full bg-transparent text-[15px] focus:outline-none"
            />
          </div>
          {searchQuery && (
            <button
              type="button"
              data-html2canvas-ignore="true"
              onClick={() => setSearchQuery('')}
              style={{ color: palette.secondaryText }}
              className="shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* 3. HORIZONTAL FILTER PILLS */}
      <div
        className="px-4 pb-2.5 flex items-center gap-2 overflow-x-auto no-scrollbar shrink-0 transition-colors"
        style={{ backgroundColor: palette.headerBg }}
      >
        {filterItems.map((f) => {
          const isActive = activeFilter === f.id;
          return (
            <button
              key={f.id}
              type="button"
              onClick={() => emitUpdate({ activeFilter: f.id })}
              style={{
                backgroundColor: isActive
                  ? palette.activeFilterBg
                  : palette.surfaceBg,
                color: isActive
                  ? palette.activeFilterText
                  : palette.secondaryText,
              }}
              className="px-3.5 py-[6px] rounded-full text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer flex items-center gap-1.5"
            >
              <span>{f.label}</span>
              {f.count !== undefined && <span>{f.count}</span>}
            </button>
          );
        })}
      </div>

      {/* 4. SCROLLABLE CHAT LIST BODY */}
      <div
        className="flex-1 overflow-y-auto no-scrollbar transition-colors"
        style={{ backgroundColor: palette.canvasBg }}
      >
        {visibleChats.length === 0 ? (
          <div className="px-6 py-16 text-center flex flex-col items-center justify-center">
            <p
              className="text-[14px] font-medium"
              style={{ color: palette.secondaryText }}
            >
              {isId ? 'Tidak ada percakapan ditemukan' : 'No conversations found'}
            </p>
          </div>
        ) : (
          visibleChats.map(({ chat, originalIdx }) => (
            <WhatsAppChatListRow
              key={chat.id}
              chat={chat}
              originalIdx={originalIdx}
              isId={isId}
              isPip={isPip}
              selectMode={selectMode}
              isSelectedForBulk={selectedIds.includes(chat.id)}
              isDragged={draggedChatId === chat.id}
              isDragTarget={dragOverChatId === chat.id && draggedChatId !== chat.id}
              canEdit={Boolean(onChange)}
              palette={palette}
              onDragStart={() => setDraggedChatId(chat.id)}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragOverChatId !== chat.id) setDragOverChatId(chat.id);
              }}
              onDragLeave={() => {
                if (dragOverChatId === chat.id) setDragOverChatId(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                handleDropChatReorder(chat.id);
              }}
              onDragEnd={() => {
                setDraggedChatId(null);
                setDragOverChatId(null);
              }}
              onClick={() => {
                if (selectMode) {
                  toggleSelectChatId(chat.id);
                  return;
                }
                if (onChange && !isPip) {
                  setIsAddingNewChat(false);
                  setCustomGridDraft(null);
                  setEditingChat({ ...chat });
                }
              }}
            />
          ))
        )}
      </div>

      {/* 5. PINNED BOTTOM NAVIGATION */}
      <WhatsAppChatListBottomNav
        activeBottomTab={activeBottomTab}
        userAvatar={safeData.userAvatar}
        callsNavBadge={callsNavBadge}
        chatsNavBadge={chatsNavBadge}
        isId={isId}
        isPip={isPip}
        canEdit={Boolean(onChange)}
        palette={palette}
        onSelectTab={(tab) => emitUpdate({ activeBottomTab: tab })}
        onUpdateUserAvatar={(url) => emitUpdate({ userAvatar: url })}
      />

      {/* 6. CHAT ITEM EDITOR MODAL */}
      {editingChat && (
        <WhatsAppChatListEditModal
          editingChat={editingChat}
          isAddingNewChat={isAddingNewChat}
          useCustomColors={safeData.useCustomColors}
          rawChats={baseChatsForMutation}
          customGridDraft={customGridDraft}
          isId={isId}
          palette={palette}
          onChangeEditingChat={setEditingChat}
          onChangeCustomGridDraft={setCustomGridDraft}
          onSave={handleSaveModalChat}
          onDelete={handleDeleteModalChat}
          onClose={() => {
            setEditingChat(null);
            setIsAddingNewChat(false);
          }}
        />
      )}
    </div>
  );
};
