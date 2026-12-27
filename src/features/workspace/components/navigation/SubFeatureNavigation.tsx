import React from 'react';
import {
  Bell,
  Camera,
  CircleDashed,
  Eye,
  Film,
  Heart,
  Home,
  Image,
  Inbox,
  List,
  ListMusic,
  MessageCircle,
  MessageSquare,
  MessagesSquare,
  Phone,
  PlaySquare,
  Radio,
  Search,
  Send,
  StickyNote,
  Tv,
  User,
  UserCheck,
  Video,
} from 'lucide-react';
import type { AppLanguage } from '../../../../context/LanguageContext';
import type { UiTheme } from '../../../../context/ThemeContext';
import { getCategoryForTab, isTabLive, isTabNew, isValidPlatformCategory } from '../../../../config/featureFlags';
import { NewFeatureBadge } from '../../../../components/NewFeatureBadge';
import type { PlatformGroup, PlatformTab } from '../../../../types';

type MobileView = 'editor' | 'preview';

interface SubFeatureNavigationProps {
  uiTheme: UiTheme;
  language: AppLanguage;
  activeCategory: PlatformGroup;
  activeTab: PlatformTab;
  setActiveTab: React.Dispatch<React.SetStateAction<PlatformTab>>;
  setMobileView: React.Dispatch<React.SetStateAction<MobileView>>;
}

interface SubFeatureItem {
  tab: PlatformTab;
  category: PlatformGroup;
  label: (language: AppLanguage) => string;
  isActive?: (activeTab: PlatformTab) => boolean;
  icon?: React.ReactNode;
}

const SpotifyIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.627.627 0 0 1-.86.208c-2.355-1.439-5.318-1.764-8.81-.966a.627.627 0 1 1-.28-1.222c3.818-.872 7.098-.5 9.742 1.12.302.185.394.577.208.86zm1.226-2.723a.786.786 0 0 1-1.08.26c-2.695-1.656-6.804-2.135-9.992-1.167a.786.786 0 1 1-.462-1.502c3.642-1.107 8.188-.574 11.274 1.328.349.214.46.66.26 1.081zm.105-2.836C14.69 8.878 9.387 8.7 6.305 9.636a.944.944 0 0 1-.557-1.802c3.542-1.074 9.404-.863 13.14 1.355.424.251.564.799.312 1.223a.943.943 0 0 1-1.282.453z" />
  </svg>
);

const SUB_FEATURES: Record<PlatformGroup, SubFeatureItem[]> = {
  x: [
    { tab: 'twitter', category: 'x', label: (language) => language === 'id' ? 'Tweet / Postingan' : 'Tweet / Post', icon: <MessageSquare className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'twitter-profile', category: 'x', label: (language) => language === 'id' ? 'Profil' : 'Profile', icon: <User className="w-3.5 h-3.5 shrink-0" /> },
  ],
  instagram: [
    { tab: 'instagram-home', category: 'instagram', label: () => 'Home', icon: <Home className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-search', category: 'instagram', label: () => 'Search', icon: <Search className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-reels', category: 'instagram', label: () => 'Reels', icon: <Film className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-feed', category: 'instagram', label: (language) => language === 'id' ? 'Feed / Beranda' : 'Feed', icon: <Image className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-feed-comments', category: 'instagram', label: (language) => language === 'id' ? 'Komentar Feed' : 'Feed Comments', icon: <MessageCircle className="w-3.5 h-3.5 shrink-0" /> },
    {
      tab: 'instagram-story',
      category: 'instagram',
      label: (language) => language === 'id' ? 'Cerita' : 'Story',
      icon: <CircleDashed className="w-3.5 h-3.5 shrink-0" />,
      isActive: (activeTab) => activeTab === 'instagram-story' || activeTab === 'instagram-story-reply',
    },
    { tab: 'instagram-story-viewers', category: 'instagram', label: (language) => language === 'id' ? 'Penonton Story' : 'Story Viewers', icon: <Eye className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-profile', category: 'instagram', label: (language) => language === 'id' ? 'Profil' : 'Profile', icon: <User className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-own-profile', category: 'instagram', label: (language) => language === 'id' ? 'Profil Saya' : 'Own Profile', icon: <UserCheck className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-live', category: 'instagram', label: () => 'Live', icon: <Radio className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-notes', category: 'instagram', label: () => 'Notes', icon: <StickyNote className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-activity', category: 'instagram', label: (language) => language === 'id' ? 'Aktivitas' : 'Activity', icon: <Heart className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-dm', category: 'instagram', label: (language) => language === 'id' ? 'Pesan Langsung (DM)' : 'Direct Messages', icon: <Send className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'instagram-dm-inbox', category: 'instagram', label: () => 'DM Inbox', icon: <Inbox className="w-3.5 h-3.5 shrink-0" /> },
  ],
  whatsapp: [
    { tab: 'whatsapp-chat', category: 'whatsapp', label: (language) => language === 'id' ? 'Obrolan' : 'Chat', icon: <MessageCircle className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'whatsapp-chat-list', category: 'whatsapp', label: () => 'Chat List', icon: <List className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'whatsapp-call', category: 'whatsapp', label: (language) => language === 'id' ? 'Panggilan' : 'Call', icon: <Phone className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'whatsapp-video-call', category: 'whatsapp', label: () => 'Video Call', icon: <Video className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'whatsapp-status', category: 'whatsapp', label: () => 'Status', icon: <CircleDashed className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'whatsapp-viewers', category: 'whatsapp', label: (language) => language === 'id' ? 'Penonton Status' : 'Status Viewers', icon: <Eye className="w-3.5 h-3.5 shrink-0" /> },
  ],
  tiktok: [
    { tab: 'tiktok-profile', category: 'tiktok', label: (language) => language === 'id' ? 'Profil' : 'Profile', icon: <User className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'tiktok-feed-live', category: 'tiktok', label: () => 'FYP Live', icon: <Tv className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'tiktok-live', category: 'tiktok', label: () => 'LIVE', icon: <Radio className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'tiktok-fyp', category: 'tiktok', label: (language) => language === 'id' ? 'Beranda FYP' : 'Home Page', icon: <PlaySquare className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'tiktok-comments', category: 'tiktok', label: (language) => language === 'id' ? 'Komentar Video' : 'Video Comments', icon: <MessageCircle className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'tiktok-dm', category: 'tiktok', label: (language) => language === 'id' ? 'Pesan Langsung (DM)' : 'Direct Message', icon: <Send className="w-3.5 h-3.5 shrink-0" /> },
  ],
  ios: [],
  line: [
    { tab: 'line-chat', category: 'line', label: () => 'LINE Chat', icon: <MessageSquare className="w-3.5 h-3.5 shrink-0" /> },
  ],
  notes: [
    { tab: 'notes', category: 'notes', label: (language) => language === 'id' ? 'Catatan' : 'Notes', icon: <StickyNote className="w-3.5 h-3.5 shrink-0" /> },
  ],
  notifications: [
    { tab: 'push-notification', category: 'notifications', label: (language) => language === 'id' ? 'Banner Notifikasi Melayang' : 'Push Notification Banner', icon: <Bell className="w-3.5 h-3.5 shrink-0" /> },
  ],
  spotify: [
    { tab: 'spotify-card', category: 'spotify', label: () => 'Spotify Player Card', icon: <SpotifyIcon /> },
    { tab: 'spotify-playlist', category: 'spotify', label: () => 'Spotify Playlist', icon: <ListMusic className="w-3.5 h-3.5 shrink-0" /> },
  ],
  imessage: [
    { tab: 'imessage', category: 'imessage', label: () => 'iMessage / SMS', icon: <MessagesSquare className="w-3.5 h-3.5 shrink-0" /> },
  ],
  youtube: [
    { tab: 'youtube-watch', category: 'youtube', label: () => 'Video Watch', icon: <PlaySquare className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'youtube-channel', category: 'youtube', label: () => 'YouTube Channel', icon: <Tv className="w-3.5 h-3.5 shrink-0" /> },
    { tab: 'youtube-shorts', category: 'youtube', label: () => 'Watch Short', icon: <Film className="w-3.5 h-3.5 shrink-0" /> },
  ],
  bereal: [
    { tab: 'bereal', category: 'bereal', label: () => 'BeReal.', icon: <Camera className="w-3.5 h-3.5 shrink-0" /> },
  ],
};

