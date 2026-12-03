import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Layers, LayoutGrid, Rows3 } from 'lucide-react';
import { IMessageChatData, IMessageItem, IMessagePhotoLayout, IMessageTapback } from '../../types';
import { ChatScrollNavigator } from '../../components/ChatScrollNavigator';
import { formatChatTime } from '../../utils/chatTimeUtils';
import { ImageCropperModal } from '../../components/ImageCropperModal';
import { useChatBubbleDrag } from '../../utils/useChatBubbleDrag';
import { useChatAutoScroll } from '../../utils/useChatAutoScroll';
import { ChatDragSideIndicator } from '../../components/ChatDragSideIndicator';
import { createSafeObjectURL, isBlobUrl, revokeSafeObjectURL } from '../../utils/imageManager';
import { registerOriginalImage } from '../../utils/imageRegistry';
import { ChatBubbleAnchorRect } from '../../components/ChatBubbleContextMenu';
import { IMessageBubbleContextMenu } from './IMessageBubbleContextMenu';
import { ChatAddBottomSheet, ChatAddPayload } from '../../components/ChatAddBottomSheet';
import { ChatReplyDraftBanner, computeChatMenuAnchor } from '../../components/ChatRichAttachments';
import { useLanguage } from '../../context/LanguageContext';
import { isLightColor } from './imessage/IMessagePreviewHelpers';
import { IMessageHeader } from './imessage/IMessageHeader';
import { IMessageMessageRow } from './imessage/IMessageMessageRow';
import { IMessageComposerBar } from './imessage/IMessageComposerBar';

interface Props {
  data: IMessageChatData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (updated: IMessageChatData) => void;
}

