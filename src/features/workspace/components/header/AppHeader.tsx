import React, { useEffect, useRef, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { AuBrand } from '../../../../components/AuBrand';
import { NewFeatureDot } from '../../../../components/NewFeatureBadge';
import { WhatsNewModal } from '../../../../components/WhatsNewModal';
import { getAllNewLiveTabs, WHATS_NEW_RELEASE_ID } from '../../../../config/featureFlags';
import type { AppLanguage } from '../../../../context/LanguageContext';
import type { UiTheme } from '../../../../context/ThemeContext';
import type { PlatformGroup, PlatformTab } from '../../../../types';
import { AccountToolbar } from './AccountToolbar';
import { MobileViewSwitcher } from '../navigation/MobileViewSwitcher';
import { PlatformCategoryNav } from '../navigation/PlatformCategoryNav';
import { SubFeatureNavigation } from '../navigation/SubFeatureNavigation';

const WHATS_NEW_SEEN_KEY = 'au_whats_new_seen_release';

type MobileView = 'editor' | 'preview';

interface AppHeaderProps {
  uiTheme: UiTheme;
  language: AppLanguage;
  activeCategory: PlatformGroup;
  activeTab: PlatformTab;
  mobileView: MobileView;
  isMobileFloatingPreviewOpen: boolean;
  authUser: any;
  isLoggingOut: boolean;
  toggleLanguage: () => void;
  handleToggleTheme: () => void;
  handleLogout: () => void;
  setActiveCategory: React.Dispatch<React.SetStateAction<PlatformGroup>>;
  setActiveTab: React.Dispatch<React.SetStateAction<PlatformTab>>;
  setMobileView: React.Dispatch<React.SetStateAction<MobileView>>;
  setMobileFloatingPreviewOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsPasswordModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsResetConfirmOpen: React.Dispatch<React.SetStateAction<boolean>>;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  uiTheme,
  language,
  activeCategory,
  activeTab,
  mobileView,
  isMobileFloatingPreviewOpen,
  authUser,
  isLoggingOut,
  toggleLanguage,
  handleToggleTheme,
  handleLogout,
  setActiveCategory,
  setActiveTab,
  setMobileView,
  setMobileFloatingPreviewOpen,
  setIsPasswordModalOpen,
  setIsResetConfirmOpen,
}) => {
  const headerRef = useRef<HTMLElement | null>(null);
  const [isWhatsNewOpen, setIsWhatsNewOpen] = useState(false);
  const [hasUnseenWhatsNew, setHasUnseenWhatsNew] = useState<boolean>(() => {
    try {
      return localStorage.getItem(WHATS_NEW_SEEN_KEY) !== WHATS_NEW_RELEASE_ID;
    } catch {
      return true;
    }
  });

  const newFeaturesCount = getAllNewLiveTabs().length;

  const handleOpenWhatsNew = () => {
    setIsWhatsNewOpen(true);
    setHasUnseenWhatsNew(false);
    try {
      localStorage.setItem(WHATS_NEW_SEEN_KEY, WHATS_NEW_RELEASE_ID);
    } catch {}
  };

  const handleNavigateToNewFeature = (category: PlatformGroup, tab: PlatformTab) => {
    setActiveCategory(category);
    setActiveTab(tab);
    setMobileView('editor');
  };

  useEffect(() => {
    const el = headerRef.current;
    if (!el || typeof document === 'undefined') return;
    const syncHeight = () => {
      document.documentElement.style.setProperty('--au-header-height', `${el.offsetHeight}px`);
    };
    syncHeight();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncHeight);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', syncHeight);
    return () => window.removeEventListener('resize', syncHeight);
  }, []);

  return (
  <header
    ref={headerRef}
    className={`au-editor-header shrink-0 sticky top-0 z-40 lg:backdrop-blur-md border-b py-2.5 sm:py-3 transition-colors ${uiTheme === 'dark'
      ? 'bg-slate-900 lg:bg-slate-900/90 border-slate-800'
      : 'bg-white lg:bg-white/90 border-slate-200 shadow-xs'
    }`}>
    <div className="w-full flex flex-col gap-1.5">
      <div className="flex min-w-0 flex-col gap-3">
        <div className="flex min-w-0 items-center space-x-3 pt-0.5">
          <AuBrand className="au-editor-brand-mark shrink-0" />
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className={`font-extrabold text-base lg:text-lg tracking-tight leading-tight ${uiTheme === 'dark' ? 'bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent' : 'text-slate-900'
                }`}>
                AU Toolkit
              </h1>
              {newFeaturesCount > 0 && (
                <button
                  type="button"
                  onClick={handleOpenWhatsNew}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold border transition-all cursor-pointer shrink-0 ${
                    uiTheme === 'dark'
                      ? 'bg-fuchsia-950/60 text-fuchsia-200 border-fuchsia-700/70 hover:bg-fuchsia-900/70 hover:text-white'
                      : 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200 hover:bg-fuchsia-100'
                  }`}
                  title={language === 'id' ? 'Lihat daftar fitur terbaru' : 'See what is new'}
                >
                  <Sparkles className="w-3 h-3 text-fuchsia-500 shrink-0" />
                  <span>{language === 'id' ? 'Fitur Baru' : "What's New"}</span>
                  {hasUnseenWhatsNew && <NewFeatureDot />}
                </button>
              )}
            </div>
            <p className={`text-[11px] hidden sm:block leading-tight ${uiTheme === 'dark' ? 'text-slate-400' : 'text-slate-500'
              }`}>
              Fake social media generator for Alternate Universe writers & storytellers
            </p>
          </div>
        </div>

        <div className="flex w-full min-w-0 flex-col lg:flex-row items-start gap-2.5">
          <div className="flex w-full min-w-0 flex-col items-start gap-1.5 lg:flex-1">
            <PlatformCategoryNav
              uiTheme={uiTheme}
              language={language}
              activeCategory={activeCategory}
              activeTab={activeTab}
              setActiveCategory={setActiveCategory}
              setActiveTab={setActiveTab}
              setMobileView={setMobileView}
            />

            <div className="hidden lg:flex items-center">
              <button
                type="button"
                onClick={() => setIsResetConfirmOpen(true)}
                className={`px-3 py-1.5 rounded-xl font-bold text-xs flex items-center space-x-1.5 transition-all border cursor-pointer shrink-0 shadow-2xs ${uiTheme === 'dark'
                    ? 'bg-rose-950/50 text-rose-300 border-rose-900/80 hover:bg-rose-900/70 hover:text-white'
                    : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'
                  }`}
                title={language === 'id' ? 'Reset Total (Bersihkan seluruh data & cache)' : 'Hard Reset (Clear all data & cache)'}
              >
                <RotateCcw className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                <span>{language === 'id' ? 'Reset Total' : 'Hard Reset'}</span>
              </button>
            </div>
          </div>

          <AccountToolbar
            uiTheme={uiTheme}
            language={language}
            authUser={authUser}
            isLoggingOut={isLoggingOut}
            toggleLanguage={toggleLanguage}
            handleToggleTheme={handleToggleTheme}
            handleLogout={handleLogout}
            setIsPasswordModalOpen={setIsPasswordModalOpen}
            setIsResetConfirmOpen={setIsResetConfirmOpen}
          />
        </div>
      </div>
    </div>

    <SubFeatureNavigation
      uiTheme={uiTheme}
      language={language}
      activeCategory={activeCategory}
      activeTab={activeTab}
      setActiveTab={setActiveTab}
      setMobileView={setMobileView}
    />

    <MobileViewSwitcher
      uiTheme={uiTheme}
      language={language}
      mobileView={mobileView}
      setMobileView={setMobileView}
      isMobileFloatingPreviewOpen={isMobileFloatingPreviewOpen}
      setMobileFloatingPreviewOpen={setMobileFloatingPreviewOpen}
    />

    <WhatsNewModal
      isOpen={isWhatsNewOpen}
      onClose={() => setIsWhatsNewOpen(false)}
      uiTheme={uiTheme}
      language={language}
      onNavigateToFeature={handleNavigateToNewFeature}
    />
  </header>
  );
};

