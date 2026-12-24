import { TikTokDMConversation, TikTokDMData, TikTokDMMessage } from '../types';

export const DEFAULT_VOICE_BARS = [
  0.35, 0.55, 0.85, 0.65, 0.4, 0.9, 0.72, 0.5, 0.95, 0.6, 0.45, 0.78, 0.88,
  0.52, 0.7, 0.42, 0.82, 0.64, 0.38, 0.68, 0.55, 0.4,
];

export function generateVoiceBars(seed = Date.now()): number[] {
  const bars: number[] = [];
  let state = (seed % 2147483647) || 123456;
  for (let i = 0; i < 22; i++) {
    state = (state * 48271) % 2147483647;
    const norm = 0.25 + ((state % 75) / 100);
    bars.push(Number(norm.toFixed(2)));
  }
  return bars;
}

export function getNormalizedTikTokDM(data: TikTokDMData): {
  conversations: TikTokDMConversation[];
  activeConversation: TikTokDMConversation;
} {
  const rawConvs =
    Array.isArray(data.conversations) && data.conversations.length > 0
      ? data.conversations
      : [
          {
            id: data.activeConversationId || 'tt-conv-1',
            partnerName: data.chatPartnerName || '',
            partnerUsername: data.chatPartnerUsername || '',
            partnerAvatar: data.chatPartnerAvatar || '',
            partnerStatus: data.chatPartnerStatus || '',
            isOnline: data.isOnline ?? true,
            verified: data.verified ?? 'none',
            isGroupChat: data.isGroupChat ?? false,
            groupAvatarLayout: data.groupAvatarLayout || 'double',
            groupAvatars: data.groupAvatars,
            groupMembers: data.groupMembers || '',
            groupSenderNameMode: data.groupSenderNameMode || 'auto',
            unread: false,
            unreadCount: 0,
            lastMessageOverride: '',
            lastMessageTime: '',
            messages: Array.isArray(data.messages) ? data.messages : [],
          },
        ];

  const activeId =
    data.activeConversationId &&
    rawConvs.some((c) => c.id === data.activeConversationId)
      ? data.activeConversationId
      : rawConvs[0].id;

  // Keep active conversation synced if top-level messages/partner changed externally
  const conversations = rawConvs.map((conv) => {
    if (conv.id !== activeId) return conv;
    return {
      ...conv,
      partnerName:
        data.chatPartnerName !== undefined
          ? data.chatPartnerName
          : conv.partnerName,
      partnerUsername:
        data.chatPartnerUsername !== undefined
          ? data.chatPartnerUsername
          : conv.partnerUsername,
      partnerAvatar:
        data.chatPartnerAvatar !== undefined
          ? data.chatPartnerAvatar
          : conv.partnerAvatar,
      partnerStatus:
        data.chatPartnerStatus !== undefined
          ? data.chatPartnerStatus
          : conv.partnerStatus,
      isOnline:
        data.isOnline !== undefined ? data.isOnline : conv.isOnline,
      verified:
        data.verified !== undefined ? data.verified : conv.verified,
      isGroupChat:
        data.isGroupChat !== undefined ? data.isGroupChat : conv.isGroupChat,
      groupAvatarLayout:
        data.groupAvatarLayout !== undefined ? data.groupAvatarLayout : conv.groupAvatarLayout,
      groupAvatars:
        data.groupAvatars !== undefined ? data.groupAvatars : conv.groupAvatars,
      groupMembers:
        data.groupMembers !== undefined ? data.groupMembers : conv.groupMembers,
      groupSenderNameMode:
        data.groupSenderNameMode !== undefined ? data.groupSenderNameMode : conv.groupSenderNameMode,
      messages: Array.isArray(data.messages) ? data.messages : conv.messages,
    };
  });

  const activeConversation =
    conversations.find((c) => c.id === activeId) || conversations[0];

  return { conversations, activeConversation };
}

