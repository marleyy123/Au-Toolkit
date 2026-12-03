import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  TikTokDMData,
  TikTokDMMessage,
  TikTokDMMessageStatus,
} from '../../types';
import { ChatScrollNavigator } from '../../components/ChatScrollNavigator';
import { formatChatTime } from '../../utils/chatTimeUtils';
import { useChatBubbleDrag } from '../../utils/useChatBubbleDrag';
import { useChatAutoScroll } from '../../utils/useChatAutoScroll';
import { ChatDragSideIndicator } from '../../components/ChatDragSideIndicator';
import { ChatBubbleAnchorRect, ChatBubbleContextMenu } from '../../components/ChatBubbleContextMenu';
import { ChatAddBottomSheet, ChatAddPayload } from '../../components/ChatAddBottomSheet';
import {
  ChatReplyDraftBanner,
  computeChatMenuAnchor,
} from '../../components/ChatRichAttachments';
import {
  extractVideoFrameAndDuration,
  generateVoiceBars,
  getNormalizedTikTokDM,
  patchActiveTikTokConversation,
  readMediaFileAsDataUrl,
} from '../../utils/tiktokDmHelpers';
import { useLanguage } from '../../context/LanguageContext';
import {
  getTikTokAspectClass,
  parseDurationSeconds,
  resolveTikTokDMTheme,
} from './tiktok-dm/TikTokDMIcons';
import { TikTokDMHeader } from './tiktok-dm/TikTokDMHeader';
import { TikTokDMProfileCard } from './tiktok-dm/TikTokDMProfileCard';
import { TikTokDMMessageRow } from './tiktok-dm/TikTokDMMessageRow';
import { StagedTikTokMedia, TikTokDMComposer } from './tiktok-dm/TikTokDMComposer';

interface Props {
  data: TikTokDMData;
  previewRef?: React.RefObject<HTMLDivElement | null>;
  onChange?: (data: TikTokDMData) => void;
  isPip?: boolean;
}

