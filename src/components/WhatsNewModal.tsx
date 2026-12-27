import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Camera,
  FolderTree,
  Instagram,
  MessageCircle,
  MessageSquarePlus,
  MessagesSquare,
  Sparkles,
  X,
  Youtube,
} from 'lucide-react';
import type { AppLanguage } from '../context/LanguageContext';
import type { UiTheme } from '../context/ThemeContext';
import { isCategoryLive, isTabLive } from '../config/featureFlags';
import type { PlatformGroup, PlatformTab } from '../types';
import { NewFeatureBadge } from './NewFeatureBadge';

interface WhatsNewModalProps {
  isOpen: boolean;
  onClose: () => void;
  uiTheme: UiTheme;
  language: AppLanguage;
  onNavigateToFeature: (category: PlatformGroup, tab: PlatformTab) => void;
}

interface HighlightFeatureItem {
  category: PlatformGroup;
  tab: PlatformTab;
  title: { id: string; en: string };
  subtitle: { id: string; en: string };
  badge?: string;
}

const NEW_PLATFORM_ITEMS: HighlightFeatureItem[] = [
  {
    category: 'imessage',
    tab: 'imessage',
    title: { id: 'iMessage & SMS', en: 'iMessage & SMS' },
    subtitle: {
      id: 'Chat iOS lengkap dengan efek glass/blur, tapback, preset, & tema kustom',
      en: 'iOS chat mockup with glass/blur style, tapbacks, presets & custom themes',
    },
  },
  {
    category: 'youtube',
    tab: 'youtube-watch',
    title: { id: 'YouTube (Watch, Channel, Shorts)', en: 'YouTube (Watch, Channel, Shorts)' },
    subtitle: {
      id: 'Buat halaman tonton video, profil channel, hingga pemutar YouTube Shorts',
      en: 'Create video watch pages, channel profiles, and YouTube Shorts players',
    },
  },
  {
    category: 'bereal',
    tab: 'bereal',
    title: { id: 'BeReal.', en: 'BeReal.' },
    subtitle: {
      id: 'Postingan kamera ganda depan & belakang ala BeReal lengkap dengan reaksi',
      en: 'Dual-camera front & back BeReal post mockup with reactions & layout options',
    },
  },
];

const NEW_SUBFEATURE_ITEMS: HighlightFeatureItem[] = [
  {
    category: 'tiktok',
    tab: 'tiktok-dm',
    title: { id: 'TikTok Direct Message', en: 'TikTok Direct Message' },
    subtitle: {
      id: 'Obrolan DM & grup TikTok lengkap dengan tema, stiker, & kartu profil',
      en: 'TikTok DM & group chat with themes, stickers & profile cards',
    },
  },
  {
    category: 'tiktok',
    tab: 'tiktok-comments',
    title: { id: 'TikTok Komentar Video', en: 'TikTok Video Comments' },
    subtitle: {
      id: 'Kolom komentar video TikTok dengan balasan & jumlah suka',
      en: 'TikTok video comments sheet with nested replies & like counts',
    },
  },
  {
    category: 'instagram',
    tab: 'instagram-home',
    title: { id: 'Instagram Home', en: 'Instagram Home' },
    subtitle: {
      id: 'Beranda feed utama Instagram lengkap dengan bar Stories',
      en: 'Instagram Home feed view complete with the Stories bar',
    },
  },
  {
    category: 'instagram',
    tab: 'instagram-search',
    title: { id: 'Instagram Search', en: 'Instagram Search' },
    subtitle: {
      id: 'Tampilan halaman Explore & hasil pencarian Instagram',
      en: 'Instagram Explore & Search results mockup editor',
    },
  },
  {
    category: 'instagram',
    tab: 'instagram-reels',
    title: { id: 'Instagram Reels', en: 'Instagram Reels' },
    subtitle: {
      id: 'Pemutar video vertikal Instagram Reels lengkap dengan overlay',
      en: 'Vertical Instagram Reels viewer mockup with interactive overlays',
    },
  },
  {
    category: 'whatsapp',
    tab: 'whatsapp-chat-list',
    title: { id: 'WhatsApp Chat List', en: 'WhatsApp Chat List' },
    subtitle: {
      id: 'Daftar obrolan WhatsApp dengan pesan belum dibaca & pin',
      en: 'WhatsApp conversation inbox list with unread badges & pins',
    },
  },
  {
    category: 'whatsapp',
    tab: 'whatsapp-video-call',
    title: { id: 'WhatsApp Video Call', en: 'WhatsApp Video Call' },
    subtitle: {
      id: 'Layar panggilan video WhatsApp dengan kamera PiP',
      en: 'WhatsApp video call screen mockup with PiP preview',
    },
  },
  {
    category: 'x',
    tab: 'twitter-profile',
    title: { id: 'X (Twitter) Profil', en: 'X (Twitter) Profile' },
    subtitle: {
      id: 'Halaman profil X lengkap dengan banner, bio, & statistik',
      en: 'Full X profile page editor with banner, bio & stats',
    },
  },
  {
    category: 'spotify',
    tab: 'spotify-playlist',
    title: { id: 'Spotify Playlist', en: 'Spotify Playlist' },
    subtitle: {
      id: 'Tampilan daftar putar Spotify estetis dengan daftar lagu kustom',
      en: 'Aesthetic Spotify playlist view with customizable track list',
    },
  },
];