export function patchActiveTikTokConversation(
  data: TikTokDMData,
  convPatch: Partial<TikTokDMConversation>,
  topLevelPatch?: Partial<TikTokDMData>
): TikTokDMData {
  const { conversations, activeConversation } = getNormalizedTikTokDM(data);
  const updatedConv: TikTokDMConversation = {
    ...activeConversation,
    ...convPatch,
  };

  const nextConvs = conversations.map((c) =>
    c.id === activeConversation.id ? updatedConv : c
  );

  return {
    ...data,
    ...(topLevelPatch || {}),
    activeConversationId: updatedConv.id,
    conversations: nextConvs,
    chatPartnerName: updatedConv.partnerName,
    chatPartnerUsername: updatedConv.partnerUsername,
    chatPartnerAvatar: updatedConv.partnerAvatar,
    chatPartnerStatus: updatedConv.partnerStatus,
    isOnline: updatedConv.isOnline,
    verified: updatedConv.verified,
    isGroupChat: updatedConv.isGroupChat,
    groupAvatarLayout: updatedConv.groupAvatarLayout,
    groupAvatars: updatedConv.groupAvatars,
    groupMembers: updatedConv.groupMembers,
    groupSenderNameMode: updatedConv.groupSenderNameMode,
    messages: updatedConv.messages,
  };
}

export function selectTikTokConversation(
  data: TikTokDMData,
  convId: string,
  nextViewMode?: 'inbox' | 'chat' | 'split'
): TikTokDMData {
  const { conversations } = getNormalizedTikTokDM(data);
  const target = conversations.find((c) => c.id === convId) || conversations[0];
  if (!target) return data;

  return {
    ...data,
    activeConversationId: target.id,
    conversations,
    chatPartnerName: target.partnerName,
    chatPartnerUsername: target.partnerUsername,
    chatPartnerAvatar: target.partnerAvatar,
    chatPartnerStatus: target.partnerStatus,
    isOnline: target.isOnline,
    verified: target.verified ?? 'none',
    isGroupChat: Boolean(target.isGroupChat),
    groupAvatarLayout: target.groupAvatarLayout || 'double',
    groupAvatars: target.groupAvatars,
    groupMembers: target.groupMembers,
    groupSenderNameMode: target.groupSenderNameMode || 'auto',
    messages: Array.isArray(target.messages) ? target.messages : [],
    ...(nextViewMode ? { viewMode: nextViewMode } : {}),
  };
}

export function getLastMessagePreviewText(conv: TikTokDMConversation): string {
  if (conv.lastMessageOverride && conv.lastMessageOverride.trim() !== '') {
    return conv.lastMessageOverride;
  }
  const msgs = Array.isArray(conv.messages) ? conv.messages : [];
  for (let i = msgs.length - 1; i >= 0; i--) {
    const m: TikTokDMMessage = msgs[i];
    if (m.type === 'timestamp') continue;
    const prefix = m.sender === 'me' && m.type !== 'system' ? 'You: ' : '';
    if (m.type === 'text') return `${prefix}${m.text || ''}`;
    if (m.type === 'image') return `${prefix}[Photo]`;
    if (m.type === 'video' || m.type === 'video_message') return `${prefix}[Video]`;
    if (m.type === 'voice') return `${prefix}[Voice]`;
    if (m.type === 'sticker') return `${prefix}[Sticker]`;
    if (m.type === 'gif') return `${prefix}[GIF]`;
    if (m.type === 'profile') return `${prefix}[Profile]`;
    if (m.type === 'location') return `${prefix}[Location]`;
    if (m.type === 'document') return `${prefix}${m.fileName || '[Document]'}`;
    return `${prefix}${m.text || ''}`;
  }
  return '';
}

export function readMediaFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function extractVideoFrameAndDuration(
  file: File
): Promise<{ thumbnail: string; thumbnailUrl: string; duration: string; durationText: string; videoUrl: string }> {
  return new Promise((resolve) => {
    const videoUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    video.preload = 'metadata';
    video.muted = true;
    video.playsInline = true;
    video.src = videoUrl;
    const finish = (thumb: string, dur: number) => {
      const safeDur = Number.isFinite(dur) ? Math.max(0, Math.round(dur)) : 0;
      const mins = Math.floor(safeDur / 60);
      const secs = safeDur % 60;
      const formatted = `${mins}:${String(secs).padStart(2, '0')}`;
      resolve({
        thumbnail: thumb,
        thumbnailUrl: thumb,
        duration: formatted,
        durationText: formatted,
        videoUrl,
      });
    };
    video.onloadeddata = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 320;
        canvas.height = video.videoHeight || 568;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          finish(canvas.toDataURL('image/jpeg', 0.8), video.duration || 0);
          return;
        }
      } catch {
        // ignore canvas error
      }
      finish('', video.duration || 0);
    };
    video.onerror = () => finish('', 0);
  });
}