export const IMessageChatPreview: React.FC<Props> = ({
  data,
  previewRef,
  onUpdateMessageText,
  onChange,
}) => {
  const { isId } = useLanguage();
  const {
    chatType = 'direct',
    contactName = '',
    showHeader = true,
    theme = 'light',
    uiStyle = 'ios26-glass',
    aspectRatio = '4:5',
    chatBackground = '',
    chatWallpaperUrl = '',
    wallpaperBlur = 22,
    wallpaperDim = 45,
    accentColor = '#007AFF',
    isGlassBubble = true,
    useCustomColors = false,
    senderBubbleColor: customSenderColor,
    receiverBubbleColor: customReceiverColor,
    senderTextColor: customSenderTextColor,
    receiverTextColor: customReceiverTextColor,
    textSize = 15,
    imageSize = 235,
    bubbleMaxWidth,
    bubbleSpacing = 12,
    sameSenderGap,
    differentSenderGap,
    bubbleRoundness = 20,
    showInputBar = true,
    messageText = '',
    composerPhotoLayout = 'grid',
    composerImageSize,
    composerRightIcon = 'auto',
    messages = [],
  } = (data || {}) as IMessageChatData;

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
  const [activeSendSide, setActiveSendSide] = useState<'incoming' | 'outgoing' | null>(null);
  const [activeSendMember, setActiveSendMember] = useState<string | null>(null);
  const [draftSendTime, setDraftSendTime] = useState<string>('12.00');
  const groupMemberNames = React.useMemo(() => {
    if (chatType !== 'group') return [];
    const seen = new Set<string>();
    const list: string[] = [];
    messages.forEach((m) => {
      if (m.sender !== 'them' || !m.senderName) return;
      const n = m.senderName.trim();
      if (!n) return;
      const low = n.toLowerCase();
      if (low === 'you' || low === 'me' || low === 'kamu' || low === 'saya' || low === 'aku' || seen.has(low)) return;
      seen.add(low);
      list.push(n);
    });
    return list;
  }, [chatType, messages]);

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

  const isDark = theme === 'dark';
  const isLiquidGlass = uiStyle !== 'classic';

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
    updated[index] = {
      ...updated[index],
      photoLayout: layout,
    };
    onChange({ ...data, messages: updated });
  };

  const handleAdjustMessageImageSize = (index: number, delta: number) => {
    if (!messages || index < 0 || index >= messages.length || !onChange) return;
    const updated = [...messages];
    const currentSize = Math.min(310, Math.max(80, Number(updated[index].imageSize ?? imageSize ?? 235)));
    const nextSize = Math.min(310, Math.max(80, currentSize + delta));
    updated[index] = {
      ...updated[index],
      imageSize: nextSize,
    };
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

    const newMsg: IMessageItem = {
      id: `imsg-${Date.now()}`,
      sender: side,
      type: hasImgs ? (stagedImages.length > 1 ? 'grid' : 'image') : 'text',
      text: cleanText || undefined,
      images: hasImgs ? stagedImages : undefined,
      photoLayout: hasImgs && stagedImages.length > 1 ? composerPhotoLayout : undefined,
      imageSize: hasImgs ? (composerImageSize ?? imageSize) : undefined,
      hasImages: hasImgs,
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
    setDraftSendTime((cur) => formatChatTime(cur, '12.00'));
    onChange({
      ...data,
      messages: [...messages, newMsg],
      composerImages: [],
      composerImage: '',
      messageText: '',
    });
    setIsComposerFocused(false);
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
        newMsg = { id: baseId, sender, type: 'deleted', text: payload.text || (isId ? 'Pesan ini ditarik' : 'This message was unsent') };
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
    if (activeSendSide) {
      handleSendWithSide(activeSendSide === 'outgoing' ? 'me' : 'them');
    } else {
      setIsSendChooserOpen(true);
    }
  };

  const handleSendButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!onChange) return;
    const cleanText = (messageText || '').trim();
    const hasImgs = stagedImages.length > 0;
    if (!cleanText && !hasImgs) return;
    if (sendClickTimerRef.current) {
      window.clearTimeout(sendClickTimerRef.current);
      sendClickTimerRef.current = null;
    }
    sendClickTimerRef.current = window.setTimeout(() => {
      sendClickTimerRef.current = null;
      if (activeSendSide) {
        handleSendWithSide(activeSendSide === 'outgoing' ? 'me' : 'them');
      } else {
        setIsSendChooserOpen(true);
      }
    }, 210);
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

  const baseSolidBg =
    useCustomColors && chatBackground
      ? chatBackground
      : isDark
      ? '#0E0E10'
      : '#FFFFFF';

  const currentAccent = useCustomColors && accentColor ? accentColor : '#007AFF';
  const isLightAccent = isLightColor(currentAccent);
  const sendButtonArrowColor = isLightAccent ? '#18181B' : '#FFFFFF';
  const defaultSenderBg = '#007AFF';
  const defaultReceiverBg = isDark
    ? isLiquidGlass
      ? 'rgba(46, 46, 48, 0.74)'
      : '#262629'
    : isLiquidGlass
    ? 'rgba(233, 233, 235, 0.88)'
    : '#E9E9EB';
  const defaultSenderText = '#FFFFFF';
  const defaultReceiverText = isDark ? '#FFFFFF' : '#000000';

  const senderBubbleColor =
    useCustomColors && customSenderColor ? customSenderColor : defaultSenderBg;
  const receiverBubbleColor =
    useCustomColors && customReceiverColor ? customReceiverColor : defaultReceiverBg;
  const senderTextColor =
    useCustomColors && customSenderTextColor ? customSenderTextColor : defaultSenderText;
  const receiverTextColor =
    useCustomColors && customReceiverTextColor ? customReceiverTextColor : defaultReceiverText;

  const aspectClass =
    aspectRatio === '1:1'
      ? 'aspect-square'
      : aspectRatio === '9:16'
      ? 'aspect-[9/16]'
      : aspectRatio === '4:5'
      ? 'aspect-[4/5]'
      : 'aspect-[3/4]';

  const hasWallpaper = Boolean(chatWallpaperUrl && chatWallpaperUrl.trim() !== '');
  const clampedTextSize = Math.min(20, Math.max(12, Number(textSize) || 15));
  const clampedDiffGap = Math.min(28, Math.max(2, Number(differentSenderGap ?? bubbleSpacing ?? 12)));
  const clampedSameGap = Math.min(
    16,
    Math.max(0, Number(sameSenderGap ?? Math.max(2, Math.round(clampedDiffGap * 0.25))))
  );
  const clampedRoundness = Math.min(26, Math.max(6, Number(bubbleRoundness ?? 20)));
  const clampedTightCorner = Math.max(4, Math.round(clampedRoundness * 0.35));
  const clampedBlur = Math.min(48, Math.max(0, Number(wallpaperBlur ?? 22)));
  const clampedDim = Math.min(90, Math.max(0, Number(wallpaperDim ?? 45)));

  const displayUsername = contactName && contactName.trim() ? contactName : (isId ? 'Nama' : 'Name');
  const hasComposerImage = stagedImages.length > 0;
  const hasComposerText = Boolean(messageText && messageText.trim() !== '');
  const showRightMusicIcon = composerRightIcon === 'music';
  const showRightMicIcon =
    composerRightIcon === 'mic' ||
    (composerRightIcon !== 'send' &&
      composerRightIcon !== 'music' &&
      isLiquidGlass &&
      !hasComposerImage &&
      !hasComposerText);

  return (
    <div
      ref={setMergedPreviewRef}
      id="export-imessage-chat"
      data-au-orig-id="export-imessage-chat"
      className={`w-[375px] min-w-[375px] max-w-[375px] ${aspectClass} mx-auto relative flex flex-col justify-between select-none overflow-hidden transition-colors`}
      style={{
        backgroundColor: baseSolidBg,
        color: isDark ? '#FFFFFF' : '#000000',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", Arial, sans-serif',
      }}
    >
      {/* BACKGROUND LAYER */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
        {hasWallpaper ? (
          <>
            <img
              src={chatWallpaperUrl}
              alt="iMessage Wallpaper"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                filter: clampedBlur > 0 ? `blur(${clampedBlur}px)` : undefined,
                transform: clampedBlur > 0 ? 'scale(1.12)' : undefined,
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                backgroundColor: isDark
                  ? `rgba(8, 8, 10, ${clampedDim / 100})`
                  : `rgba(255, 255, 255, ${clampedDim / 100})`,
              }}
            />
          </>
        ) : useCustomColors && chatBackground ? (
          <div className="absolute inset-0" style={{ backgroundColor: chatBackground }} />
        ) : isDark ? (
          <>
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(160deg, #161514 0%, #0d0d0f 48%, #151412 100%)',
              }}
            />
            <div
              className="absolute -top-12 left-1/2 -translate-x-1/2 w-[360px] h-[250px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(110, 86, 62, 0.20) 0%, rgba(56, 46, 38, 0.08) 48%, transparent 72%)',
              }}
            />
            <div
              className="absolute top-[34%] -right-20 w-[290px] h-[290px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(92, 82, 72, 0.18) 0%, rgba(45, 42, 40, 0.06) 52%, transparent 74%)',
              }}
            />
            <div
              className="absolute bottom-[12%] -left-16 w-[280px] h-[260px] rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(72, 66, 60, 0.16) 0%, transparent 70%)',
              }}
            />
          </>
        ) : (
          <div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(180deg, #FBFBFD 0%, #FFFFFF 48%, #F4F5F8 100%)',
            }}
          />
        )}
      </div>

      {/* 1. TOP NAVIGATION BAR */}
      {showHeader !== false && (
        <IMessageHeader
          data={data}
          isLiquidGlass={isLiquidGlass}
          isDark={isDark}
          isId={isId}
          currentAccent={currentAccent}
          displayUsername={displayUsername}
          onChange={onChange}
        />
      )}

      {/* 2. CONVERSATION AREA */}
      <div className="relative flex-1 min-h-0 w-full flex flex-col">
        <div
          ref={chatContainerRef}
          data-chat-scroll="true"
          data-lockscreen-scroll="true"
          data-no-swipe="true"
          onClick={() => dragControls.setActiveBubbleIndex(null)}
          onDragOver={dragControls.handleContainerDragOver}
          onDrop={dragControls.handleContainerDrop}
          className="no-drag flex-1 min-h-0 w-full overflow-y-auto overflow-x-hidden px-3 pt-1 pb-2 no-scrollbar relative z-10 group/chat touch-pan-y"
        >
          <ChatDragSideIndicator side={dragControls.dragTargetSide} isId={isId} />
          <div className="min-h-full flex flex-col justify-start pt-2">
            {messages && messages.length > 0 ? (
              messages.map((msg, idx) => (
                <IMessageMessageRow
                  key={msg.id || idx}
                  msg={msg}
                  idx={idx}
                  messages={messages}
                  data={data}
                  isDark={isDark}
                  isId={isId}
                  isLiquidGlass={isLiquidGlass}
                  isGlassBubble={isGlassBubble}
                  currentAccent={currentAccent}
                  senderBubbleColor={senderBubbleColor}
                  receiverBubbleColor={receiverBubbleColor}
                  senderTextColor={senderTextColor}
                  receiverTextColor={receiverTextColor}
                  clampedTextSize={clampedTextSize}
                  clampedDiffGap={clampedDiffGap}
                  clampedSameGap={clampedSameGap}
                  clampedRoundness={clampedRoundness}
                  clampedTightCorner={clampedTightCorner}
                  imageSize={imageSize}
                  bubbleMaxWidth={bubbleMaxWidth}
                  editingId={editingId}
                  editingText={editingText}
                  setEditingId={setEditingId}
                  setEditingText={setEditingText}
                  handleStartEdit={handleStartEdit}
                  handleSaveEdit={handleSaveEdit}
                  clearSingleClickTimer={clearSingleClickTimer}
                  singleClickTimerRef={singleClickTimerRef}
                  menuOpen={Boolean(menuState)}
                  onOpenBubbleMenu={handleOpenBubbleMenu}
                  getBubbleMenuTriggerProps={getBubbleMenuTriggerProps}
                  dragControls={dragControls}
                  onMoveMessageUp={handleMoveMessageUp}
                  onMoveMessageDown={handleMoveMessageDown}
                  onToggleMessageSide={handleToggleMessageSide}
                  onDeleteMessage={handleDeleteMessage}
                  onChangePhotoLayout={handleChangePhotoLayout}
                  onAdjustMessageImageSize={handleAdjustMessageImageSize}
                  onChange={onChange}
                />
              ))
            ) : (
              <div className={`text-center py-8 text-xs ${isDark ? 'text-white/40' : 'text-[#8E8E93]'}`}>
                {isId
                  ? 'Belum ada pesan. Tambahkan pesan langsung di bawah atau dari panel editor.'
                  : 'No messages yet. Add messages directly below or from the editor.'}
              </div>
            )}

            {showInputBar === false && onChange && (
              <div
                data-html2canvas-ignore="true"
                data-export-ignore="true"
                onClick={(e) => e.stopPropagation()}
                className="flex items-center justify-center gap-2 pt-2 pb-1 opacity-0 group-hover/chat:opacity-100 focus-within:opacity-100 transition-opacity print:hidden"
              >
                <button
                  type="button"
                  onClick={() => handleQuickAddMessage('them')}
                  className="px-2.5 py-1 rounded-full bg-slate-900/80 hover:bg-slate-800 text-white text-[11px] font-semibold border border-white/15 backdrop-blur-md shadow-md cursor-pointer transition-all"
                >
                  {isId ? '+ Kiri' : '+ Left'}
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickAddMessage('me')}
                  className="px-2.5 py-1 rounded-full bg-purple-600/90 hover:bg-purple-500 text-white text-[11px] font-semibold border border-white/15 backdrop-blur-md shadow-md cursor-pointer transition-all"
                >
                  {isId ? '+ Kanan' : '+ Right'}
                </button>
              </div>
            )}
          </div>
        </div>
        <ChatScrollNavigator scrollRef={chatContainerRef} isDark={isDark} />
      </div>

      {/* Reply Draft Banner Above Composer */}
      {replyDraft && (
        <ChatReplyDraftBanner
          replyToSender={replyDraft.senderName}
          replyToText={replyDraft.text}
          onCancel={() => setReplyDraft(null)}
          isDark={isDark}
        />
      )}

      {/* 3. BOTTOM IMAGE ATTACHMENT COMPOSER */}
      {showInputBar !== false && (
        <IMessageComposerBar
          data={data}
          isDark={isDark}
          isId={isId}
          isLiquidGlass={isLiquidGlass}
          currentAccent={currentAccent}
          sendButtonArrowColor={sendButtonArrowColor}
          isLightAccent={isLightAccent}
          stagedImages={stagedImages}
          hasComposerImage={hasComposerImage}
          hasComposerText={hasComposerText}
          showRightMusicIcon={showRightMusicIcon}
          showRightMicIcon={showRightMicIcon}
          imageSize={imageSize}
          groupMemberNames={groupMemberNames}
          composerFileInputRef={composerFileInputRef}
          composerInputRef={composerInputRef}
          composerRowRef={composerRowRef}
          isComposerFocused={isComposerFocused}
          setIsComposerFocused={setIsComposerFocused}
          isSendChooserOpen={isSendChooserOpen}
          setIsSendChooserOpen={setIsSendChooserOpen}
          activeSendSide={activeSendSide}
          setActiveSendSide={setActiveSendSide}
          activeSendMember={activeSendMember}
          setActiveSendMember={setActiveSendMember}
          draftSendTime={draftSendTime}
          setDraftSendTime={setDraftSendTime}
          isVoiceDrawerOpen={isVoiceDrawerOpen}
          setIsVoiceDrawerOpen={setIsVoiceDrawerOpen}
          setIsAddSheetOpen={setIsAddSheetOpen}
          handleComposerFileChange={handleComposerFileChange}
          handleAdjustComposerPhoto={handleAdjustComposerPhoto}
          handleRemoveComposerImage={handleRemoveComposerImage}
          handleSendWithSide={handleSendWithSide}
          handleTriggerSendChooser={handleTriggerSendChooser}
          handleSendButtonClick={handleSendButtonClick}
          handleSendButtonDoubleClick={handleSendButtonDoubleClick}
          onChange={onChange}
        />
      )}

      {cropQueue.length > 0 &&
        typeof document !== 'undefined' &&
        createPortal(
          <ImageCropperModal
            isOpen={cropQueue.length > 0}
            imageSrc={cropQueue[0]?.src || ''}
            sessionId={cropQueue[0]?.id}
            onClose={handleCancelPreviewCrop}
            onCropComplete={handleApplyPreviewCrop}
            cropShape="rect"
            allow916={true}
          />,
          document.body
        )}

      {/* Double-Click / Long-Press Authentic iMessage Context Menu */}
      {(() => {
        if (!menuState || !onChange) return null;
        const activeMsg = messages[menuState.index];
        if (!activeMsg) return null;
        const activeIsMe = activeMsg.sender === 'me';
        const activeImgs = (activeMsg.images || []).filter((u) => u && u.trim() !== '');
        const activeHasImgs = activeImgs.length > 0;
        const activeHasText = Boolean(activeMsg.text && activeMsg.text.trim() !== '');
        return (
          <IMessageBubbleContextMenu
            isOpen={true}
            anchorRect={menuState.rect}
            bubbleElement={menuState.bubbleEl}
            onClose={() => {
              setMenuState(null);
              dragControls.setActiveBubbleIndex(null);
            }}
            isDark={isDark}
            isOutgoing={activeIsMe}
            messageText={activeMsg.text || ''}
            activeTapback={activeMsg.tapback}
            activeReaction={activeMsg.reactionEmoji}
            activeStickerPeek={activeMsg.stickerPeek}
            onSelectTapback={(tapback) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? {
                      ...m,
                      tapback,
                      reactionEmoji: tapback !== 'none' ? undefined : m.reactionEmoji,
                    }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            onSelectReaction={(emoji) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? {
                      ...m,
                      reactionEmoji: emoji || undefined,
                      tapback: emoji ? ('none' as IMessageTapback) : m.tapback,
                    }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            onAttachSticker={(stickerVal) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? { ...m, stickerPeek: stickerVal || undefined }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            onReply={() => {
              setReplyDraft({
                senderName: activeIsMe ? (isId ? 'Kamu' : 'You') : (activeMsg.senderName || contactName || (isId ? 'Kontak' : 'Contact')),
                text: activeMsg.text || activeMsg.dateText || (activeHasImgs ? (isId ? 'Foto' : 'Photo') : (isId ? 'Pesan' : 'Message')),
              });
            }}
            onCopy={() => {
              const textToCopy = activeMsg.text || activeMsg.dateText || '';
              if (textToCopy && typeof navigator !== 'undefined' && navigator.clipboard) {
                navigator.clipboard.writeText(textToCopy).catch(() => {});
              }
            }}
            onUpdateText={(newText) => {
              const updated = messages.map((m, i) =>
                i === menuState.index ? { ...m, text: newText } : m
              );
              onChange({ ...data, messages: updated });
            }}
            onEditText={
              activeHasText || !activeHasImgs
                ? () => handleStartEdit(activeMsg)
                : undefined
            }
            onChangeSender={() => handleToggleMessageSide(menuState.index)}
            isGroupChat={chatType === 'group'}
            senderName={activeMsg.senderName || ''}
            onChangeSenderName={(name) => {
              const updated = messages.map((m, i) =>
                i === menuState.index ? { ...m, senderName: name } : m
              );
              onChange({ ...data, messages: updated });
            }}
            currentTime={activeMsg.dateText || ''}
            onSaveTime={(newTime) => {
              const updated = messages.map((m, i) =>
                i === menuState.index
                  ? activeMsg.type === 'date'
                    ? { ...m, dateText: newTime }
                    : { ...m, dateText: newTime, showDateHeader: Boolean(newTime.trim()) }
                  : m
              );
              onChange({ ...data, messages: updated });
            }}
            canMoveUp={menuState.index > 0}
            canMoveDown={menuState.index < messages.length - 1}
            onMoveUp={() => handleMoveMessageUp(menuState.index)}
            onMoveDown={() => handleMoveMessageDown(menuState.index)}
            onDuplicate={() => {
              const clone: IMessageItem = {
                ...activeMsg,
                id: `imsg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
              };
              const next = [...messages];
              next.splice(menuState.index + 1, 0, clone);
              onChange({ ...data, messages: next });
            }}
            extraActions={
              activeHasImgs ? (
                <div className="flex items-center gap-1 flex-wrap">
                  {activeImgs.length >= 2 &&
                    ([
                      { id: 'grid', title: isId ? 'Foto Grid' : 'Photo Grid', Icon: LayoutGrid },
                      { id: 'stacked', title: isId ? 'Berurutan' : 'Stacked', Icon: Rows3 },
                      { id: 'overlapping', title: isId ? 'Timpa-timpa' : 'Overlapping', Icon: Layers },
                    ] as const).map(({ id, title, Icon }) => {
                      const currentLayout = activeMsg.photoLayout || 'grid';
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleChangePhotoLayout(menuState.index, id)}
                          title={title}
                          className={`px-2 py-1 rounded-lg text-[10.5px] font-medium flex items-center gap-1 cursor-pointer ${
                            currentLayout === id
                              ? 'bg-sky-500 text-white'
                              : 'bg-white/10 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          <Icon className="w-3 h-3" />
                          <span>{title}</span>
                        </button>
                      );
                    })}
                  <button
                    type="button"
                    onClick={() => handleAdjustMessageImageSize(menuState.index, -20)}
                    className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                    title={isId ? 'Perkecil Foto' : 'Shrink Photo'}
                  >
                    {isId ? '− Ukuran' : '− Size'}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAdjustMessageImageSize(menuState.index, 20)}
                    className="px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[11px] font-bold cursor-pointer"
                    title={isId ? 'Perbesar Foto' : 'Enlarge Photo'}
                  >
                    {isId ? '+ Ukuran' : '+ Size'}
                  </button>
                </div>
              ) : undefined
            }
            onDelete={() => {
              handleDeleteMessage(menuState.index);
              setMenuState(null);
            }}
          />
        );
      })()}

      {onChange && (
        <ChatAddBottomSheet
          isOpen={isAddSheetOpen}
          onClose={() => setIsAddSheetOpen(false)}
          onAdd={handleAddFromSheet}
          onPickPhotoDirectly={() => composerFileInputRef.current?.click()}
          theme={isDark ? 'dark' : 'light'}
          leftLabel={contactName?.trim() ? contactName : (isId ? 'Kamu' : 'You')}
          rightLabel={isId ? 'Saya' : 'Me'}
        />
      )}
    </div>
  );
};

