import React from 'react';
import { LineChatData, LineChatMessage } from '../../../types';
import { ChatVoiceNoteSendPayload } from '../../../components/ChatVoiceNoteDrawer';
import { formatChatTime, cascadeMessageTime, AutoTimeMode } from '../../../utils/chatTimeUtils';
import { useChatBubbleDrag } from '../../../utils/useChatBubbleDrag';
import { useChatAutoScroll } from '../../../utils/useChatAutoScroll';
import { ChatBubbleAnchorRect } from '../../../components/ChatBubbleContextMenu';
import { ChatAddPayload } from '../../../components/ChatAddBottomSheet';
import { computeChatMenuAnchor } from '../../../components/ChatRichAttachments';
import { getLineCurrentTime } from '../components/chat/LineThemeHelpers';

interface UseLineChatPreviewParams {
  data: LineChatData;
  isId: boolean;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (updated: LineChatData) => void;
}

export function useLineChatPreview({
  data,
  isId,
  previewRef,
  onUpdateMessageText,
  onChange,
}: UseLineChatPreviewParams) {
  const {
    readTextLabel = 'read',
    inputText = '',
    isGroupChat = false,
    groupParticipants,
    messages = [],
  } = data || {};

  const [editingId, setEditingId] = React.useState<string | null>(null);
  const [editingText, setEditingText] = React.useState<string>('');
  const [editingTimeId, setEditingTimeId] = React.useState<string | null>(null);
  const [editingTimeValue, setEditingTimeValue] = React.useState<string>('');
  const [isSendChooserOpen, setIsSendChooserOpen] = React.useState<boolean>(false);
  const [isVoiceDrawerOpen, setIsVoiceDrawerOpen] = React.useState<boolean>(false);
  const [activeSendSide, setActiveSendSide] = React.useState<'incoming' | 'outgoing' | null>('outgoing');
  const [activeSendMember, setActiveSendMember] = React.useState<string | null>(null);
  const [draftSendTime, setDraftSendTime] = React.useState<string>(() => getLineCurrentTime());

  const groupMemberNames = React.useMemo(() => {
    if (!isGroupChat) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    const add = (raw?: string) => {
      const n = (raw || '').trim();
      if (!n) return;
      const low = n.toLowerCase();
      if (low === 'you' || low === 'me' || low === 'kamu' || low === 'saya' || low === 'aku' || seen.has(low)) return;
      seen.add(low);
      list.push(n);
    };
    (groupParticipants || '').split(',').forEach(add);
    messages.forEach((m) => {
      if (m.sender === 'incoming' && m.senderName) add(m.senderName);
    });
    return list;
  }, [isGroupChat, groupParticipants, messages]);

  const singleClickTimerRef = React.useRef<number | null>(null);
  const longPressTimerRef = React.useRef<number | null>(null);
  const longPressStartRef = React.useRef<{ x: number; y: number } | null>(null);
  const composerInputRef = React.useRef<HTMLInputElement | null>(null);
  const composerPillRef = React.useRef<HTMLDivElement | null>(null);
  const [isAddSheetOpen, setIsAddSheetOpen] = React.useState<boolean>(false);
  const [replyDraft, setReplyDraft] = React.useState<{ senderName: string; text: string } | null>(null);
  const [menuState, setMenuState] = React.useState<{ msgId: string; index: number; rect: ChatBubbleAnchorRect } | null>(null);
  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const chatScrollRef = React.useRef<HTMLDivElement | null>(null);

  const clearSingleClickTimer = () => {
    if (singleClickTimerRef.current !== null) {
      window.clearTimeout(singleClickTimerRef.current);
      singleClickTimerRef.current = null;
    }
  };

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current !== null) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    longPressStartRef.current = null;
  };

  React.useEffect(() => {
    return () => {
      clearSingleClickTimer();
      clearLongPressTimer();
    };
  }, []);

  const setMergedPreviewRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (previewRef) {
      (previewRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    }
  };

  const handleSendWithSide = (side: 'incoming' | 'outgoing', memberOverride?: string) => {
    if (!onChange || !(inputText || '').trim()) return;
    const formattedTime = formatChatTime(draftSendTime, getLineCurrentTime());
    const chosenMember = (memberOverride ?? activeSendMember)?.trim();
    const matchedPrev =
      side === 'incoming' && isGroupChat && chosenMember
        ? [...messages].reverse().find(
            (m) => m.sender === 'incoming' && (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;
    const newMsg: LineChatMessage = {
      id: 'line-msg-' + Date.now(),
      sender: side,
      type: 'text',
      text: inputText.trim(),
      time: formattedTime,
      isRead: true,
      readText: readTextLabel || 'read',
      ...(side === 'incoming' && isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
          }
        : {}),
      ...(replyDraft
        ? {
            showReplyQuote: true,
            replyToSender: replyDraft.senderName,
            replyToText: replyDraft.text,
          }
        : {}),
    };
    setActiveSendSide(side);
    setDraftSendTime(formattedTime);
    setIsSendChooserOpen(false);
    onChange({
      ...data,
      messages: [...messages, newMsg],
      inputText: '',
    });
    setReplyDraft(null);
  };

  const handleQuickSendImage = (url: string) => {
    if (!onChange || !url) return;
    const side = activeSendSide || 'outgoing';
    const formattedTime = formatChatTime(draftSendTime, getLineCurrentTime());
    const chosenMember = activeSendMember?.trim();
    const matchedPrev =
      side === 'incoming' && isGroupChat && chosenMember
        ? [...messages].reverse().find(
            (m) => m.sender === 'incoming' && (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;
    const newMsg: LineChatMessage = {
      id: 'line-msg-' + Date.now(),
      sender: side,
      type: 'image',
      imageUrl: url,
      text: '',
      time: formattedTime,
      isRead: true,
      readText: readTextLabel || 'read',
      ...(side === 'incoming' && isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
          }
        : {}),
    };
    onChange({
      ...data,
      messages: [...messages, newMsg],
    });
  };

  const handleSendVoiceNote = (payload: ChatVoiceNoteSendPayload) => {
    if (!onChange) return;
    const formattedTime = formatChatTime(payload.time, '12.00');
    const chosenMember = (payload.senderName ?? activeSendMember)?.trim();
    const matchedPrev =
      payload.side === 'incoming' && isGroupChat && chosenMember
        ? [...messages].reverse().find(
            (m) => m.sender === 'incoming' && (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;
    const newMsg: LineChatMessage = {
      id: 'line-msg-' + Date.now(),
      sender: payload.side,
      type: 'voice_note',
      voiceDuration: payload.duration || '0:12',
      time: formattedTime,
      isRead: true,
      readText: readTextLabel || 'read',
      ...(payload.side === 'incoming' && isGroupChat && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
            ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
          }
        : {}),
    };
    setActiveSendSide(payload.side);
    setDraftSendTime(formattedTime);
    onChange({
      ...data,
      messages: [...messages, newMsg],
    });
  };

  const handleSendButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!onChange || !(inputText || '').trim()) return;
    handleSendWithSide(activeSendSide || 'outgoing');
  };

  const handleSendButtonDoubleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (onChange) setIsSendChooserOpen(true);
  };

  const dragControls = useChatBubbleDrag<LineChatMessage>(
    messages,
    (reordered) => {
      if (onChange) onChange({ ...data, messages: reordered });
    },
    {
      containerRef: chatScrollRef,
      getItemSide: (m) => {
        if (!m) return null;
        if (m.sender === 'system' || m.type === 'date_divider' || m.type === 'system') {
          return 'system';
        }
        return m.sender === 'outgoing' ? 'outgoing' : 'incoming';
      },
      onDropWithSide: (fromIndex, insertIndex, targetSide, list) => {
        if (!onChange) return;
        const updated = [...list];
        const [moved] = updated.splice(fromIndex, 1);
        const isSystem =
          moved.sender === 'system' || moved.type === 'date_divider' || moved.type === 'system';
        const movedWithSide: LineChatMessage =
          targetSide && !isSystem ? { ...moved, sender: targetSide } : moved;
        updated.splice(insertIndex, 0, movedWithSide);
        onChange({ ...data, messages: updated });
      },
    }
  );

  useChatAutoScroll(chatScrollRef, messages, inputText, { editingId });

  const handleOpenBubbleMenu = (msgId: string, msgIndex: number, targetEl: HTMLElement) => {
    if (!onChange || editingId !== null) return;
    dragControls.setActiveBubbleIndex(msgIndex);
    setMenuState({
      msgId,
      index: msgIndex,
      rect: computeChatMenuAnchor(targetEl, rootRef.current),
    });
  };

  const getBubbleMenuTriggerProps = (msgId: string, msgIndex: number) => ({
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      if (editingId === null && editingTimeId === null) {
        dragControls.setActiveBubbleIndex(msgIndex);
      }
    },
    onDoubleClick: (e: React.MouseEvent<HTMLElement>) => {
      e.preventDefault();
      e.stopPropagation();
      clearSingleClickTimer();
      handleOpenBubbleMenu(msgId, msgIndex, e.currentTarget);
    },
    onTouchStart: (e: React.TouchEvent<HTMLElement>) => {
      clearSingleClickTimer();
      if (e.touches.length !== 1) {
        clearLongPressTimer();
        return;
      }
      const touch = e.touches[0];
      const targetEl = e.currentTarget;
      longPressStartRef.current = { x: touch.clientX, y: touch.clientY };
      if (longPressTimerRef.current !== null) {
        window.clearTimeout(longPressTimerRef.current);
      }
      longPressTimerRef.current = window.setTimeout(() => {
        longPressTimerRef.current = null;
        longPressStartRef.current = null;
        handleOpenBubbleMenu(msgId, msgIndex, targetEl);
      }, 420);
    },
    onTouchMove: (e: React.TouchEvent<HTMLElement>) => {
      if (!longPressStartRef.current || e.touches.length !== 1) {
        clearLongPressTimer();
        return;
      }
      const touch = e.touches[0];
      const dx = Math.abs(touch.clientX - longPressStartRef.current.x);
      const dy = Math.abs(touch.clientY - longPressStartRef.current.y);
      if (dx > 8 || dy > 8) {
        clearLongPressTimer();
      }
    },
    onTouchEnd: () => clearLongPressTimer(),
    onTouchCancel: () => clearLongPressTimer(),
  });

  const handleAddFromSheet = (payload: ChatAddPayload) => {
    if (!onChange) return;
    const nowTime = getLineCurrentTime();
    const baseId = `line-msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const sender: 'incoming' | 'outgoing' = payload.sender;
    const chosenMember = sender === 'incoming' && isGroupChat ? activeSendMember?.trim() : undefined;
    const matchedPrev =
      chosenMember
        ? [...messages].reverse().find(
            (m) => m.sender === 'incoming' && (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;
    const memberProps = chosenMember
      ? {
          senderName: chosenMember,
          ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
          ...(matchedPrev?.senderColor ? { senderColor: matchedPrev.senderColor } : {}),
        }
      : {};

    let newMsg: LineChatMessage;

    switch (payload.type) {
      case 'photo':
        newMsg = { id: baseId, sender, ...memberProps, type: 'image', imageUrl: payload.imageUrl || '', text: payload.text || '', time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'sticker':
        newMsg = { id: baseId, sender, ...memberProps, type: 'sticker', stickerUrl: payload.stickerUrl || '', text: payload.text || '', time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'voice_note':
        newMsg = { id: baseId, sender, ...memberProps, type: 'voice_note', voiceDuration: payload.voiceDuration || '0:12', time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'call':
        newMsg = { id: baseId, sender, ...memberProps, type: 'voice_call', text: payload.text || (isId ? 'Panggilan suara' : 'Voice call'), time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'video_call':
        newMsg = { id: baseId, sender, ...memberProps, type: 'video_call', text: payload.text || (isId ? 'Panggilan video' : 'Video call'), time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'missed_call':
        newMsg = { id: baseId, sender, ...memberProps, type: 'missed_voice_call', text: payload.text || (isId ? 'Panggilan Tak Terjawab' : 'Missed Call'), time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'missed_video_call':
        newMsg = { id: baseId, sender, ...memberProps, type: 'missed_video_call', text: payload.text || (isId ? 'Panggilan Video Tak Terjawab' : 'Missed Video Call'), time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'deleted':
        newMsg = { id: baseId, sender, ...memberProps, type: 'recalled', isRecalled: true, text: payload.text || '', time: nowTime, isRead: true, readText: readTextLabel || 'read' };
        break;
      case 'view_once':
        newMsg = {
          id: baseId,
          sender,
          ...memberProps,
          type: 'view_once',
          imageUrl: payload.imageUrl || '',
          viewOnceOpened: Boolean(payload.viewOnceOpened),
          text:
            payload.text ||
            (payload.viewOnceOpened
              ? isId ? 'Dibuka' : 'Opened'
              : payload.viewOnceMediaType === 'video'
              ? 'Video'
              : isId ? 'Foto' : 'Photo'),
          time: nowTime,
          isRead: true,
          readText: readTextLabel || 'read',
        };
        break;
      case 'document':
        newMsg = {
          id: baseId,
          sender,
          ...memberProps,
          type: 'document',
          fileName: payload.fileName || (isId ? 'Dokumen.pdf' : 'Document.pdf'),
          fileSize: payload.fileSize || '1.2 MB',
          fileExtension: payload.fileExtension || 'PDF',
          text: payload.text || '',
          time: nowTime,
          isRead: true,
          readText: readTextLabel || 'read',
        };
        break;
      case 'location':
        newMsg = {
          id: baseId,
          sender,
          ...memberProps,
          type: 'location',
          locationName: payload.locationName || '',
          locationAddress: payload.locationAddress || '',
          locationType: payload.locationType || 'pinned',
          locationUntil: payload.locationUntil || '',
          locationAvatar: payload.locationAvatar || '',
          time: nowTime,
          isRead: true,
          readText: readTextLabel || 'read',
        };
        break;
      case 'typing':
        newMsg = { id: baseId, sender: 'incoming', ...memberProps, type: 'typing', time: nowTime };
        break;
      case 'system':
        newMsg = { id: baseId, sender: 'system', type: 'date_divider', text: payload.text || (isId ? 'Hari ini' : 'Today'), time: '' };
        break;
      default:
        newMsg = { id: baseId, sender, ...memberProps, type: 'text', text: payload.text || '', time: nowTime, isRead: true, readText: readTextLabel || 'read' };
    }

    onChange({
      ...data,
      messages: [...messages, newMsg],
    });
  };

  const handleStartEditing = (msgId: string, currentText: string) => {
    setEditingId(msgId);
    setEditingText(currentText || '');
  };

  const handleSaveEditing = (msgId: string) => {
    if (onUpdateMessageText && editingText !== undefined) {
      onUpdateMessageText(msgId, editingText);
    } else if (onChange && messages) {
      const updatedMessages = messages.map((m, i) =>
        (m.id === msgId || String(i) === msgId) ? { ...m, text: editingText } : m
      );
      onChange({ ...data, messages: updatedMessages });
    }
    setEditingId(null);
  };

  const handleStartTimeEditing = (msgId: string, currentTime?: string) => {
    setEditingTimeId(msgId);
    setEditingTimeValue(formatChatTime(currentTime, '12.00'));
  };

  const handleSaveTimeEditing = (
    msgId: string,
    applyToAll = false,
    cascadeMode: AutoTimeMode = data.autoTimeMode || 'smart'
  ) => {
    if (!onChange || !messages) {
      setEditingTimeId(null);
      return;
    }
    const cleanTime = formatChatTime(editingTimeValue, '12.00');
    const targetIdx = messages.findIndex((m, idx) => m.id === msgId || String(idx) === msgId);
    if (targetIdx !== -1) {
      const updated = cascadeMessageTime(messages, targetIdx, cleanTime, applyToAll, cascadeMode);
      onChange({ ...data, messages: updated });
    }
    setEditingTimeId(null);
  };

  const scheduleSingleClickEdit = (msgId: string, text: string, index: number) => {
    dragControls.setActiveBubbleIndex(index);
    clearSingleClickTimer();
    singleClickTimerRef.current = window.setTimeout(() => {
      singleClickTimerRef.current = null;
      handleStartEditing(msgId, text);
    }, 220);
  };

  const handleMoveMessageUp = (index: number) => {
    if (index <= 0 || !messages || !onChange) return;
    const newMessages = [...messages];
    const temp = newMessages[index];
    newMessages[index] = newMessages[index - 1];
    newMessages[index - 1] = temp;
    onChange({ ...data, messages: newMessages });
  };

  const handleMoveMessageDown = (index: number) => {
    if (!messages || index >= messages.length - 1 || !onChange) return;
    const newMessages = [...messages];
    const temp = newMessages[index];
    newMessages[index] = newMessages[index + 1];
    newMessages[index + 1] = temp;
    onChange({ ...data, messages: newMessages });
  };

  const handleToggleMessageSide = (index: number) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const newMessages = [...messages];
    const currentMsg = newMessages[index];
    const newSender = (currentMsg.sender || 'incoming') === 'outgoing' ? 'incoming' : 'outgoing';
    newMessages[index] = { ...currentMsg, sender: newSender };
    onChange({ ...data, messages: newMessages });
  };

  const handleDeleteMessage = (index: number) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const newMessages = messages.filter((_, i) => i !== index);
    dragControls.setActiveBubbleIndex(null);
    onChange({ ...data, messages: newMessages });
  };

  return {
    editingId,
    editingText,
    setEditingText,
    editingTimeId,
    setEditingTimeId,
    editingTimeValue,
    setEditingTimeValue,
    isSendChooserOpen,
    setIsSendChooserOpen,
    isVoiceDrawerOpen,
    setIsVoiceDrawerOpen,
    activeSendSide,
    setActiveSendSide,
    activeSendMember,
    setActiveSendMember,
    draftSendTime,
    setDraftSendTime,
    groupMemberNames,
    composerInputRef,
    composerPillRef,
    isAddSheetOpen,
    setIsAddSheetOpen,
    replyDraft,
    setReplyDraft,
    menuState,
    setMenuState,
    chatScrollRef,
    clearSingleClickTimer,
    setMergedPreviewRef,
    handleSendWithSide,
    handleQuickSendImage,
    handleSendVoiceNote,
    handleSendButtonClick,
    handleSendButtonDoubleClick,
    dragControls,
    getBubbleMenuTriggerProps,
    handleAddFromSheet,
    handleStartEditing,
    handleSaveEditing,
    handleStartTimeEditing,
    handleSaveTimeEditing,
    scheduleSingleClickEdit,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleDeleteMessage,
  };
}
