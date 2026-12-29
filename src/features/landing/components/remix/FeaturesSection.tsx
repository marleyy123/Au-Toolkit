import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Bell,
  Check,
  Download,
  FolderKanban,
  Layers,
  LayoutTemplate,
  MessageCircle,
  MessageSquare,
  MessageSquareText,
  Music2,
  PlaySquare,
  StickyNote,
  UserRoundPen,
} from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

const CATEGORY_ICONS = [
  MessageSquareText,
  LayoutTemplate,
  UserRoundPen,
  FolderKanban,
  Download,
];

function PlatformIcon({ id }: { id: string }) {
  switch (id) {
    case 'twitter':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M21 6.6c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.5.7-2.4.9A3.7 3.7 0 0 0 11.7 9c0 .3 0 .6.1.9-3.1-.2-5.9-1.7-7.7-4-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.4 1.7 3.1-.6 0-1.2-.2-1.7-.5v.1c0 1.8 1.3 3.3 3 3.7-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.5 2.6A7.5 7.5 0 0 1 3 18.4 10.6 10.6 0 0 0 8.7 20c6.8 0 10.6-5.7 10.6-10.6v-.5c.7-.5 1.3-1.2 1.7-2.3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="4.5"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="17" cy="7" r="1" fill="currentColor" />
        </svg>
      );
    case 'whatsapp':
      return <MessageCircle className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    case 'line':
      return <MessageSquare className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    case 'tiktok':
      return <Music2 className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    case 'imessage':
      return <MessageSquareText className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    case 'youtube':
      return <PlaySquare className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    case 'spotify':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.75" />
          <path
            d="M7.8 9.8c2.9-.8 6-.6 8.6.7M8.5 12.8c2.3-.6 4.9-.4 7 .6M9.2 15.6c1.8-.4 3.7-.3 5.3.5"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'notification':
      return <Bell className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    case 'notes':
      return <StickyNote className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
    default:
      return <Layers className="h-4 w-4" strokeWidth={1.85} aria-hidden="true" />;
  }
}

interface FeaturesSectionProps {
  content: SiteContent['features'];
}

export function FeaturesSection({ content }: FeaturesSectionProps) {
  const [selectedId, setSelectedId] = useState<string>(content.categories[0].id);

  const activeIndex = Math.max(
    0,
    content.categories.findIndex((cat) => cat.id === selectedId)
  );
  const activeCategory = content.categories[activeIndex];
  const ActiveIcon = CATEGORY_ICONS[activeIndex % CATEGORY_ICONS.length];

  return (
    <section id="features" className="bg-white py-20 sm:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <ScrollRevealTitle
            text={content.headline}
            className="font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
          />
          <p className="mt-4 text-base leading-relaxed text-[#777184] sm:text-lg">
            {content.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div
            className="flex flex-col gap-2.5 lg:col-span-5"
            role="tablist"
            aria-label={content.headline}
          >
            {content.categories.map((category, idx) => {
              const Icon = CATEGORY_ICONS[idx % CATEGORY_ICONS.length];
              const isSelected = category.id === activeCategory.id;
              return (
                <motion.button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(category.id)}
                  whileHover={{ x: 4, transition: { duration: 0.16, ease: [0.16, 1, 0.3, 1] } }}
                  whileTap={{ scale: 0.99 }}
                  className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] ${
                    isSelected
                      ? 'border-[#901ED4]/35 bg-[#FAF7FF] shadow-[0_6px_20px_rgba(144,30,212,0.08)]'
                      : 'border-[#EDE7F6] bg-white hover:border-[#DCD0F0] hover:bg-[#FAF7FF]/50'
                  }`}
                >
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      isSelected
                        ? 'bg-[#901ED4] text-white'
                        : 'bg-[#F3E8FF] text-[#7015A8]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-base font-semibold text-[#252033]">
                      {category.title}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#777184]">
                      {category.previewLabel}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>

          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory.id}
                role="tabpanel"
                aria-label={activeCategory.title}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="flex h-full flex-col justify-between rounded-2xl border border-[#EAE2F6] bg-[#FAF7FF] p-6 sm:p-8"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#901ED4] shadow-[0_2px_8px_rgba(37,32,51,0.06)]">
                      <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium text-[#7015A8]">
                        {activeCategory.previewLabel}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#252033]">
                        {activeCategory.title}
                      </h3>
                    </div>
                  </div>

                  <p className="mt-5 text-base leading-relaxed text-[#777184]">
                    {activeCategory.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {activeCategory.highlights.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-3 text-sm font-medium text-[#252033] sm:text-base"
                      >
                        <span
                          className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[#7015A8]"
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.div
                  whileHover={{ y: -3, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
                  className="mt-8 rounded-xl border border-[#E5DAF5] bg-white p-5 transition-shadow duration-200 hover:shadow-[0_10px_24px_rgba(144,30,212,0.08)]"
                >
                  <div className="flex items-center justify-between gap-4 border-b border-[#F2ECF9] pb-3">
                    <p className="font-display text-sm font-semibold text-[#252033]">
                      {activeCategory.previewTitle}
                    </p>
                    <span className="text-xs text-[#777184] whitespace-nowrap">
                      {content.workspaceLabel}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#777184]">
                    {activeCategory.previewNote}
                  </p>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F1EBF9] pt-8">
          <p className="font-display text-sm font-semibold text-[#252033]">
            {content.platformsTitle}
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 sm:gap-3.5">
            {content.platforms.map((platform, idx) => (
              <motion.div
                key={platform.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4, scale: 1.015, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.32, delay: idx * 0.025, ease: [0.16, 1, 0.3, 1] }}
                className="flex items-center gap-3 rounded-2xl border border-[#EDE7F6] bg-[#FAF7FF] px-4 py-3 transition-colors duration-150 hover:border-[#D8C7F0] hover:bg-white hover:shadow-[0_10px_24px_rgba(144,30,212,0.08)]"
              >
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white text-[#7015A8] shadow-[0_2px_8px_rgba(37,32,51,0.05)]">
                  <PlatformIcon id={platform.id} />
                </span>
                <p className="font-display text-sm font-semibold text-[#252033] truncate">
                  {platform.name}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
