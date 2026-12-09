import React, { useEffect, useMemo, useRef, useState } from 'react';
import { TikTokDMData, TikTokDMMessage } from '../../../../types';
import { formatChatTime } from '../../../../utils/chatTimeUtils';
import { useChatBubbleDrag } from '../../../../utils/useChatBubbleDrag';
import { useChatAutoScroll } from '../../../../utils/useChatAutoScroll';
import { ChatBubbleAnchorRect } from '../../../../components/ChatBubbleContextMenu';
import { ChatAddPayload } from '../../../../components/ChatAddBottomSheet';
import { computeChatMenuAnchor } from '../../../../components/ChatRichAttachments';
import {
  extractVideoFrameAndDuration,
  generateVoiceBars,
  getNormalizedTikTokDM,
  patchActiveTikTokConversation,
  readMediaFileAsDataUrl,
} from '../../../../utils/tiktokDmHelpers';
import { parseDurationSeconds, resolveTikTokDMTheme } from '../TikTokDMIcons';
import { StagedTikTokMedia } from '../TikTokDMComposer';

interface UseTikTokDMPreviewParams {
  data: TikTokDMData;
  isId: boolean;
  isPip: boolean;
  onChange?: (data: TikTokDMData) => void;
}

export function useTikTokDMPreview({
  data,
  isId,
  isPip,
  onChange,
}: UseTikTokDMPreviewParams) {
  const safeData = data || ({} as TikTokDMData);
  const { activeConversation } = useMemo(
    () => getNormalizedTikTokDM(safeData),
    [safeData]
  );

  const {
    draftMessageText = '',
    composerSender = 'me',
  } = safeData;

  const messages = activeConversation.messages || [];
  const chatPartnerName = activeConversation.partnerName || '';
  const chatPartnerUsername = activeConversation.partnerUsername || '';
  const chatPartnerAvatar = activeConversation.partnerAvatar || '';
  const chatPartnerStatus = activeConversation.partnerStatus || '';
  const isOnline = activeConversation.isOnline ?? true;
  const activeVerified = activeConversation.verified ?? safeData.verified ?? 'none';
  const isGroupChat = Boolean(activeConversation.isGroupChat ?? safeData.isGroupChat);
  const groupAvatars = activeConversation.groupAvatars || safeData.groupAvatars || [];
  const groupMembers = activeConversation.groupMembers ?? safeData.groupMembers ?? '';
  const groupSenderNameMode =
    activeConversation.groupSenderNameMode || safeData.groupSenderNameMode || 'auto';

  const groupMemberNames = useMemo(() => {
    if (!isGroupChat) return [];
    const seen = new Set<string>();
    const list: string[] = [];
    const addName = (raw?: string) => {
      const trimmed = (raw || '').trim();
      if (!trimmed) return;
      const key = trimmed.toLowerCase();
      if (seen.has(key)) return;
      seen.add(key);
      list.push(trimmed);
    };
    if (groupMembers) {
      groupMembers.split(/[,\n]+/).forEach(addName);
    }
    messages.forEach((m) => {
      if (m.sender === 'them') addName(m.senderName);
    });
    return list;
  }, [isGroupChat, groupMembers, messages]);

  const theme = useMemo(() => resolveTikTokDMTheme(safeData), [safeData]);

  const localRef = useRef<HTMLDivElement>(null);
  const chatRoomRef = useRef<HTMLDivElement>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const galleryInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const stickerInputRef = useRef<HTMLInputElement>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [editingTimeId, setEditingTimeId] = useState<string | null>(null);
  const [editingTimeValue, setEditingTimeValue] = useState('');
  const [activePopover, setActivePopover] = useState<
    null | 'attach' | 'emoji' | 'voice' | 'header-edit'
  >(null);
  const [isSendChooserOpen, setIsSendChooserOpen] = useState(false);
  const [activeSendSide, setActiveSendSide] = useState<'incoming' | 'outgoing' | null>(() =>
    composerSender === 'them' ? 'incoming' : 'outgoing'
  );
  const [activeSendMember, setActiveSendMember] = useState<string>('');
  const [draftSendTime, setDraftSendTime] = useState<string>('12.00');
  const sendClickTimerRef = useRef<number | null>(null);
  const singleClickTimerRef = useRef<number | null>(null);
  const longPressTimerRef = useRef<number | null>(null);
  const longPressStartRef = useRef<{ x: number; y: number } | null>(null);
  const composerTextareaRef = useRef<HTMLTextAreaElement | null>(null);
  const composerPillRef = useRef<HTMLDivElement | null>(null);
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);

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

  useEffect(() => {
    return () => {
      if (sendClickTimerRef.current) window.clearTimeout(sendClickTimerRef.current);
      clearSingleClickTimer();
      clearLongPressTimer();
    };
  }, []);

  const [replyDraft, setReplyDraft] = useState<{ senderName: string; text: string } | null>(null);
  const [menuState, setMenuState] = useState<{ msgId: string; index: number; rect: ChatBubbleAnchorRect } | null>(null);
  const [activeVideoModalId, setActiveVideoModalId] = useState<string | null>(null);
  const [stagedMedia, setStagedMedia] = useState<StagedTikTokMedia | null>(null);

  const [playingVoiceId, setPlayingVoiceId] = useState<string | null>(null);
  const [voiceProgress, setVoiceProgress] = useState<number>(0);

  useEffect(() => {
    if (!playingVoiceId) {
      setVoiceProgress(0);
      return;
    }
    const targetMsg = messages.find((m) => m.id === playingVoiceId);
    const totalSecs = parseDurationSeconds(targetMsg?.voiceDuration);
    const stepMs = 100;
    const increment = stepMs / (totalSecs * 1000);
    const timer = window.setInterval(() => {
      setVoiceProgress((prev) => {
        if (prev + increment >= 1) {
          setPlayingVoiceId(null);
          return 0;
        }
        return prev + increment;
      });
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [playingVoiceId, messages]);

  const emitData = (next: TikTokDMData) => {
    if (onChange) onChange(next);
  };

  const commitMessages = (
    nextMessages: TikTokDMMessage[],
    extraTop?: Partial<TikTokDMData>
  ) => {
    emitData(
      patchActiveTikTokConversation(
        safeData,
        { messages: nextMessages },
        extraTop
      )
    );
  };

  const dragControls = useChatBubbleDrag<TikTokDMMessage>(
    messages,
    (reordered) => {
      commitMessages(reordered);
    },
    {
      containerRef: chatScrollRef,
      getItemSide: (m) => {
        if (!m) return null;
        if (m.type === 'system' || m.type === 'timestamp') return 'system';
        return m.sender === 'me' ? 'outgoing' : 'incoming';
      },
      onDropWithSide: (fromIndex, insertIndex, targetSide, list) => {
        const updated = [...list];
        const [moved] = updated.splice(fromIndex, 1);
        const mappedSender: 'me' | 'them' | undefined =
          targetSide === 'outgoing' ? 'me' : targetSide === 'incoming' ? 'them' : undefined;
        const isSystem = moved.type === 'system' || moved.type === 'timestamp';
        const movedWithSide: TikTokDMMessage =
          mappedSender && !isSystem ? { ...moved, sender: mappedSender } : moved;
        updated.splice(insertIndex, 0, movedWithSide);
        commitMessages(updated);
      },
    }
  );

  useChatAutoScroll(chatScrollRef, messages, draftMessageText, {
    editingId,
    isDisabled: false,
  });

  const handleStartEditing = (msgId: string, currentText: string) => {
    if (isPip) return;
    setEditingTimeId(null);
    setEditingId(msgId);
    setEditingText(currentText || '');
  };

  const handleSaveEditing = (msgId: string, newText: string) => {
    const updated = messages.map((m, i) =>
      m.id === msgId || String(i) === msgId ? { ...m, text: newText } : m
    );
    commitMessages(updated);
    setEditingId(null);
  };

  const handleStartTimeEditing = (timeKey: string, currentVal: string) => {
    if (isPip || !onChange) return;
    setEditingId(null);
    setEditingTimeId(timeKey);
    setEditingTimeValue(currentVal || '');
  };

  const handleSaveTimeEditing = (msgIdx: number, field: 'timestamp' | 'time', nextVal: string) => {
    const updated = messages.map((m, i) =>
      i === msgIdx ? { ...m, [field]: nextVal } : m
    );
    commitMessages(updated);
    setEditingTimeId(null);
  };

  const handleMoveMessageUp = (index: number) => {
    if (index <= 0) return;
    const next = [...messages];
    [next[index - 1], next[index]] = [next[index], next[index - 1]];
    commitMessages(next);
  };

  const handleMoveMessageDown = (index: number) => {
    if (index >= messages.length - 1) return;
    const next = [...messages];
    [next[index + 1], next[index]] = [next[index], next[index + 1]];
    commitMessages(next);
  };

  const handleToggleMessageSide = (index: number) => {
    const target = messages[index];
    if (!target) return;
    const next = [...messages];
    next[index] = {
      ...target,
      sender: target.sender === 'me' ? 'them' : 'me',
    };
    commitMessages(next);
  };

  const handleDeleteMessage = (index: number) => {
    const next = messages.filter((_, i) => i !== index);
    commitMessages(next);
    dragControls.setActiveBubbleIndex(null);
  };

  const appendMessage = (
    msg: Partial<TikTokDMMessage> & { type: TikTokDMMessage['type'] },
    clearDraft = false,
    senderOverride?: 'me' | 'them'
  ) => {
    const resolvedSender = senderOverride || composerSender || 'me';
    const pickedMember = activeSendMember.trim();
    const matchedMemberMsg =
      resolvedSender === 'them' && isGroupChat && pickedMember
        ? messages.find(
            (m) =>
              m.sender === 'them' &&
              m.senderName?.trim().toLowerCase() === pickedMember.toLowerCase()
          )
        : undefined;
    const lastIncoming =
      resolvedSender === 'them' && isGroupChat
        ? [...messages].reverse().find((m) => m.sender === 'them' && m.senderName)
        : undefined;
    const resolvedGroupMeta =
      resolvedSender === 'them' && isGroupChat && !msg.senderName
        ? pickedMember
          ? {
              senderName: pickedMember,
              ...(matchedMemberMsg?.senderAvatar ? { senderAvatar: matchedMemberMsg.senderAvatar } : {}),
              ...(matchedMemberMsg?.senderColor ? { senderColor: matchedMemberMsg.senderColor } : {}),
            }
          : lastIncoming
          ? {
              senderName: lastIncoming.senderName,
              senderAvatar: lastIncoming.senderAvatar,
              senderColor: lastIncoming.senderColor,
            }
          : {}
        : {};
    const newMsg: TikTokDMMessage = {
      id: `tt-msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      sender: resolvedSender,
      ...resolvedGroupMeta,
      ...msg,
    };
    commitMessages(
      [...messages, newMsg],
      clearDraft ? { draftMessageText: '' } : undefined
    );
    window.setTimeout(() => {
      if (chatScrollRef.current) {
        chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
      }
    }, 30);
  };

  const handleSendDraftOrStaged = (senderOverride?: 'me' | 'them') => {
    if (isPip) return;
    const resolvedSender: 'me' | 'them' =
      senderOverride ||
      (activeSendSide ? (activeSendSide === 'incoming' ? 'them' : 'me') : composerSender === 'them' ? 'them' : 'me');
    const formattedTime = formatChatTime(draftSendTime, '12.00');
    const resolvedTime = formattedTime;
    const replyFields = replyDraft
      ? {
          isReply: true,
          replySender: replyDraft.senderName,
          replyText: replyDraft.text,
        }
      : {};
    if (stagedMedia) {
      appendMessage(
        {
          type: stagedMedia.type,
          mediaUrl: stagedMedia.mediaUrl,
          videoUrl: stagedMedia.videoUrl,
          videoDuration: stagedMedia.videoDuration,
          caption: stagedMedia.caption.trim() || undefined,
          mediaWidth: stagedMedia.mediaWidth,
          time: resolvedTime || undefined,
          ...replyFields,
        },
        false,
        resolvedSender
      );
      setActiveSendSide(resolvedSender === 'them' ? 'incoming' : 'outgoing');
      setDraftSendTime(formattedTime);
      setStagedMedia(null);
      setActivePopover(null);
      setIsSendChooserOpen(false);
      setReplyDraft(null);
      return;
    }
    const clean = (draftMessageText || '').trim();
    if (!clean) return;
    appendMessage({ type: 'text', text: clean, time: resolvedTime, ...replyFields }, true, resolvedSender);
    setActiveSendSide(resolvedSender === 'them' ? 'incoming' : 'outgoing');
    setDraftSendTime(formattedTime);
    setActivePopover(null);
    setIsSendChooserOpen(false);
    setReplyDraft(null);
  };

  const handleSendButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (isPip) return;
    const canSend = Boolean((draftMessageText && draftMessageText.trim() !== '') || stagedMedia);
    if (!canSend) {
      setIsSendChooserOpen((prev) => !prev);
      return;
    }
    if (sendClickTimerRef.current) {
      window.clearTimeout(sendClickTimerRef.current);
      sendClickTimerRef.current = null;
    }
    const side: 'me' | 'them' =
      activeSendSide ? (activeSendSide === 'incoming' ? 'them' : 'me') : composerSender === 'them' ? 'them' : 'me';
    emitData({ ...safeData, composerSender: side });
    handleSendDraftOrStaged(side);
  };

  const handleSendButtonDoubleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (sendClickTimerRef.current) {
      window.clearTimeout(sendClickTimerRef.current);
      sendClickTimerRef.current = null;
    }
    if (!isPip && onChange) {
      setIsSendChooserOpen(true);
    }
  };

  const handleOpenBubbleMenu = (msgId: string, msgIndex: number, targetEl: HTMLElement) => {
    if (isPip || !onChange || editingId !== null) return;
    dragControls.setActiveBubbleIndex(msgIndex);
    setMenuState({
      msgId,
      index: msgIndex,
      rect: computeChatMenuAnchor(targetEl, chatRoomRef.current),
    });
  };

  const getBubbleMenuTriggerProps = (msgId: string, msgIndex: number) => ({
    onClick: (e: React.MouseEvent<HTMLElement>) => {
      e.stopPropagation();
      if (!isPip && editingId === null) {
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
      if (isPip || e.touches.length !== 1) {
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
    if (isPip || !onChange) return;
    const side: 'me' | 'them' = payload.sender === 'incoming' ? 'them' : 'me';

    switch (payload.type) {
      case 'photo':
        appendMessage(
          { type: 'image', mediaUrl: payload.imageUrl || '', caption: payload.text || undefined, mediaWidth: 200 },
          false,
          side
        );
        break;
      case 'sticker':
        appendMessage(
          {
            type: 'sticker',
            mediaUrl: payload.stickerUrl || '',
            text: payload.stickerUrl ? undefined : payload.text || '😂',
            mediaWidth: 136,
          },
          false,
          side
        );
        break;
      case 'voice_note':
        appendMessage(
          {
            type: 'voice',
            voiceDuration: payload.voiceDuration || '0:12',
            voiceBars: generateVoiceBars(Date.now()),
          },
          false,
          side
        );
        break;
      case 'call':
        appendMessage({ type: 'call', text: payload.text || (isId ? 'Panggilan suara' : 'Voice call') }, false, side);
        break;
      case 'video_call':
        appendMessage({ type: 'video_call', text: payload.text || (isId ? 'Panggilan video' : 'Video call') }, false, side);
        break;
      case 'missed_call':
        appendMessage({ type: 'missed_call', text: payload.text || (isId ? 'Panggilan suara tak terjawab' : 'Missed voice call') }, false, side);
        break;
      case 'missed_video_call':
        appendMessage({ type: 'missed_video_call', text: payload.text || (isId ? 'Panggilan video tak terjawab' : 'Missed video call') }, false, side);
        break;
      case 'deleted':
        appendMessage({ type: 'deleted', text: payload.text || (isId ? 'Pesan ini telah ditarik' : 'This message was unsent') }, false, side);
        break;
      case 'view_once':
        appendMessage(
          {
            type: 'view_once',
            mediaUrl: payload.imageUrl || '',
            viewOnceOpened: Boolean(payload.viewOnceOpened),
            text: payload.text || (payload.viewOnceOpened ? (isId ? 'Dibuka' : 'Opened') : (payload.viewOnceMediaType === 'video' ? 'Video' : (isId ? 'Foto' : 'Photo'))),
          },
          false,
          side
        );
        break;
      case 'document':
        appendMessage(
          {
            type: 'document',
            fileName: payload.fileName || (isId ? 'Dokumen.pdf' : 'Document.pdf'),
            fileSize: payload.fileSize || '1.2 MB',
            fileExtension: payload.fileExtension || 'PDF',
            text: payload.text || undefined,
          },
          false,
          side
        );
        break;
      case 'location':
        appendMessage(
          {
            type: 'location',
            locationName: payload.locationName || '',
            locationAddress: payload.locationAddress || '',
            locationType: payload.locationType || 'pinned',
            locationUntil: payload.locationUntil || '',
            locationAvatar: payload.locationAvatar || '',
          },
          false,
          side
        );
        break;
      case 'typing':
        appendMessage({ type: 'typing' }, false, 'them');
        break;
      case 'system':
        appendMessage({ type: 'system', text: payload.text || (isId ? 'Hari ini' : 'Today') }, false, 'them');
        break;
      default:
        appendMessage({ type: 'text', text: payload.text || '' }, false, side);
    }
  };

  const handlePickGalleryFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const isGif = file.type === 'image/gif' || file.name.toLowerCase().endsWith('.gif');
    const url = await readMediaFileAsDataUrl(file);
    setStagedMedia({
      type: isGif ? 'gif' : 'image',
      mediaUrl: url,
      caption: '',
      mediaWidth: isGif ? 170 : 200,
    });
    setActivePopover(null);
  };

  const handlePickVideoFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const { thumbnailUrl, durationText, videoUrl } =
      await extractVideoFrameAndDuration(file);
    setStagedMedia({
      type: 'video_message',
      mediaUrl: thumbnailUrl,
      videoUrl,
      videoDuration: durationText,
      caption: '',
      mediaWidth: 205,
    });
    setActivePopover(null);
  };

  const handlePickStickerFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const url = await readMediaFileAsDataUrl(file);
    const isGif = file.type === 'image/gif' || file.name.toLowerCase().endsWith('.gif');
    appendMessage({
      type: isGif ? 'gif' : 'sticker',
      mediaUrl: url,
      mediaWidth: 148,
    });
    setActivePopover(null);
  };

  const handleClearReaction = (msgIdx: number) => {
    commitMessages(
      messages.map((m, idx) =>
        idx === msgIdx ? { ...m, reactionEmoji: undefined } : m
      )
    );
  };

  const handleUpdateAvatarForIncoming = (
    msgIdx: number,
    senderName: string | undefined,
    url: string
  ) => {
    if (isGroupChat) {
      const sName = senderName?.trim().toLowerCase();
      commitMessages(
        messages.map((m, idx) =>
          idx === msgIdx || (sName && m.senderName?.trim().toLowerCase() === sName)
            ? { ...m, senderAvatar: url }
            : m
        )
      );
    } else {
      emitData(patchActiveTikTokConversation(safeData, { partnerAvatar: url }));
    }
  };

  return {
    safeData,
    messages,
    chatPartnerName,
    chatPartnerUsername,
    chatPartnerAvatar,
    chatPartnerStatus,
    isOnline,
    activeVerified,
    isGroupChat,
    groupAvatars,
    groupMembers,
    groupSenderNameMode,
    groupMemberNames,
    theme,
    localRef,
    chatRoomRef,
    chatScrollRef,
    galleryInputRef,
    videoInputRef,
    stickerInputRef,
    editingId,
    setEditingId,
    editingText,
    setEditingText,
    editingTimeId,
    setEditingTimeId,
    editingTimeValue,
    setEditingTimeValue,
    activePopover,
    setActivePopover,
    isSendChooserOpen,
    setIsSendChooserOpen,
    activeSendSide,
    setActiveSendSide,
    activeSendMember,
    setActiveSendMember,
    draftSendTime,
    setDraftSendTime,
    composerTextareaRef,
    composerPillRef,
    isAddSheetOpen,
    setIsAddSheetOpen,
    clearSingleClickTimer,
    singleClickTimerRef,
    replyDraft,
    setReplyDraft,
    menuState,
    setMenuState,
    activeVideoModalId,
    setActiveVideoModalId,
    stagedMedia,
    setStagedMedia,
    playingVoiceId,
    setPlayingVoiceId,
    voiceProgress,
    setVoiceProgress,
    emitData,
    commitMessages,
    dragControls,
    handleStartEditing,
    handleSaveEditing,
    handleStartTimeEditing,
    handleSaveTimeEditing,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleDeleteMessage,
    appendMessage,
    handleSendDraftOrStaged,
    handleSendButtonClick,
    handleSendButtonDoubleClick,
    getBubbleMenuTriggerProps,
    handleAddFromSheet,
    handlePickGalleryFile,
    handlePickVideoFile,
    handlePickStickerFile,
    handleClearReaction,
    handleUpdateAvatarForIncoming,
  };
}
