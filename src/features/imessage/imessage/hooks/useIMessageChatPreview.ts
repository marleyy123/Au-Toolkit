import React, { useEffect, useMemo, useRef, useState } from 'react';
import { IMessageChatData, IMessageItem, IMessagePhotoLayout } from '../../../../types';
import { formatChatTime } from '../../../../utils/chatTimeUtils';
import { useChatBubbleDrag } from '../../../../utils/useChatBubbleDrag';
import { useChatAutoScroll } from '../../../../utils/useChatAutoScroll';
import { createSafeObjectURL, isBlobUrl, revokeSafeObjectURL } from '../../../../utils/imageManager';
import { registerOriginalImage } from '../../../../utils/imageRegistry';
import { ChatBubbleAnchorRect } from '../../../../components/ChatBubbleContextMenu';
import { ChatAddPayload } from '../../../../components/ChatAddBottomSheet';
import { computeChatMenuAnchor } from '../../../../components/ChatRichAttachments';

interface UseIMessageChatPreviewParams {
  data: IMessageChatData;
  isId: boolean;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (updated: IMessageChatData) => void;
}

export function useIMessageChatPreview({
  data,
  isId,
  previewRef,
  onUpdateMessageText,
  onChange,
}: UseIMessageChatPreviewParams) {
  const {
    chatType = 'direct',
    imageSize = 235,
    messageText = '',
    composerPhotoLayout = 'grid',
    composerImageSize,
  } = (data || {}) as IMessageChatData;
  const messages = Array.isArray(data?.messages) ? data.messages : [];

  const rootRef = useRef<HTMLDivElement>(null);
  const setMergedPreviewRef = (node: HTMLDivElement | null) => {
    rootRef.current = node;
    if (previewRef) {
      (previewRef as React.MutableRefObject<HTMLDivElement | null>).current = node;
    }
  };
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const composerFileInputRef = useRef<HTMLInputElement>(null);
  const composerInputRef = useRef<HTMLInputElement>(null);
  const composerRowRef = useRef<HTMLDivElement>(null);
  const latestDataRef = useRef(data);
  latestDataRef.current = data;

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [isComposerFocused, setIsComposerFocused] = useState(false);
  const [isSendChooserOpen, setIsSendChooserOpen] = useState(false);
  const [activeSendSide, setActiveSendSide] = useState<'incoming' | 'outgoing' | null>(() =>
    (data as any)?.composerSendAs === 'them' ? 'incoming' : 'outgoing'
  );
  const [activeSendMember, setActiveSendMember] = useState<string | null>(null);
  const [draftSendTime, setDraftSendTime] = useState<string>('12.00');

  const groupMemberNames = useMemo(() => {
    if (chatType !== 'group') return [];
    const seen = new Set<string>();
    const list: string[] = [];
    const rawCsv = typeof (data as any)?.groupMembers === 'string' ? (data as any).groupMembers : '';
    rawCsv.split(',').forEach((part: string) => {
      const n = part.trim();
      if (!n) return;
      const low = n.toLowerCase();
      if (low === 'you' || low === 'me' || low === 'kamu' || low === 'saya' || low === 'aku' || seen.has(low)) return;
      seen.add(low);
      list.push(n);
    });
    messages.forEach((m) => {
      if (!m || m.sender !== 'them' || !m.senderName) return;
      const n = m.senderName.trim();
      if (!n) return;
      const low = n.toLowerCase();
      if (low === 'you' || low === 'me' || low === 'kamu' || low === 'saya' || low === 'aku' || seen.has(low)) return;
      seen.add(low);
      list.push(n);
    });
    return list;
  }, [chatType, (data as any)?.groupMembers, messages]);

  const sendClickTimerRef = useRef<number | null>(null);
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);
  const [isVoiceDrawerOpen, setIsVoiceDrawerOpen] = useState(false);
  const [replyDraft, setReplyDraft] = useState<{ senderName: string; text: string } | null>(null);
  const [menuState, setMenuState] = useState<{
    msgId: string;
    index: number;
    rect: ChatBubbleAnchorRect;
    bubbleEl: HTMLElement | null;
  } | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressStartRef = useRef<{ x: number; y: number } | null>(null);
  const singleClickTimerRef = useRef<number | null>(null);
  const [cropQueue, setCropQueue] = useState<
    Array<{ id: string; src: string; tempBlobUrl?: string | null; replaceIndex?: number }>
  >([]);

  const clearSingleClickTimer = () => {
    if (singleClickTimerRef.current) {
      window.clearTimeout(singleClickTimerRef.current);
      singleClickTimerRef.current = null;
    }
  };

  const clearLongPressTimer = () => {
    if (longPressTimerRef.current) {
      window.clearTimeout(longPressTimerRef.current);
      longPressTimerRef.current = null;
    }
    longPressStartRef.current = null;
  };

  useEffect(() => {
    return () => {
      if (sendClickTimerRef.current) window.clearTimeout(sendClickTimerRef.current);
      if (singleClickTimerRef.current) window.clearTimeout(singleClickTimerRef.current);
      if (longPressTimerRef.current) window.clearTimeout(longPressTimerRef.current);
      setCropQueue((prev) => {
        prev.forEach((item) => {
          if (item.tempBlobUrl && isBlobUrl(item.tempBlobUrl)) {
            revokeSafeObjectURL(item.tempBlobUrl);
          }
        });
        return [];
      });
    };
  }, []);

  useChatAutoScroll(chatContainerRef, messages, messageText, { editingId });

  const handleStartEdit = (msg: IMessageItem) => {
    setEditingId(msg.id);
    setEditingText(msg.text || msg.dateText || '');
  };

  const handleSaveEdit = (msgId: string) => {
    if (editingId !== msgId) return;
    const isDateHeader = msgId.startsWith('date-');
    const actualId = isDateHeader ? msgId.replace('date-', '') : msgId;
    if (onUpdateMessageText) {
      onUpdateMessageText(actualId, editingText);
    } else if (onChange) {
      const updated = messages.map((m) => {
        if (m.id === actualId) {
          if (isDateHeader || m.type === 'date') return { ...m, dateText: editingText };
          return { ...m, text: editingText };
        }
        return m;
      });
      onChange({ ...data, messages: updated });
    }
    setEditingId(null);
  };

  const dragControls = useChatBubbleDrag<IMessageItem>(
    messages,
    (reordered) => {
      if (onChange) onChange({ ...data, messages: reordered });
    },
    {
      containerRef: chatContainerRef,
      getItemSide: (m) => {
        if (!m) return null;
        if (m.type === 'date') return 'system';
        return m.sender === 'me' ? 'outgoing' : 'incoming';
      },
      onDropWithSide: (fromIndex, insertIndex, targetSide, list) => {
        if (!onChange) return;
        const updated = [...list];
        const [moved] = updated.splice(fromIndex, 1);
        const mappedSender: 'me' | 'them' | undefined =
          targetSide === 'outgoing' ? 'me' : targetSide === 'incoming' ? 'them' : undefined;
        const movedWithSide: IMessageItem =
          mappedSender && moved.type !== 'date'
            ? { ...moved, sender: mappedSender }
            : moved;
        updated.splice(insertIndex, 0, movedWithSide);
        onChange({ ...data, messages: updated });
      },
    }
  );

  const handleMoveMessageUp = (index: number) => {
    if (index <= 0 || !messages || !onChange) return;
    const updated = [...messages];
    const temp = updated[index];
    updated[index] = updated[index - 1];
    updated[index - 1] = temp;
    onChange({ ...data, messages: updated });
  };

  const handleMoveMessageDown = (index: number) => {
    if (!messages || index >= messages.length - 1 || !onChange) return;
    const updated = [...messages];
    const temp = updated[index];
    updated[index] = updated[index + 1];
    updated[index + 1] = temp;
    onChange({ ...data, messages: updated });
  };

  const handleToggleMessageSide = (index: number) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const updated = [...messages];
    const current = updated[index];
    updated[index] = {
      ...current,
      sender: current.sender === 'me' ? 'them' : 'me',
    };
    onChange({ ...data, messages: updated });
  };

  const handleDeleteMessage = (index: number) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const updated = [...messages];
    updated.splice(index, 1);
    dragControls.setActiveBubbleIndex(null);
    onChange({ ...data, messages: updated });
  };

  const handleChangePhotoLayout = (index: number, layout: IMessagePhotoLayout) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const updated = [...messages];
    updated[index] = { ...updated[index], photoLayout: layout };
    onChange({ ...data, messages: updated });
  };

  const handleAdjustMessageImageSize = (index: number, delta: number) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const updated = [...messages];
    const currentSize = Math.min(310, Math.max(80, Number(updated[index].imageSize ?? imageSize ?? 235)));
    const nextSize = Math.min(310, Math.max(80, currentSize + delta));
    updated[index] = { ...updated[index], imageSize: nextSize };
    onChange({ ...data, messages: updated });
  };

  const handleQuickAddMessage = (sender: 'me' | 'them') => {
    if (!onChange) return;
    const newId = `imsg-${Date.now()}`;
    const lastIncoming =
      sender === 'them' && chatType === 'group'
        ? [...messages].reverse().find((m) => m.sender === 'them' && m.senderName)
        : undefined;
    const newMsg: IMessageItem = {
      id: newId,
      sender,
      type: 'text',
      text: isId ? 'Ketik pesan...' : 'Type a message...',
      senderName: sender === 'them' && chatType === 'group' ? lastIncoming?.senderName : undefined,
      senderAvatar: sender === 'them' && chatType === 'group' ? lastIncoming?.senderAvatar : undefined,
    };
    const nextMessages = [...messages, newMsg];
    onChange({ ...data, messages: nextMessages });
    dragControls.setActiveBubbleIndex(nextMessages.length - 1);
    setEditingId(newId);
    setEditingText(isId ? 'Ketik pesan...' : 'Type a message...');
  };

  const getStagedImagesFrom = (d?: IMessageChatData) =>
    (d?.composerImages && d.composerImages.length > 0
      ? d.composerImages
      : d?.composerImage && d.composerImage.trim() !== ''
      ? [d.composerImage]
      : []
    ).filter((u) => u && u.trim() !== '');

  const stagedImages = getStagedImagesFrom(data);

  const handleComposerFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (!fileList || fileList.length === 0 || !onChange) return;
    const files = Array.from(fileList);
    e.target.value = '';

    const queued = files
      .map((file, i) => {
        const instantUrl = createSafeObjectURL(file);
        if (!instantUrl) return null;
        registerOriginalImage(instantUrl, file);
        return {
          id: `imsg-prev-crop-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 7)}`,
          src: instantUrl,
          tempBlobUrl: instantUrl,
        };
      })
      .filter((x): x is { id: string; src: string; tempBlobUrl: string } => Boolean(x));

    if (queued.length > 0) {
      setCropQueue((prev) => [...prev, ...queued]);
    }
  };

  const handleAdjustComposerPhoto = (idx: number, imgUrl: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!imgUrl || !onChange) return;
    setCropQueue((prev) => [
      ...prev,
      {
        id: `imsg-prev-adjust-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        src: imgUrl,
        tempBlobUrl: null,
        replaceIndex: idx,
      },
    ]);
  };

  const handleApplyPreviewCrop = (croppedUrl: string, sessionId?: string) => {
    const current = cropQueue[0];
    if (!current || (sessionId && current.id !== sessionId) || !onChange) return;

    if (current.tempBlobUrl && isBlobUrl(current.tempBlobUrl)) {
      revokeSafeObjectURL(current.tempBlobUrl);
    }

    registerOriginalImage(croppedUrl, croppedUrl);
    const latest = latestDataRef.current;
    const currentStaged = getStagedImagesFrom(latest);
    const nextImages =
      current.replaceIndex !== undefined &&
      current.replaceIndex >= 0 &&
      current.replaceIndex < currentStaged.length
        ? currentStaged.map((img, i) => (i === current.replaceIndex ? croppedUrl : img))
        : [...currentStaged, croppedUrl];

    onChange({
      ...latest,
      composerImages: nextImages,
      composerImage: nextImages[0] || '',
    });

    setCropQueue((prev) => prev.slice(1));
  };

  const handleCancelPreviewCrop = () => {
    cropQueue.forEach((item) => {
      if (item.tempBlobUrl && isBlobUrl(item.tempBlobUrl)) {
        revokeSafeObjectURL(item.tempBlobUrl);
      }
    });
    setCropQueue([]);
  };

  const handleRemoveComposerImage = (removeIdx: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!onChange) return;
    const nextImages = stagedImages.filter((_, idx) => idx !== removeIdx);
    onChange({
      ...data,
      composerImages: nextImages,
      composerImage: nextImages[0] || '',
    });
  };

  const handleSendWithSide = (side: 'me' | 'them', memberOverride?: string) => {
    if (!onChange) return;
    const cleanText = (messageText || '').trim();
    const hasImgs = stagedImages.length > 0;
    if (!cleanText && !hasImgs) return;

    const chosenMember = (memberOverride ?? activeSendMember)?.trim();
    const matchedPrev =
      side === 'them' && chatType === 'group' && chosenMember
        ? [...messages].reverse().find(
            (m) => m.sender === 'them' && (m.senderName || '').trim().toLowerCase() === chosenMember.toLowerCase()
          )
        : undefined;

    const formattedTime = formatChatTime(draftSendTime, '12.00');
    const newMsg: IMessageItem = {
      id: `imsg-${Date.now()}`,
      sender: side,
      type: hasImgs ? (stagedImages.length > 1 ? 'grid' : 'image') : 'text',
      text: cleanText || undefined,
      images: hasImgs ? stagedImages : undefined,
      photoLayout: hasImgs && stagedImages.length > 1 ? composerPhotoLayout : undefined,
      imageSize: hasImgs ? (composerImageSize ?? imageSize) : undefined,
      hasImages: hasImgs,
      ...(formattedTime ? { time: formattedTime } : {}),
      ...(side === 'them' && chatType === 'group' && chosenMember
        ? {
            senderName: chosenMember,
            ...(matchedPrev?.senderAvatar ? { senderAvatar: matchedPrev.senderAvatar } : {}),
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

    setActiveSendSide(side === 'me' ? 'outgoing' : 'incoming');
    setDraftSendTime(formattedTime);
    onChange({
      ...data,
      messages: [...messages, newMsg],
      composerImages: [],
      composerImage: '',
      messageText: '',
    });
    setIsComposerFocused(false);
    setIsSendChooserOpen(false);
    setReplyDraft(null);
  };

  const handleOpenBubbleMenu = (msgId: string, msgIndex: number, targetEl: HTMLElement) => {
    if (!onChange || editingId !== null) return;
    const bubbleBox =
      (targetEl.matches('[data-imessage-bubble-box="true"]')
        ? targetEl
        : (targetEl.querySelector('[data-imessage-bubble-box="true"]') as HTMLElement | null)) || targetEl;
    if (chatContainerRef.current) {
      const sRect = chatContainerRef.current.getBoundingClientRect();
      const bRect = bubbleBox.getBoundingClientRect();
      if (bRect.bottom < sRect.top + 4 || bRect.top > sRect.bottom - 4) {
        try {
          bubbleBox.scrollIntoView({ behavior: 'auto', block: 'nearest' });
        } catch {}
      }
    }
    dragControls.setActiveBubbleIndex(msgIndex);
    setMenuState({
      msgId,
      index: msgIndex,
      rect: computeChatMenuAnchor(bubbleBox, rootRef.current),
      bubbleEl: bubbleBox,
    });
  };

  const getBubbleMenuTriggerProps = (msgId: string, msgIndex: number) => ({
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      if (editingId === null) {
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
      if (longPressTimerRef.current) window.clearTimeout(longPressTimerRef.current);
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
    const baseId = `imsg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const sender: 'me' | 'them' = payload.sender === 'incoming' ? 'them' : 'me';
    let newMsg: IMessageItem;

    switch (payload.type) {
      case 'photo':
        newMsg = {
          id: baseId,
          sender,
          type: 'image',
          images: payload.imageUrl ? [payload.imageUrl] : [],
          hasImages: Boolean(payload.imageUrl),
          text: payload.text || undefined,
        };
        break;
      case 'sticker':
        newMsg = {
          id: baseId,
          sender,
          type: 'sticker',
          stickerUrl: payload.stickerUrl || '',
          text: payload.text || '',
        };
        break;
      case 'voice_note':
        newMsg = {
          id: baseId,
          sender,
          type: 'voice_note',
          voiceDuration: payload.voiceDuration || '0:12',
        };
        break;
      case 'call':
        newMsg = { id: baseId, sender, type: 'call', text: payload.text || (isId ? 'Panggilan suara' : 'Voice call') };
        break;
      case 'video_call':
        newMsg = { id: baseId, sender, type: 'video_call', text: payload.text || (isId ? 'Panggilan video' : 'Video call') };
        break;
      case 'missed_call':
        newMsg = { id: baseId, sender, type: 'missed_call', text: payload.text || (isId ? 'Panggilan suara tak terjawab' : 'Missed voice call') };
        break;
      case 'missed_video_call':
        newMsg = { id: baseId, sender, type: 'missed_video_call', text: payload.text || (isId ? 'Panggilan video tak terjawab' : 'Missed video call') };
        break;
      case 'deleted':
        newMsg = {
          id: baseId,
          sender,
          type: 'deleted',
          text:
            payload.text ||
            (sender === 'me'
              ? 'You unsent a message'
              : `${data.contactName?.trim() || 'User'} unsent a message`),
        };
        break;
      case 'view_once':
        newMsg = {
          id: baseId,
          sender,
          type: 'view_once',
          images: payload.imageUrl ? [payload.imageUrl] : undefined,
          viewOnceOpened: Boolean(payload.viewOnceOpened),
          text:
            payload.text ||
            (payload.viewOnceOpened
              ? isId ? 'Dibuka' : 'Opened'
              : payload.viewOnceMediaType === 'video'
              ? 'Video'
              : isId ? 'Foto' : 'Photo'),
        };
        break;
      case 'document':
        newMsg = {
          id: baseId,
          sender,
          type: 'document',
          fileName: payload.fileName || (isId ? 'Dokumen.pdf' : 'Document.pdf'),
          fileSize: payload.fileSize || '1.2 MB',
          fileExtension: payload.fileExtension || 'PDF',
          text: payload.text || undefined,
        };
        break;
      case 'location':
        newMsg = {
          id: baseId,
          sender,
          type: 'location',
          locationName: payload.locationName || '',
          locationAddress: payload.locationAddress || '',
          locationType: payload.locationType || 'pinned',
          locationUntil: payload.locationUntil || '',
          locationAvatar: payload.locationAvatar || '',
        };
        break;
      case 'typing':
        newMsg = { id: baseId, sender: 'them', type: 'typing' };
        break;
      case 'system':
        newMsg = { id: baseId, sender: 'them', type: 'date', dateText: payload.text || (isId ? 'Hari ini 11.24' : 'Today 11:24 AM') };
        break;
      default:
        newMsg = { id: baseId, sender, type: 'text', text: payload.text || '' };
    }

    onChange({
      ...data,
      messages: [...messages, newMsg],
    });
  };

  const handleTriggerSendChooser = (e?: React.MouseEvent | React.FormEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!onChange) return;
    const cleanText = (messageText || '').trim();
    const hasImgs = stagedImages.length > 0;
    if (!cleanText && !hasImgs) return;
    const effectiveSide = activeSendSide || ((data as any)?.composerSendAs === 'them' ? 'incoming' : 'outgoing');
    handleSendWithSide(effectiveSide === 'outgoing' ? 'me' : 'them');
  };

  const handleSendButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!onChange) return;
    const cleanText = (messageText || '').trim();
    const hasImgs = stagedImages.length > 0;
    if (!cleanText && !hasImgs) {
      setIsSendChooserOpen((prev) => !prev);
      return;
    }
    if (sendClickTimerRef.current) {
      window.clearTimeout(sendClickTimerRef.current);
      sendClickTimerRef.current = null;
    }
    const effectiveSide = activeSendSide || ((data as any)?.composerSendAs === 'them' ? 'incoming' : 'outgoing');
    handleSendWithSide(effectiveSide === 'outgoing' ? 'me' : 'them');
  };

  const handleSendButtonDoubleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (sendClickTimerRef.current) {
      window.clearTimeout(sendClickTimerRef.current);
      sendClickTimerRef.current = null;
    }
    if (onChange) setIsSendChooserOpen(true);
  };

  return {
    messages,
    setMergedPreviewRef,
    chatContainerRef,
    composerFileInputRef,
    composerInputRef,
    composerRowRef,
    editingId,
    setEditingId,
    editingText,
    setEditingText,
    isComposerFocused,
    setIsComposerFocused,
    isSendChooserOpen,
    setIsSendChooserOpen,
    activeSendSide,
    setActiveSendSide,
    activeSendMember,
    setActiveSendMember,
    draftSendTime,
    setDraftSendTime,
    groupMemberNames,
    isAddSheetOpen,
    setIsAddSheetOpen,
    isVoiceDrawerOpen,
    setIsVoiceDrawerOpen,
    replyDraft,
    setReplyDraft,
    menuState,
    setMenuState,
    cropQueue,
    clearSingleClickTimer,
    singleClickTimerRef,
    dragControls,
    stagedImages,
    handleStartEdit,
    handleSaveEdit,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleDeleteMessage,
    handleChangePhotoLayout,
    handleAdjustMessageImageSize,
    handleQuickAddMessage,
    handleComposerFileChange,
    handleAdjustComposerPhoto,
    handleApplyPreviewCrop,
    handleCancelPreviewCrop,
    handleRemoveComposerImage,
    handleSendWithSide,
    handleOpenBubbleMenu,
    getBubbleMenuTriggerProps,
    handleAddFromSheet,
    handleTriggerSendChooser,
    handleSendButtonClick,
    handleSendButtonDoubleClick,
  };
}