export const TikTokDMPreview: React.FC<Props> = ({
  data,
  previewRef,
  onChange,
  isPip = false,
}) => {
  const { isId } = useLanguage();
  const safeData = data || ({} as TikTokDMData);
  const { activeConversation } = useMemo(
    () => getNormalizedTikTokDM(safeData),
    [safeData]
  );

  const {
    backgroundImage = '',
    cardWidth = 390,
    showWatermark = false,
    watermarkText = '',
    aspectRatio = '4:5',
    sameSenderGap = 2,
    differentSenderGap = 10,
    bubbleRoundness = 20,
    imageSize = 200,
    messageTextSize = 14.5,
    bubbleMaxWidth = 76,
    textScale = 100,
    showProfileCard = false,
    followersCount = '',
    followingCount = '',
    likesCount = '',
    profileSubtitle = '',
    showSeenStatus = false,
    seenText = '',
    draftMessageText = '',
    composerSender = 'me',
    showPartnerStatus = true,
    showVoiceCallButton = true,
    chatBubbleMeColor = '',
  } = safeData;

  const scaleFont = (px: number) =>
    `${Math.round(px * ((textScale || 100) / 100) * 10) / 10}px`;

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
  const {
    isDark,
    customCanvasBg,
    customHdrBg,
    hasWallpaper,
    surfaceBg,
    borderHairline,
  } = theme;

  const visibleMessages = messages;

  const localRef = useRef<HTMLDivElement>(null);
  const targetRef = previewRef || localRef;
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
  const [activeSendSide, setActiveSendSide] = useState<'incoming' | 'outgoing' | null>(null);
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

  useChatAutoScroll(chatScrollRef, visibleMessages, draftMessageText, {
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
    const resolvedSender: 'me' | 'them' = senderOverride || (activeSendSide === 'incoming' ? 'them' : 'me');
    const formattedTime = formatChatTime(draftSendTime, '12.00');
    const resolvedTime = activeSendSide || draftSendTime !== '12.00' ? formattedTime : '';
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
      setReplyDraft(null);
      return;
    }
    const clean = (draftMessageText || '').trim();
    if (!clean) return;
    appendMessage({ type: 'text', text: clean, time: resolvedTime, ...replyFields }, true, resolvedSender);
    setActiveSendSide(resolvedSender === 'them' ? 'incoming' : 'outgoing');
    setDraftSendTime(formattedTime);
    setActivePopover(null);
    setReplyDraft(null);
  };

  const handleSendButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (isPip) return;
    const canSend = Boolean((draftMessageText && draftMessageText.trim() !== '') || stagedMedia);
    if (!canSend) return;
    if (sendClickTimerRef.current) {
      window.clearTimeout(sendClickTimerRef.current);
      sendClickTimerRef.current = null;
    }
    sendClickTimerRef.current = window.setTimeout(() => {
      sendClickTimerRef.current = null;
      if (activeSendSide) {
        const side: 'me' | 'them' = activeSendSide === 'incoming' ? 'them' : 'me';
        emitData({ ...safeData, composerSender: side });
        handleSendDraftOrStaged(side);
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

  const containerWidth = Math.max(320, Math.min(440, cardWidth || 390));
  const groupAv1 = (groupAvatars[0] || chatPartnerAvatar || '').trim();
  const lastOutgoingIdx = visibleMessages.reduce(
    (acc, m, i) => (m.sender === 'me' && m.type !== 'system' && m.type !== 'timestamp' ? i : acc),
    -1
  );

  const canEdit = Boolean(onChange);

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

  return (
    <div className="w-full flex justify-center py-4 select-none">
      <div
        ref={targetRef}
        id="tiktok-dm-capture-area"
        data-au-export-target="true"
        style={{
          width: `${containerWidth}px`,
          maxWidth: '100%',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Proxima Nova", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          borderRadius: 'var(--preview-corner-radius, 0px)',
        }}
        className={`relative flex flex-col transition-colors overflow-hidden ${getTikTokAspectClass(aspectRatio)} shadow-xl border ${surfaceBg} ${borderHairline}`}
      >
        <div ref={chatRoomRef} className="flex-1 flex flex-col min-w-0 min-h-0 relative">
          <input
            ref={galleryInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePickGalleryFile}
          />
          <input
            ref={videoInputRef}
            type="file"
            accept="video/*"
            className="hidden"
            onChange={handlePickVideoFile}
          />
          <input
            ref={stickerInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handlePickStickerFile}
          />

          <TikTokDMHeader
            safeData={safeData}
            theme={theme}
            isId={isId}
            isPip={isPip}
            canEdit={canEdit}
            scaleFont={scaleFont}
            chatPartnerName={chatPartnerName}
            chatPartnerUsername={chatPartnerUsername}
            chatPartnerAvatar={chatPartnerAvatar}
            chatPartnerStatus={chatPartnerStatus}
            isOnline={isOnline}
            activeVerified={activeVerified}
            isGroupChat={isGroupChat}
            groupAv1={groupAv1}
            groupMembers={groupMembers}
            showPartnerStatus={showPartnerStatus}
            showVoiceCallButton={showVoiceCallButton}
            isHeaderPopoverOpen={activePopover === 'header-edit'}
            onToggleHeaderPopover={() =>
              setActivePopover((cur) => (cur === 'header-edit' ? null : 'header-edit'))
            }
            onCloseHeaderPopover={() => setActivePopover(null)}
            onPatchConversation={(convPatch) =>
              emitData(patchActiveTikTokConversation(safeData, convPatch))
            }
            onEmitData={emitData}
          />

          <div className="relative flex-1 min-h-0 flex flex-col">
            <div
              ref={chatScrollRef}
              data-chat-scroll="true"
              onClick={() => {
                dragControls.setActiveBubbleIndex(null);
              }}
              onDragOver={dragControls.handleContainerDragOver}
              onDrop={dragControls.handleContainerDrop}
              style={{
                ...(customCanvasBg ? { background: customCanvasBg } : {}),
              }}
              className={`relative z-10 flex-1 min-h-0 px-3 py-3 space-y-2 overflow-x-hidden overflow-y-auto touch-pan-y ${
                !customCanvasBg ? (isDark ? 'bg-[#0E0E10]' : 'bg-white') : ''
              }`}
            >
              {hasWallpaper && (
                <img
                  src={backgroundImage}
                  alt=""
                  className="pointer-events-none select-none absolute inset-0 w-full h-full object-cover z-0"
                />
              )}
              <div className="relative z-10 flex flex-col">
                <ChatDragSideIndicator side={dragControls.dragTargetSide} isId={isId} />

                <TikTokDMProfileCard
                  showProfileCard={showProfileCard}
                  isEmpty={visibleMessages.length === 0}
                  theme={theme}
                  isId={isId}
                  scaleFont={scaleFont}
                  chatPartnerName={chatPartnerName}
                  chatPartnerUsername={chatPartnerUsername}
                  chatPartnerAvatar={chatPartnerAvatar}
                  groupAv1={groupAv1}
                  isGroupChat={isGroupChat}
                  activeVerified={activeVerified}
                  followingCount={followingCount}
                  followersCount={followersCount}
                  likesCount={likesCount}
                  profileSubtitle={profileSubtitle}
                />

                {visibleMessages.map((msg, visibleIdx) => (
                  <TikTokDMMessageRow
                    key={msg.id || visibleIdx}
                    msg={msg}
                    safeIdx={visibleIdx}
                    messages={visibleMessages}
                    theme={theme}
                    isId={isId}
                    isPip={isPip}
                    canEdit={canEdit}
                    scaleFont={scaleFont}
                    isGroupChat={isGroupChat}
                    groupAv1={groupAv1}
                    groupSenderNameMode={groupSenderNameMode}
                    chatPartnerName={chatPartnerName}
                    chatPartnerUsername={chatPartnerUsername}
                    chatPartnerAvatar={chatPartnerAvatar}
                    sameSenderGap={sameSenderGap}
                    differentSenderGap={differentSenderGap}
                    bubbleRoundness={bubbleRoundness}
                    imageSize={imageSize}
                    messageTextSize={messageTextSize}
                    bubbleMaxWidth={bubbleMaxWidth}
                    showSeenStatus={showSeenStatus}
                    seenText={seenText}
                    lastOutgoingIdx={lastOutgoingIdx}
                    editingId={editingId}
                    editingText={editingText}
                    setEditingText={setEditingText}
                    setEditingId={setEditingId}
                    editingTimeId={editingTimeId}
                    editingTimeValue={editingTimeValue}
                    setEditingTimeValue={setEditingTimeValue}
                    setEditingTimeId={setEditingTimeId}
                    menuIsOpen={menuState !== null}
                    activeVideoModalId={activeVideoModalId}
                    setActiveVideoModalId={setActiveVideoModalId}
                    playingVoiceId={playingVoiceId}
                    setPlayingVoiceId={setPlayingVoiceId}
                    voiceProgress={voiceProgress}
                    setVoiceProgress={setVoiceProgress}
                    dragControls={dragControls}
                    getBubbleMenuTriggerProps={getBubbleMenuTriggerProps}
                    clearSingleClickTimer={clearSingleClickTimer}
                    singleClickTimerRef={singleClickTimerRef}
                    onStartEditing={handleStartEditing}
                    onSaveEditing={handleSaveEditing}
                    onStartTimeEditing={handleStartTimeEditing}
                    onSaveTimeEditing={handleSaveTimeEditing}
                    onMoveMessageUp={handleMoveMessageUp}
                    onMoveMessageDown={handleMoveMessageDown}
                    onToggleMessageSide={handleToggleMessageSide}
                    onDeleteMessage={handleDeleteMessage}
                    onClearReaction={handleClearReaction}
                    onUpdateAvatarForIncoming={handleUpdateAvatarForIncoming}
                  />
                ))}
              </div>
            </div>
            <ChatScrollNavigator scrollRef={chatScrollRef} isDark={isDark} hidden={isPip} />
          </div>

          {replyDraft && !isPip && (
            <ChatReplyDraftBanner
              replyToSender={replyDraft.senderName}
              replyToText={replyDraft.text}
              onCancel={() => setReplyDraft(null)}
              isDark={isDark}
            />
          )}

          <div
            style={{
              background: customHdrBg,
            }}
            className={`relative z-20 px-3 pb-3 pt-1.5 shrink-0 flex flex-col space-y-2 border-t ${
              customHdrBg
                ? isDark
                  ? 'border-white/10'
                  : 'border-black/10'
                : isDark
                ? 'bg-[#0E0E10] border-[#232327]'
                : 'bg-white border-[#EBECEF]'
            }`}
          >
            <TikTokDMComposer
              safeData={safeData}
              theme={theme}
              isId={isId}
              isPip={isPip}
              canEdit={canEdit}
              scaleFont={scaleFont}
              draftMessageText={draftMessageText}
              composerSender={composerSender}
              chatBubbleMeColor={chatBubbleMeColor}
              isGroupChat={isGroupChat}
              groupMemberNames={groupMemberNames}
              stagedMedia={stagedMedia}
              setStagedMedia={setStagedMedia}
              activePopover={activePopover}
              setActivePopover={setActivePopover}
              isSendChooserOpen={isSendChooserOpen}
              setIsSendChooserOpen={setIsSendChooserOpen}
              activeSendSide={activeSendSide}
              setActiveSendSide={setActiveSendSide}
              activeSendMember={activeSendMember}
              setActiveSendMember={setActiveSendMember}
              draftSendTime={draftSendTime}
              setDraftSendTime={setDraftSendTime}
              composerTextareaRef={composerTextareaRef}
              composerPillRef={composerPillRef}
              galleryInputRef={galleryInputRef}
              stickerInputRef={stickerInputRef}
              onEmitData={emitData}
              onAppendMessage={appendMessage}
              onSendDraftOrStaged={handleSendDraftOrStaged}
              onSendButtonClick={handleSendButtonClick}
              onSendButtonDoubleClick={handleSendButtonDoubleClick}
              onOpenAddSheet={() => setIsAddSheetOpen(true)}
            />
          </div>

          {(() => {
            if (!menuState || !onChange || isPip) return null;
            const activeMsg = messages[menuState.index];
            if (!activeMsg) return null;
            const activeIsMe = activeMsg.sender === 'me';
            const activeId = activeMsg.id || String(menuState.index);
            return (
              <ChatBubbleContextMenu
                isOpen={true}
                anchorRect={menuState.rect}
                onClose={() => {
                  setMenuState(null);
                  dragControls.setActiveBubbleIndex(null);
                }}
                isOutgoing={activeIsMe}
                activeReaction={activeMsg.reactionEmoji}
                onSelectReaction={(emoji) => {
                  const updated = messages.map((m, idx) =>
                    idx === menuState.index ? { ...m, reactionEmoji: emoji || undefined } : m
                  );
                  commitMessages(updated);
                }}
                onReply={() => {
                  setReplyDraft({
                    senderName: activeIsMe ? (isId ? 'Anda' : 'You') : (chatPartnerName || (isId ? 'Pengguna' : 'User')),
                    text: activeMsg.text || activeMsg.caption || activeMsg.timestamp || (isId ? 'Pesan' : 'Message'),
                  });
                }}
                onEditText={
                  activeMsg.type === 'text' || activeMsg.type === 'timestamp' || activeMsg.type === 'system'
                    ? () => {
                        if (activeMsg.type === 'timestamp') {
                          const val = activeMsg.timestamp || '';
                          const updated = messages.map((m, idx) =>
                            idx === menuState.index ? { ...m, text: val || (isId ? 'Hari ini 21:06' : 'Today 9:06 PM') } : m
                          );
                          commitMessages(updated);
                        }
                        handleStartEditing(activeId, activeMsg.text || activeMsg.timestamp || '');
                      }
                    : undefined
                }
                onChangeSender={() => handleToggleMessageSide(menuState.index)}
                currentTime={activeMsg.time || activeMsg.timestamp || ''}
                onSaveTime={(newTime) => {
                  const updated = messages.map((m, idx) =>
                    idx === menuState.index
                      ? m.type === 'timestamp'
                        ? { ...m, timestamp: newTime }
                        : { ...m, time: newTime }
                      : m
                  );
                  commitMessages(updated);
                }}
                canMoveUp={menuState.index > 0}
                canMoveDown={menuState.index < messages.length - 1}
                onMoveUp={() => handleMoveMessageUp(menuState.index)}
                onMoveDown={() => handleMoveMessageDown(menuState.index)}
                onDuplicate={() => {
                  const clone: TikTokDMMessage = {
                    ...activeMsg,
                    id: `tt-msg-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                  };
                  const next = [...messages];
                  next.splice(menuState.index + 1, 0, clone);
                  commitMessages(next);
                }}
                onToggleReadStatus={
                  activeIsMe
                    ? () => {
                        const order: TikTokDMMessageStatus[] = ['sent', 'delivered', 'seen', 'none'];
                        const cur = activeMsg.messageStatus || 'none';
                        const nextStatus = order[(order.indexOf(cur) + 1) % order.length];
                        const updated = messages.map((m, idx) =>
                          idx === menuState.index ? { ...m, messageStatus: nextStatus } : m
                        );
                        commitMessages(updated);
                      }
                    : undefined
                }
                readStatusLabel={`Status: ${activeMsg.messageStatus || (isId ? 'tidak ada' : 'none')}`}
                onDelete={() => {
                  handleDeleteMessage(menuState.index);
                  setMenuState(null);
                }}
              />
            );
          })()}

          {onChange && !isPip && (
            <ChatAddBottomSheet
              isOpen={isAddSheetOpen}
              onClose={() => setIsAddSheetOpen(false)}
              onAdd={handleAddFromSheet}
              theme={isDark ? 'dark' : 'light'}
              leftLabel={chatPartnerName?.trim() ? chatPartnerName : (isId ? 'Kamu' : 'You')}
              rightLabel={isId ? 'Saya' : 'Me'}
            />
          )}
        </div>

        {showWatermark && watermarkText && (
          <div
            className={`absolute bottom-1.5 right-3.5 text-[10px] font-mono tracking-wider pointer-events-none z-30 ${
              isDark ? 'text-neutral-600' : 'text-neutral-400'
            }`}
          >
            {watermarkText}
          </div>
        )}
      </div>
    </div>
  );
};