const getFeatureLabel = (category: PlatformGroup, language: AppLanguage) => {
  const labels: Record<PlatformGroup, { en: string; id: string }> = {
    x: { en: 'X Features:', id: 'Fitur X:' },
    instagram: { en: 'Instagram Features:', id: 'Fitur Instagram:' },
    whatsapp: { en: 'WhatsApp Features:', id: 'Fitur WhatsApp:' },
    tiktok: { en: 'TikTok Features:', id: 'Fitur TikTok:' },
    ios: { en: 'iOS Features:', id: 'Fitur iOS:' },
    line: { en: 'LINE Features:', id: 'Fitur LINE:' },
    notes: { en: 'NOTES:', id: 'NOTES:' },
    notifications: { en: 'NOTIFICATION:', id: 'NOTIFICATION:' },
    spotify: { en: 'Spotify Features:', id: 'Fitur Spotify:' },
    imessage: { en: 'iMessage Features:', id: 'Fitur iMessage:' },
    youtube: { en: 'YouTube Features:', id: 'Fitur YouTube:' },
    bereal: { en: 'BeReal Features:', id: 'Fitur BeReal:' },
  };

  const safeLang: AppLanguage = language === 'id' ? 'id' : 'en';
  const entry = labels[category] || labels.x;
  return entry[safeLang];
};

export const SubFeatureNavigation: React.FC<SubFeatureNavigationProps> = ({
  uiTheme,
  language,
  activeCategory,
  activeTab,
  setActiveTab,
  setMobileView,
}) => {
  const effectiveCategory: PlatformGroup = isValidPlatformCategory(activeCategory)
    ? activeCategory
    : getCategoryForTab(activeTab);
  const subFeatureItems = SUB_FEATURES[effectiveCategory] || [];

  return (
    <div className={`mt-2.5 border-t pt-2 w-full flex items-center gap-1.5 overflow-x-auto ${
      uiTheme === 'dark' ? 'border-slate-800/80' : 'border-slate-200/80'
    }`}>
      <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 shrink-0 mr-1.5">
        {getFeatureLabel(effectiveCategory, language)}
      </span>

      {subFeatureItems
        .filter((item) => isTabLive(item.tab, item.category))
        .map((item) => {
          const isActive = item.isActive?.(activeTab) ?? activeTab === item.tab;
          const isNew = isTabNew(item.tab, item.category);

          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => {
                setActiveTab(item.tab);
                setMobileView('editor');
              }}
              className={`px-3 py-1 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-purple-600 text-white shadow-xs'
                  : uiTheme === 'dark' ? 'text-slate-400 hover:text-white hover:bg-slate-800' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
              }`}
            >
              {item.icon}
              <span>{item.label(language)}</span>
              {isNew && <NewFeatureBadge active={isActive} compact />}
            </button>
          );
        })}
    </div>
  );
};