const RECENT_UPGRADE_ITEMS = [
  {
    icon: FolderTree,
    title: { id: 'Subfolder & Sinkronisasi Cloud', en: 'Subfolders & Cloud Sync' },
    description: {
      id: 'Susun proyek AU lebih rapi dengan subfolder bersarang yang tersinkronisasi otomatis.',
      en: 'Organize AU projects neatly with nested subfolders synced automatically to the cloud.',
    },
  },
  {
    icon: MessageSquarePlus,
    title: { id: 'Kontrol Chat Interaktif & Lampiran Lengkap', en: 'Interactive Chat & Rich Attachments' },
    description: {
      id: 'Geser sisi bubble langsung di preview, tambah polling, voice note, view once, kontak, & reaksi.',
      en: 'Shift bubbles directly in preview, add polls, voice notes, view-once media, contacts & reactions.',
    },
  },
];

const getPlatformIcon = (category: PlatformGroup) => {
  switch (category) {
    case 'imessage':
      return <MessagesSquare className="w-4 h-4 text-sky-500 shrink-0" />;
    case 'youtube':
      return <Youtube className="w-4 h-4 text-rose-500 shrink-0" />;
    case 'bereal':
      return <Camera className="w-4 h-4 text-amber-500 shrink-0" />;
    case 'instagram':
      return <Instagram className="w-4 h-4 text-fuchsia-500 shrink-0" />;
    case 'whatsapp':
      return <MessageCircle className="w-4 h-4 text-emerald-500 shrink-0" />;
    default:
      return <Sparkles className="w-4 h-4 text-purple-500 shrink-0" />;
  }
};

