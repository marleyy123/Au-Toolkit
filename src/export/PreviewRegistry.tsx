import React, { useLayoutEffect } from 'react';
import type { PlatformTab } from '../types';
import { TwitterPreview } from '../features/twitter/components/tweet/TwitterPreview';
import { TwitterProfilePreview } from '../features/twitter/components/profile/TwitterProfilePreview';
import { InstagramHomePreview } from '../features/instagram/components/home/InstagramHomePreview';
import { InstagramSearchPreview } from '../features/instagram/components/search/InstagramSearchPreview';
import { InstagramReelsPreview } from '../features/instagram/components/reels/InstagramReelsPreview';
import { InstagramFeedPreview } from '../features/instagram/components/feed/InstagramFeedPreview';
import { InstagramStoryPreview } from '../features/instagram/components/story/InstagramStoryPreview';
import { InstagramStoryReplyPreview } from '../features/instagram/components/storyReply/InstagramStoryReplyPreview';
import { InstagramStoryViewersPreview } from '../features/instagram/components/storyViewers/InstagramStoryViewersPreview';
import { InstagramProfilePreview } from '../features/instagram/components/profile/InstagramProfilePreview';
import { InstagramOwnProfilePreview } from '../components/InstagramOwnProfilePreview';
import { InstagramLivePreview } from '../features/instagram/components/live/InstagramLivePreview';
import { InstagramNotesPreview } from '../features/instagram/components/notes/InstagramNotesPreview';
import { InstagramActivityPreview } from '../features/instagram/components/activity/InstagramActivityPreview';
import { InstagramDMPreview } from '../features/instagram/components/dm/InstagramDMPreview';
import { InstagramDMInboxPreview } from '../features/instagram/components/dmInbox/InstagramDMInboxPreview';
import { InstagramFeedCommentsPreview } from '../features/instagram/components/feedComments/InstagramFeedCommentsPreview';
import { WhatsAppChatPreview } from '../features/whatsapp/components/whatsappChat/WhatsAppChatPreview';
import { WhatsAppCallPreview } from '../features/whatsapp/components/whatsappCall/WhatsAppCallPreview';
import { WhatsAppStatusPreview } from '../features/whatsapp/components/whatsappStatus/WhatsAppStatusPreview';
import { WhatsAppViewersPreview } from '../features/whatsapp/components/whatsappViewers/WhatsAppViewersPreview';
import { TikTokProfilePreview } from '../features/tiktok/components/profile/TikTokProfilePreview';
import { TikTokFeedLivePreview } from '../features/tiktok/components/feedLive/TikTokFeedLivePreview';
import { TikTokLivePreview } from '../features/tiktok/components/live/TikTokLivePreview';
import { TikTokFypPreview } from '../features/tiktok/components/fyp/TikTokFypPreview';
import { IOSLockscreenPreview } from '../features/ios/components/lockscreen/IOSLockscreenPreview';
import { LineChatPreview } from '../features/line/components/chat/LineChatPreview';
import { NotesPreview } from '../features/notes/components/notes/NotesPreview';
import { PushNotificationPreview } from '../features/notifications/components/pushNotification/PushNotificationPreview';
import { SpotifyPlayerPreview } from '../features/spotify/components/player/SpotifyPlayerPreview';
import { SpotifyPlaylistPreview } from '../features/spotify/components/playlist/SpotifyPlaylistPreview';
import { WhatsAppChatListPreview } from '../features/whatsapp/components/whatsappChatList/WhatsAppChatListPreview';
import { WhatsAppVideoCallPreview } from '../features/whatsapp/components/whatsappVideoCall/WhatsAppVideoCallPreview';
import { TikTokCommentsPreview } from '../features/tiktok/components/comments/TikTokCommentsPreview';
import { TikTokDMPreview } from '../features/tiktok/TikTokDMPreview';
import { IMessageChatPreview } from '../features/imessage/IMessageChatPreview';
import { YouTubeChannelPreview } from '../features/youtube/YouTubeChannelPreview';
import { YouTubeWatchPreview } from '../features/youtube/YouTubeWatchPreview';
import { YouTubeShortsPreview } from '../features/youtube/YouTubeShortsPreview';
import { BeRealPreview } from '../features/bereal/BeRealPreview';
import { registerExportContext } from './exportContext';
import { useResolvedMediaData } from '../utils/useResolvedMediaData';

export interface PreviewRegistryHandlers {
  onChange?: (value: any) => void;
  onUpdateMessageText?: (id: string, text: string) => void;
  onToggleLike?: () => void;
  onToggleBookmark?: () => void;
  onToggleFollow?: () => void;
}

interface PreviewRegistryProps {
  previewKey: PlatformTab;
  data: any;
  previewRef: React.RefObject<HTMLDivElement | null>;
  fontCss: string;
  handlers?: PreviewRegistryHandlers;
}

