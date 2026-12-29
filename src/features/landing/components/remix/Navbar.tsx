import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';
import { Language, SiteContent } from '../../data/remixLandingContent';
import { landingLinks } from '../../data/landingContent';

interface NavbarProps {
  content: SiteContent['nav'];
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigatePricing: () => void;
}

const LANGUAGE_OPTIONS: { code: Language; label: string }[] = [
  { code: 'en', label: 'ENG' },
  { code: 'id', label: 'ID' },
];

export function Navbar({
  content,
  language,
  onChangeLanguage,
  onNavigatePricing,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-md border-b border-[#EDE7F6] shadow-[0_2px_16px_rgba(37,32,51,0.04)]">
      <div className="w-full flex h-16 items-center justify-between gap-2 sm:gap-6 px-3 sm:px-6 lg:px-8">
        <a
          href="#home"
          className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0"
          aria-label="AU Toolkit"
        >
          <BrandMark compactOnMobile />
        </a>

        <nav
          className="hidden md:flex items-center gap-6 lg:gap-7 text-sm font-medium text-[#777184]"
          aria-label="Primary navigation"
        >
          {content.links.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 text-[#777184] transition-colors duration-150 hover:text-[#252033] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#901ED4] rounded whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:bg-[#901ED4] after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div
            className="inline-flex items-center gap-0.5 rounded-xl border border-[#EDE7F6] bg-[#FAF7FF] p-1"
            role="group"
            aria-label={content.languageLabel}
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onChangeLanguage(option.code)}
                  aria-pressed={active}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] ${
                    active
                      ? 'bg-white text-[#7015A8] shadow-xs'
                      : 'text-[#777184] hover:text-[#252033]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <a
            href={landingLinks.editor}
            className="px-3.5 py-2 text-sm font-medium text-[#252033] rounded-lg transition-colors duration-150 hover:bg-[#FAF7FF] hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0"
          >
            {content.signIn}
          </a>
          <button
            type="button"
            onClick={onNavigatePricing}
            className="px-4 py-2 text-sm font-semibold text-white bg-[#901ED4] rounded-xl shadow-[0_4px_14px_rgba(144,30,212,0.22)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {content.getPremium}
          </button>
        </div>

        <div className="flex md:hidden items-center gap-1 sm:gap-2 min-w-0 shrink-0">
          <div
            className="inline-flex items-center gap-0.5 rounded-lg border border-[#EDE7F6] bg-[#FAF7FF] p-0.5 shrink-0"
            role="group"
            aria-label={content.languageLabel}
          >
            {LANGUAGE_OPTIONS.map((option) => {
              const active = language === option.code;
              return (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onChangeLanguage(option.code)}
                  aria-pressed={active}
                  className={`rounded-md px-1.5 sm:px-2 py-1 text-[10px] sm:text-[11px] font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] ${
                    active
                      ? 'bg-white text-[#7015A8] shadow-xs'
                      : 'text-[#777184] hover:text-[#252033]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <a
            href={landingLinks.editor}
            className="px-1.5 sm:px-2.5 py-1.5 text-[11px] sm:text-xs font-semibold text-[#252033] rounded-lg transition-colors duration-150 hover:bg-[#FAF7FF] hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0"
          >
            {content.signIn}
          </a>

          <button
            type="button"
            onClick={onNavigatePricing}
            className="px-2 sm:px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-white bg-[#901ED4] rounded-lg shadow-[0_3px_10px_rgba(144,30,212,0.2)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {content.getPremium}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-lg text-[#252033] hover:bg-[#FAF7FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] cursor-pointer"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? content.closeMenu : content.openMenu}
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#EDE7F6] bg-white px-4 pb-5 pt-3 shadow-[0_12px_30px_rgba(37,32,51,0.08)]"
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {content.links.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#252033] transition-colors hover:bg-[#FAF7FF] hover:text-[#901ED4] focus-visible:outline-2 focus-visible:outline-[#901ED4]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mt-3 flex items-center justify-between border-t border-[#EDE7F6] pt-3 px-1">
            <span className="text-xs font-medium text-[#777184]">
              {content.languageLabel}
            </span>
            <div
              className="inline-flex items-center gap-1 rounded-xl bg-[#FAF7FF] p-1 border border-[#EDE7F6]"
              role="group"
              aria-label={content.languageLabel}
            >
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  onClick={() => onChangeLanguage(option.code)}
                  aria-pressed={language === option.code}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    language === option.code
                      ? 'bg-white text-[#7015A8] shadow-sm'
                      : 'text-[#777184] hover:text-[#252033]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#EDE7F6] pt-4">
            <a
              href={landingLinks.editor}
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl border border-[#E5DDF2] px-4 py-2.5 text-sm font-semibold text-[#252033] transition-colors hover:bg-[#FAF7FF]"
            >
              {content.signIn}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onNavigatePricing();
              }}
              className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#901ED4] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#7015A8] cursor-pointer"
            >
              {content.getPremium}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