export const WhatsNewModal: React.FC<WhatsNewModalProps> = ({
  isOpen,
  onClose,
  uiTheme,
  language,
  onNavigateToFeature,
}) => {
  const isDark = uiTheme === 'dark';
  const lang = language === 'id' ? 'id' : 'en';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === 'undefined') return null;

  const livePlatforms = NEW_PLATFORM_ITEMS.filter(
    (item) => isCategoryLive(item.category) && isTabLive(item.tab, item.category)
  );
  const liveSubFeatures = NEW_SUBFEATURE_ITEMS.filter((item) => isTabLive(item.tab, item.category));

  const handleSelect = (category: PlatformGroup, tab: PlatformTab) => {
    onNavigateToFeature(category, tab);
    onClose();
  };

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-xs p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="whats-new-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-2xl border shadow-2xl overflow-hidden flex flex-col max-h-[86vh] ${
          isDark
            ? 'bg-slate-900 border-slate-800 text-slate-100'
            : 'bg-white border-slate-200 text-slate-900'
        }`}
      >
        {/* Header */}
        <div
          className={`px-5 py-4 border-b flex items-center justify-between gap-3 shrink-0 ${
            isDark ? 'border-slate-800 bg-slate-900/95' : 'border-slate-100 bg-slate-50/80'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 text-white flex items-center justify-center shadow-sm shrink-0">
              <Sparkles className="w-4.5 h-4.5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h2 id="whats-new-modal-title" className="text-base font-extrabold tracking-tight truncate">
                  {lang === 'id' ? 'Yang Baru di AU Toolkit' : "What's New in AU Toolkit"}
                </h2>
                <NewFeatureBadge />
              </div>
              <p className={`text-xs ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                {lang === 'id'
                  ? 'Klik fitur mana saja di bawah untuk langsung mencobanya'
                  : 'Click any feature below to jump right in and try it'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'id' ? 'Tutup' : 'Close'}
            className={`p-2 rounded-xl transition-colors cursor-pointer shrink-0 ${
              isDark ? 'hover:bg-slate-800 text-slate-400 hover:text-white' : 'hover:bg-slate-200/70 text-slate-500 hover:text-slate-900'
            }`}
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5">
          {livePlatforms.length > 0 && (
            <section className="space-y-2.5">
              <h3 className={`text-[11px] font-extrabold uppercase tracking-wider ${isDark ? 'text-purple-300' : 'text-purple-700'}`}>
                {lang === 'id' ? 'Platform Baru' : 'New Platforms'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {livePlatforms.map((item) => (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => handleSelect(item.category, item.tab)}
                    className={`group text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isDark
                        ? 'bg-slate-800/60 border-slate-700/80 hover:border-purple-500/70 hover:bg-slate-800'
                        : 'bg-slate-50/70 border-slate-200 hover:border-purple-400 hover:bg-purple-50/40'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1.5">
                        <span className="inline-flex items-center gap-1.5 font-bold text-xs">
                          {getPlatformIcon(item.category)}
                          <span>{item.title[lang]}</span>
                        </span>
                        <NewFeatureBadge compact />
                      </div>
                      <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.subtitle[lang]}
                      </p>
                    </div>
                    <span className={`inline-flex items-center gap-1 text-[11px] font-bold ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                      <span>{lang === 'id' ? 'Coba sekarang' : 'Try now'}</span>
                      <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {liveSubFeatures.length > 0 && (
            <section className="space-y-2.5">
              <h3 className={`text-[11px] font-extrabold uppercase tracking-wider ${isDark ? 'text-fuchsia-300' : 'text-fuchsia-700'}`}>
                {lang === 'id' ? 'Fitur & Tab Baru' : 'New Tabs & Generators'}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {liveSubFeatures.map((item) => (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => handleSelect(item.category, item.tab)}
                    className={`group text-left p-3 rounded-xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                      isDark
                        ? 'bg-slate-800/40 border-slate-800 hover:border-fuchsia-500/60 hover:bg-slate-800/80'
                        : 'bg-white border-slate-200 hover:border-fuchsia-300 hover:bg-fuchsia-50/30 shadow-2xs'
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {getPlatformIcon(item.category)}
                        <span className="font-bold text-xs">{item.title[lang]}</span>
                        <NewFeatureBadge compact />
                      </div>
                      <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {item.subtitle[lang]}
                      </p>
                    </div>
                    <ArrowRight
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5 ${
                        isDark ? 'text-slate-500 group-hover:text-fuchsia-400' : 'text-slate-400 group-hover:text-fuchsia-600'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-2.5">
            <h3 className={`text-[11px] font-extrabold uppercase tracking-wider ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
              {lang === 'id' ? 'Peningkatan Editor Terbaru' : 'Recent Editor Upgrades'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {RECENT_UPGRADE_ITEMS.map((upgrade) => {
                const Icon = upgrade.icon;
                return (
                  <div
                    key={upgrade.title.en}
                    className={`p-3 rounded-xl border flex items-start gap-2.5 ${
                      isDark ? 'bg-slate-950/50 border-slate-800' : 'bg-slate-50/70 border-slate-200/80'
                    }`}
                  >
                    <div
                      className={`p-1.5 rounded-lg shrink-0 ${
                        isDark ? 'bg-purple-950/70 text-purple-300' : 'bg-purple-100 text-purple-700'
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <div className="space-y-0.5 min-w-0">
                      <p className="text-xs font-bold">{upgrade.title[lang]}</p>
                      <p className={`text-[11px] leading-relaxed ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
                        {upgrade.description[lang]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Footer */}
        <div
          className={`px-5 py-3 border-t flex items-center justify-between text-xs shrink-0 ${
            isDark ? 'border-slate-800 bg-slate-900/95' : 'border-slate-100 bg-slate-50/80'
          }`}
        >
          <span className={isDark ? 'text-slate-400' : 'text-slate-500'}>
            {lang === 'id'
              ? 'Cari tanda NEW di menu untuk fitur terbaru'
              : 'Look for the NEW badge across navigation tabs'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl font-bold bg-purple-600 text-white hover:bg-purple-700 transition-colors cursor-pointer"
          >
            {lang === 'id' ? 'Mengerti' : 'Got it'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};
