import { useMemo, useRef, useState } from 'react';
import { InstagramDMData, InstagramDMMessage } from '../../../../../types';
import { ChatAddPayload } from '../../../../../components/ChatAddBottomSheet';
import { useChatBubbleDrag } from '../../../../../utils/useChatBubbleDrag';
import { useChatAutoScroll } from '../../../../../utils/useChatAutoScroll';
import { formatChatTime, cascadeMessageTime } from '../../../../../utils/chatTimeUtils';

interface UseInstagramDMPreviewParams {
  data: InstagramDMData;
  language: string;
  onUpdateMessageText?: (id: string, newText: string) => void;
  onChange?: (data: InstagramDMData) => void;
}

export function useInstagramDMPreview({
  data,
  language,
  onUpdateMessageText,
  onChange,
}: UseInstagramDMPreviewParams) {
  const messages = data.messages || [];
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState<string>('');
  const [editingTimeId, setEditingTimeId] = useState<string | null>(null);
  const [editingTimeValue, setEditingTimeValue] = useState<string>('');
  const [isAddSheetOpen, setIsAddSheetOpen] = useState(false);

  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  const groupMemberNames = useMemo(() => {
    if (!data.isGroupChat) return [];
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
    (data.groupMembers || '').split(',').forEach(add);
    messages.forEach((m) => {
      if (m.sender === 'incoming' && m.senderName) add(m.senderName);
    });
    if (data.draftSenderName) add(data.draftSenderName);
    return list;
  }, [data.isGroupChat, data.groupMembers, messages, data.draftSenderName]);

  const dragControls = useChatBubbleDrag<InstagramDMMessage>(
    messages,
    (reordered) => {
      if (onChange) onChange({ ...data, messages: reordered });
    },
    {
      containerRef: chatScrollRef,
      getItemSide: (m) => {
        if (!m) return null;
        if (m.type === 'system' || m.sender === 'system') return 'system';
        return m.sender === 'outgoing' ? 'outgoing' : 'incoming';
      },
      onDropWithSide: (fromIndex, insertIndex, targetSide, list) => {
        if (!onChange) return;
        const updated = [...list];
        const [moved] = updated.splice(fromIndex, 1);
        const isSys = moved.type === 'system' || moved.sender === 'system';
        const movedWithSide: InstagramDMMessage =
          targetSide && !isSys ? { ...moved, sender: targetSide } : moved;
        updated.splice(insertIndex, 0, movedWithSide);
        onChange({ ...data, messages: updated });
      },
    }
  );

  useChatAutoScroll(chatScrollRef, messages, data.bottomInputText, {
    editingId: editingId || editingTimeId,
  });

  const handleStartEditing = (msgId: string, currentText: string) => {
    setEditingId(msgId);
    setEditingText(currentText || '');
  };

  const handleSaveEditing = (msgId: string, newText: string) => {
    if (onUpdateMessageText) {
      onUpdateMessageText(msgId, newText);
    } else if (onChange) {
      onChange({
        ...data,
        messages: (data.messages || []).map((m) =>
          m.id === msgId ? { ...m, text: newText } : m
        ),
      });
    }
    setEditingId(null);
  };

  const handleCancelEditing = () => {
    setEditingId(null);
    setEditingText('');
  };

  const handleMoveMessageUp = (index: number) => {
    if (index <= 0 || !data?.messages || !onChange) return;
    const newMessages = [...data.messages];
    const temp = newMessages[index];
    newMessages[index] = newMessages[index - 1];
    newMessages[index - 1] = temp;
    onChange({ ...data, messages: newMessages });
  };

  const handleMoveMessageDown = (index: number) => {
    if (!data?.messages || index >= data.messages.length - 1 || !onChange) return;
    const newMessages = [...data.messages];
    const temp = newMessages[index];
    newMessages[index] = newMessages[index + 1];
    newMessages[index + 1] = temp;
    onChange({ ...data, messages: newMessages });
  };

  const handleToggleMessageSide = (index: number) => {
    if (!data?.messages || index < 0 || index >= data.messages.length || !onChange) return;
    const newMessages = [...data.messages];
    const currentMsg = newMessages[index];
    const newSender = (currentMsg.sender || 'incoming') === 'outgoing' ? 'incoming' : 'outgoing';
    newMessages[index] = { ...currentMsg, sender: newSender };
    onChange({ ...data, messages: newMessages });
  };

  const handleStartTimeEditing = (msgId: string, currentTime?: string) => {
    setEditingTimeId(msgId);
    setEditingTimeValue(currentTime?.trim() || '');
  };

  const handleSaveTimeEditing = (msgId: string, applyToAll = false) => {
    if (!onChange || !data?.messages) {
      setEditingTimeId(null);
      return;
    }
    const targetIdx = (data.messages || []).findIndex((m, idx) => m.id === msgId || String(idx) === msgId);
    if (targetIdx !== -1) {
      const targetMsg = data.messages[targetIdx];
      const trimmed = editingTimeValue.trim();
      if (targetMsg.type === 'system' || targetMsg.sender === 'system') {
        const next = [...data.messages];
        next[targetIdx] = { ...targetMsg, text: trimmed, time: trimmed };
        onChange({ ...data, messages: next });
      } else if (!trimmed) {
        const next = [...data.messages];
        next[targetIdx] = { ...targetMsg, time: '' };
        onChange({ ...data, messages: next });
      } else {
        const cleanTime = formatChatTime(trimmed, trimmed);
        const updated = cascadeMessageTime(data.messages, targetIdx, cleanTime, applyToAll);
        onChange({ ...data, messages: updated });
      }
    }
    setEditingTimeId(null);
  };

  const handleAddFromSheet = (payload: ChatAddPayload) => {
    if (!onChange) return;
    const baseId = `ig-msg-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    const sender: 'incoming' | 'outgoing' = payload.sender;
    const chosenGroupMember =
      sender === 'incoming' && data.isGroupChat
        ? (data.draftSenderName?.trim() || groupMemberNames[0] || '')
        : '';
    const groupProps = chosenGroupMember ? { senderName: chosenGroupMember } : {};
    let newMsg: InstagramDMMessage;

    switch (payload.type) {
      case 'photo': {
        const urls =
          payload.imageUrls && payload.imageUrls.length > 0
            ? payload.imageUrls.filter((u) => Boolean(u && u.trim() !== ''))
            : payload.imageUrl
              ? [payload.imageUrl]
              : [];
        if (urls.length > 1) {
          newMsg = {
            id: baseId,
            sender,
            type: 'image',
            photoStack: urls,
            photoCount: urls.length,
            text: payload.text || undefined,
            ...groupProps,
          };
        } else {
          newMsg = {
            id: baseId,
            sender,
            type: 'image',
            imageUrl: urls[0] || '',
            text: payload.text || undefined,
            ...groupProps,
          };
        }
        break;
      }
      case 'sticker':
        newMsg = {
          id: baseId,
          sender,
          type: 'sticker',
          stickerUrl: payload.stickerUrl || '',
          text: payload.text || undefined,
          ...groupProps,
        };
        break;
      case 'voice_note':
        newMsg = {
          id: baseId,
          sender,
          type: 'voice_note',
          voiceDuration: payload.voiceDuration || '0:12',
          ...groupProps,
        };
        break;
      case 'call':
        newMsg = {
          id: baseId,
          sender,
          type: 'call',
          text: payload.text || (language === 'id' ? 'Panggilan suara' : 'Audio call'),
          ...groupProps,
        };
        break;
      case 'video_call':
        newMsg = {
          id: baseId,
          sender,
          type: 'video_call',
          text: payload.text || (language === 'id' ? 'Obrolan video' : 'Video chat'),
          ...groupProps,
        };
        break;
      case 'missed_call':
        newMsg = {
          id: baseId,
          sender,
          type: 'missed_call',
          text: payload.text || (language === 'id' ? 'Panggilan suara tak terjawab' : 'Missed audio call'),
          ...groupProps,
        };
        break;
      case 'missed_video_call':
        newMsg = {
          id: baseId,
          sender,
          type: 'missed_video_call',
          text: payload.text || (language === 'id' ? 'Obrolan video tak terjawab' : 'Missed video chat'),
          ...groupProps,
        };
        break;
      case 'deleted':
        newMsg = {
          id: baseId,
          sender,
          type: 'deleted',
          isRecalled: true,
          text: payload.text || '',
          ...groupProps,
        };
        break;
      case 'view_once':
        newMsg = {
          id: baseId,
          sender,
          type: 'view_once',
          imageUrl: payload.imageUrl || '',
          viewOnceOpened: Boolean(payload.viewOnceOpened),
          text:
            payload.text ||
            (payload.viewOnceOpened
              ? (language === 'id' ? 'Dibuka' : 'Opened')
              : payload.viewOnceMediaType === 'video'
              ? 'Video'
              : (language === 'id' ? 'Foto' : 'Photo')),
          ...groupProps,
        };
        break;
      case 'document':
        newMsg = {
          id: baseId,
          sender,
          type: 'document',
          fileName: payload.fileName || 'Document.pdf',
          fileSize: payload.fileSize || '1.2 MB',
          fileExtension: payload.fileExtension || 'PDF',
          text: payload.text || undefined,
          ...groupProps,
        };
        break;
      case 'location':
        newMsg = {
          id: baseId,
          sender,
          type: 'location',
          locationType: payload.locationType || 'pinned',
          locationName:
            payload.locationName ||
            (payload.locationType === 'live'
              ? (language === 'id' ? 'Lokasi terkini' : 'Live location')
              : (language === 'id' ? 'Lokasi Dibagikan' : 'Shared Location')),
          locationAddress: payload.locationAddress,
          locationUntil: payload.locationUntil,
          locationAvatar: payload.locationAvatar,
          ...groupProps,
        };
        break;
      case 'typing':
        newMsg = { id: baseId, sender: 'incoming', type: 'typing', ...groupProps };
        break;
      case 'system':
        newMsg = {
          id: baseId,
          sender: 'system',
          type: 'system',
          text: payload.text || (language === 'id' ? 'HARI INI' : 'TODAY'),
          time: payload.text || (language === 'id' ? 'HARI INI' : 'TODAY'),
        };
        break;
      default:
        newMsg = { id: baseId, sender, type: 'text', text: payload.text || '', ...groupProps };
    }

    onChange({
      ...data,
      messages: [...messages, newMsg],
    });
  };

  return {
    messages,
    chatScrollRef,
    groupMemberNames,
    dragControls,
    editingId,
    editingText,
    setEditingText,
    editingTimeId,
    setEditingTimeId,
    editingTimeValue,
    setEditingTimeValue,
    isAddSheetOpen,
    setIsAddSheetOpen,
    handleStartEditing,
    handleSaveEditing,
    handleCancelEditing,
    handleMoveMessageUp,
    handleMoveMessageDown,
    handleToggleMessageSide,
    handleStartTimeEditing,
    handleSaveTimeEditing,
    handleAddFromSheet,
  };
}
