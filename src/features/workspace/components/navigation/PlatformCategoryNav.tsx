import React from 'react';
import {
  Bell,
  Camera,
  Instagram,
  MessageCircle,
  MessageSquare,
  MessagesSquare,
  StickyNote,
  Youtube,
} from 'lucide-react';
import type { AppLanguage } from '../../../../context/LanguageContext';
import type { UiTheme } from '../../../../context/ThemeContext';
import {
  getFirstLiveTabForCategory,
  getNewLiveTabsForCategory,
  isCategoryLive,
  isCategoryNew,
  isTabLive,
} from '../../../../config/featureFlags';
import { NewFeatureBadge, NewFeatureDot } from '../../../../components/NewFeatureBadge';
import type { PlatformGroup, PlatformTab } from '../../../../types';

type MobileView = 'editor' | 'preview';

interface PlatformCategoryNavProps {
  uiTheme: UiTheme;
  language: AppLanguage;
  activeCategory: PlatformGroup;
  activeTab: PlatformTab;
  setActiveCategory: React.Dispatch<React.SetStateAction<PlatformGroup>>;
  setActiveTab: React.Dispatch<React.SetStateAction<PlatformTab>>;
  setMobileView: React.Dispatch<React.SetStateAction<MobileView>>;
}

interface CategoryItem {
  category: PlatformGroup;
  label: string;
  fallbackTab: PlatformTab;
  icon: React.ReactNode;
  shouldKeepActiveTab?: (activeTab: PlatformTab) => boolean;
}

const XBrandIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const TikTokBrandIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.74a4.85 4.85 0 0 1-1.01-.05z" />
  </svg>
);

const SpotifyBrandIcon = () => (
  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.627.627 0 0 1-.86.208c-2.355-1.439-5.318-1.764-8.81-.966a.627.627 0 1 1-.28-1.222c3.818-.872 7.098-.5 9.742 1.12.302.185.394.577.208.86zm1.226-2.723a.786.786 0 0 1-1.08.26c-2.695-1.656-6.804-2.135-9.992-1.167a.786.786 0 1 1-.462-1.502c3.642-1.107 8.188-.574 11.274 1.328.349.214.46.66.26 1.081zm.105-2.836C14.69 8.878 9.387 8.7 6.305 9.636a.944.944 0 0 1-.557-1.802c3.542-1.074 9.404-.863 13.14 1.355.424.251.564.799.312 1.223a.943.943 0 0 1-1.282.453z" />
  </svg>
);

const CATEGORY_ITEMS: CategoryItem[] = [
  {
    category: 'x',
    label: 'X (Twitter)',
    fallbackTab: 'twitter',
    icon: <XBrandIcon />,
    shouldKeepActiveTab: (activeTab) => (activeTab === 'twitter' || activeTab === 'twitter-profile') && isTabLive(activeTab, 'x'),
  },
  {
    category: 'instagram',
    label: 'Instagram',
    fallbackTab: 'instagram-feed',
    icon: <Instagram className="w-3.5 h-3.5 shrink-0" />,
    shouldKeepActiveTab: (activeTab) => activeTab.startsWith('instagram') && isTabLive(activeTab, 'instagram'),
  },
  {
    category: 'whatsapp',
    label: 'WhatsApp',
    fallbackTab: 'whatsapp-chat',
    icon: <MessageCircle className="w-3.5 h-3.5 shrink-0" />,
    shouldKeepActiveTab: (activeTab) => activeTab.startsWith('whatsapp') && isTabLive(activeTab, 'whatsapp'),
  },
  {
    category: 'tiktok',
    label: 'TikTok',
    fallbackTab: 'tiktok-profile',
    icon: <TikTokBrandIcon />,
    shouldKeepActiveTab: (activeTab) => activeTab.startsWith('tiktok') && isTabLive(activeTab, 'tiktok'),
  },
  { category: 'line', label: 'LINE', fallbackTab: 'line-chat', icon: <MessageSquare className="w-3.5 h-3.5 shrink-0" /> },
  { category: 'notes', label: 'Notes', fallbackTab: 'notes', icon: <StickyNote className="w-3.5 h-3.5 shrink-0" /> },
  { category: 'notifications', label: 'Notification', fallbackTab: 'push-notification', icon: <Bell className="w-3.5 h-3.5 shrink-0" /> },
  {
    category: 'spotify',
    label: 'Spotify',
    fallbackTab: 'spotify-card',
    icon: <SpotifyBrandIcon />,
    shouldKeepActiveTab: (activeTab) => activeTab.startsWith('spotify') && isTabLive(activeTab, 'spotify'),
  },
  { category: 'imessage', label: 'iMessage', fallbackTab: 'imessage', icon: <MessagesSquare className="w-3.5 h-3.5 shrink-0" /> },
  {
    category: 'youtube',
    label: 'YouTube',
    fallbackTab: 'youtube-watch',
    icon: <Youtube className="w-3.5 h-3.5 shrink-0" />,
    shouldKeepActiveTab: (activeTab) => activeTab.startsWith('youtube') && isTabLive(activeTab, 'youtube'),
  },
  { category: 'bereal', label: 'BeReal', fallbackTab: 'bereal', icon: <Camera className="w-3.5 h-3.5 shrink-0" /> },
];

export const PlatformCategoryNav: React.FC<PlatformCategoryNavProps> = ({
  uiTheme,
  language,
  activeCategory,
  activeTab,
  setActiveCategory,
  setActiveTab,
  setMobileView,
}) => {
  const handleCategoryClick = (item: CategoryItem) => {
    setActiveCategory(item.category);
    if (!item.shouldKeepActiveTab?.(activeTab)) {
      setActiveTab(getFirstLiveTabForCategory(item.category) || item.fallbackTab);
    }
    setMobileView('editor');
  };

  return (
    <div className="flex items-center gap-2 overflow-x-auto max-w-full scrollbar-none py-0.5 shrink-0 flex-nowrap">
      <div className={`flex items-center p-1 rounded-xl border text-xs font-bold shrink-0 flex-nowrap gap-1 ${
        uiTheme === 'dark' ? 'bg-slate-950 border-slate-800' : 'bg-slate-100 border-slate-200'
      }`}>
        {CATEGORY_ITEMS.filter((item) => isCategoryLive(item.category)).map((item) => {
          const isActive = activeCategory === item.category;
          const isNewCategory = isCategoryNew(item.category);
          const newSubTabsCount = isNewCategory ? 0 : getNewLiveTabsForCategory(item.category).length;
          const newSubTabsHint =
            newSubTabsCount > 0
              ? language === 'id'
                ? `${newSubTabsCount} fitur baru tersedia`
                : `${newSubTabsCount} new ${newSubTabsCount === 1 ? 'feature' : 'features'} available`
              : undefined;

          return (
            <button
              key={item.category}
              type="button"
              onClick={() => handleCategoryClick(item)}
              title={newSubTabsHint}
              className={`px-3 py-1.5 rounded-lg font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer shrink-0 ${
                isActive
                  ? 'bg-purple-600 text-white shadow-md'
                  : uiTheme === 'dark'
                    ? 'text-slate-400 hover:text-white hover:bg-slate-900/70'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {isNewCategory && <NewFeatureBadge active={isActive} compact />}
              {!isNewCategory && newSubTabsCount > 0 && (
                <NewFeatureDot active={isActive} title={newSubTabsHint} />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

