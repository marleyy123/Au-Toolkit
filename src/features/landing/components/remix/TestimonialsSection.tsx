import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Pause, Play, Quote, Users } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface TestimonialsSectionProps {
  content: SiteContent['testimonials'];
  onJoinNow: () => void;
}

export function TestimonialsSection({
  content,
  onJoinNow,
}: TestimonialsSectionProps) {
  const [isPaused, setIsPaused] = useState(false);

  const items = content.items;

  return (
    <section className="bg-[#FAF7FF] py-20 sm:py-24 overflow-hidden border-b border-[#EFE8FA]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#E2D4F8] bg-white p-6 sm:flex-row sm:items-center sm:p-7 shadow-[0_12px_34px_rgba(144,30,212,0.08)] transition-shadow duration-200 hover:shadow-[0_18px_42px_rgba(144,30,212,0.12)]"
        >
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#901ED4] text-white shadow-[0_8px_20px_rgba(144,30,212,0.25)]">
              <Users className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-baseline gap-2.5">
                <span className="font-display text-3xl font-bold tracking-tight text-[#901ED4] tabular-nums sm:text-4xl">
                  {content.trustStat}
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.12em] text-[#7015A8]">
                  Users
                </span>
              </div>
              <p className="mt-0.5 font-display text-lg font-bold text-[#252033] sm:text-xl [text-wrap:balance]">
                {content.trustTitle}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onJoinNow}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#901ED4] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(144,30,212,0.22)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{content.trustCta}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </motion.div>

        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <ScrollRevealTitle
              text={content.headline}
              className="font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
            />
            <p className="mt-3 text-base leading-relaxed text-[#777184] sm:text-lg">
              {content.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((prev) => !prev)}
            aria-pressed={isPaused}
            aria-label={isPaused ? content.resumeLabel : content.pauseLabel}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[#DFD3F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#252033] transition-colors hover:border-[#901ED4]/40 hover:text-[#7015A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPaused ? (
              <>
                <Play className="h-3.5 w-3.5 text-[#901ED4]" aria-hidden="true" />
                <span>{content.resumeLabel}</span>
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5 text-[#901ED4]" aria-hidden="true" />
                <span>{content.pauseLabel}</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="relative mt-10 group">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 sm:w-24 bg-gradient-to-r from-[#FAF7FF] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 sm:w-24 bg-gradient-to-l from-[#FAF7FF] to-transparent"
        />

        <div
          className={`flex w-max gap-5 px-4 sm:px-6 animate-marquee group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused] ${
            isPaused ? 'animate-marquee-paused' : ''
          }`}
        >
          {[0, 1].map((duplicateIndex) => (
            <div
              key={duplicateIndex}
              aria-hidden={duplicateIndex === 1}
              className="flex shrink-0 gap-5"
            >
              {items.map((item) => {
                const initials = item.name
                  .split(' ')
                  .map((part) => part[0])
                  .join('')
                  .slice(0, 2)
                  .toUpperCase();

                return (
                  <motion.article
                    key={`${duplicateIndex}-${item.id}`}
                    whileHover={{ y: -5, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                    className="flex w-[310px] sm:w-[350px] shrink-0 flex-col justify-between rounded-2xl border border-[#EAE2F6] bg-white p-6 shadow-[0_6px_24px_rgba(37,32,51,0.04)] transition-colors duration-200 hover:border-[#D8C7F0] hover:shadow-[0_14px_34px_rgba(144,30,212,0.1)]"
                  >
                    <div>
                      <Quote
                        className="h-5 w-5 text-[#901ED4]/55"
                        aria-hidden="true"
                      />
                      <p className="mt-3.5 text-sm leading-relaxed text-[#252033] sm:text-base">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    <div className="mt-5 flex items-center gap-3 border-t border-[#F3EEF9] pt-4">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-xs font-bold text-[#7015A8]">
                        {initials}
                      </div>
                      <p className="truncate font-display text-sm font-semibold text-[#252033]">
                        {item.name}
                      </p>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