export function PreviewRegistry({
  previewKey,
  data,
  previewRef,
  fontCss,
  handlers = {},
}: PreviewRegistryProps) {
  const resolvedData = useResolvedMediaData(data);

  useLayoutEffect(() => {
    const el = previewRef.current;
    if (el) {
      registerExportContext(el, { previewKey, data, fontCss });

      const isTextScalableTab =
        previewKey === 'twitter' ||
        previewKey === 'twitter-profile' ||
        previewKey.startsWith('instagram-');

      if (isTextScalableTab) {
        const legacyScale =
          data?.previewTextSize === 'sm'
            ? 90
            : data?.previewTextSize === 'lg'
            ? 115
            : data?.previewTextSize === 'xl'
            ? 130
            : 100;
        const rawPct =
          typeof data?.textScale === 'number' && Number.isFinite(data.textScale)
            ? Math.min(150, Math.max(75, data.textScale))
            : legacyScale;
        if (rawPct !== 100) {
          el.setAttribute('data-au-text-scale', 'true');
          el.style.setProperty('--au-text-scale', (rawPct / 100).toFixed(3));
        } else {
          el.removeAttribute('data-au-text-scale');
          el.style.removeProperty('--au-text-scale');
        }
      } else {
        el.removeAttribute('data-au-text-scale');
        el.style.removeProperty('--au-text-scale');
      }
    }
  }, [data, fontCss, previewKey, previewRef]);

  const shared = { data: resolvedData, previewRef: previewRef as any };
  const sharedWithChange: any = { ...shared, onChange: handlers.onChange };
  switch (previewKey) {
    case 'twitter':
      return <TwitterPreview {...shared} onChange={handlers.onChange} />;
    case 'twitter-profile':
      return <TwitterProfilePreview {...shared} onChange={handlers.onChange} />;
    case 'instagram-home':
      return <InstagramHomePreview {...shared} onChange={handlers.onChange} />;
    case 'instagram-search':
      return <InstagramSearchPreview {...shared} onChange={handlers.onChange} />;
    case 'instagram-reels':
      return <InstagramReelsPreview {...shared} onChange={handlers.onChange} />;
    case 'instagram-feed':
      return <InstagramFeedPreview {...sharedWithChange} />;
    case 'instagram-story':
      return <InstagramStoryPreview {...sharedWithChange} />;
    case 'instagram-story-reply':
      return <InstagramStoryReplyPreview ref={previewRef} data={resolvedData} onChange={handlers.onChange} />;
    case 'instagram-story-viewers':
      return <InstagramStoryViewersPreview {...sharedWithChange} />;
    case 'instagram-profile':
      return <InstagramProfilePreview {...sharedWithChange} />;
    case 'instagram-own-profile':
      return <InstagramOwnProfilePreview {...sharedWithChange} />;
    case 'instagram-live':
      return <InstagramLivePreview {...sharedWithChange} />;
    case 'instagram-notes':
      return <InstagramNotesPreview {...({ ref: previewRef as any, data: resolvedData, onChange: handlers.onChange } as any)} />;
    case 'instagram-activity':
      return <InstagramActivityPreview {...sharedWithChange} />;
    case 'instagram-dm':
      return <InstagramDMPreview {...shared} onUpdateMessageText={handlers.onUpdateMessageText} onChange={handlers.onChange} />;
    case 'instagram-dm-inbox':
      return <InstagramDMInboxPreview {...sharedWithChange} />;
    case 'instagram-feed-comments':
      return <InstagramFeedCommentsPreview {...sharedWithChange} />;
    case 'whatsapp-chat':
      return <WhatsAppChatPreview {...shared} onUpdateMessageText={handlers.onUpdateMessageText} onChange={handlers.onChange} />;
    case 'whatsapp-call':
      return <WhatsAppCallPreview {...shared} onChange={handlers.onChange} />;
    case 'whatsapp-status':
      return <WhatsAppStatusPreview {...shared} onChange={handlers.onChange} />;
    case 'whatsapp-viewers':
      return <WhatsAppViewersPreview {...shared} onChange={handlers.onChange} />;
    case 'tiktok-profile':
      return <TikTokProfilePreview {...shared} onChange={handlers.onChange} />;
    case 'tiktok-feed-live':
      return <TikTokFeedLivePreview {...shared} />;
    case 'tiktok-live':
      return <TikTokLivePreview {...shared} onChange={handlers.onChange} />;
    case 'tiktok-fyp':
      return <TikTokFypPreview {...shared} onToggleLike={handlers.onToggleLike} onToggleBookmark={handlers.onToggleBookmark} onToggleFollow={handlers.onToggleFollow} />;
    case 'ios-lockscreen':
      return <IOSLockscreenPreview {...shared} onChange={handlers.onChange} />;
    case 'line-chat':
      return <LineChatPreview {...shared} onChange={handlers.onChange} onUpdateMessageText={handlers.onUpdateMessageText} />;
    case 'notes':
      return <NotesPreview {...shared} onChange={handlers.onChange} />;
    case 'push-notification':
      return <PushNotificationPreview {...shared} onChange={handlers.onChange} />;
    case 'spotify-card':
      return <SpotifyPlayerPreview {...shared} onChange={handlers.onChange} />;
    case 'spotify-playlist':
      return <SpotifyPlaylistPreview {...shared} onChange={handlers.onChange} />;
    case 'whatsapp-chat-list':
      return <WhatsAppChatListPreview {...shared} onChange={handlers.onChange} />;
    case 'whatsapp-video-call':
      return <WhatsAppVideoCallPreview {...shared} onChange={handlers.onChange} />;
    case 'tiktok-comments':
      return <TikTokCommentsPreview {...shared} onChange={handlers.onChange} />;
    case 'tiktok-dm':
      return <TikTokDMPreview {...shared} onChange={handlers.onChange} />;
    case 'imessage':
      return <IMessageChatPreview {...shared} onChange={handlers.onChange} />;
    case 'youtube-channel':
      return <YouTubeChannelPreview {...shared} onChange={handlers.onChange} />;
    case 'youtube-watch':
      return <YouTubeWatchPreview {...shared} onChange={handlers.onChange} />;
    case 'youtube-shorts':
      return <YouTubeShortsPreview {...shared} onChange={handlers.onChange} />;
    case 'bereal':
      return <BeRealPreview {...shared} onChange={handlers.onChange} />;
    default:
      return null;
  }
}
