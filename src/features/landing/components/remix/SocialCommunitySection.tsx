import { motion } from 'motion/react';
import { ArrowUpRight, Check } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface SocialCommunitySectionProps {
  content: SiteContent['socialCommunity'];
}

function SocialPlatformIcon({ id }: { id: 'tiktok' | 'instagram' | 'youtube' }) {
  switch (id) {
    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M14.5 4v9.2a3.7 3.7 0 1 1-2.6-3.54V6.8a6.6 6.6 0 1 0 5.5 6.5V8.9a6.2 6.2 0 0 0 3.6 1.15V7.1a3.8 3.8 0 0 1-3.6-3.1h-2.9Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="4.8"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
          <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <rect
            x="2.75"
            y="5.25"
            width="18.5"
            height="13.5"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M10.25 9.25 15.25 12l-5 2.75V9.25Z"
            fill="currentColor"
          />
        </svg>
      );
  }
}

function WhatsAppChannelIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
      <path
        d="M20.5 11.7A8.5 8.5 0 0 1 8.1 19.25L4 20.4l1.18-3.98A8.5 8.5 0 1 1 20.5 11.7Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <g transform="translate(12 11.7) scale(0.76) translate(-13.8 -13.8)">
        <path
          d="M9.4 8.95c.2-.45.42-.46.63-.47h.54c.18 0 .45.07.68.58.24.53.8 1.85.87 1.98.07.14.12.3.02.48-.1.18-.15.3-.3.46-.14.17-.3.37-.43.5-.14.14-.3.29-.13.57.17.28.75 1.24 1.61 2 1.1.98 2.03 1.29 2.32 1.43.28.14.45.12.62-.07.17-.2.71-.83.9-1.12.19-.28.38-.23.64-.14.26.1 1.66.78 1.94.92.29.14.48.21.55.33.07.12.07.69-.17 1.36-.24.67-1.38 1.29-1.91 1.36-.49.07-1.11.1-1.79-.11-.42-.13-.95-.31-1.64-.61-2.88-1.24-4.76-4.14-4.9-4.33-.14-.2-1.17-1.56-1.17-2.97 0-1.42.74-2.11 1-2.4Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}

export function SocialCommunitySection({ content }: SocialCommunitySectionProps) {
  return (
    <section id="social" className="bg-white py-20 sm:py-24 border-t border-[#EFE8FA]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7015A8]">
            {content.eyebrow}
          </p>
          <ScrollRevealTitle
            text={content.headline}
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
          />
          <p className="mt-4 text-base leading-relaxed text-[#777184] sm:text-lg">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {content.channels.map((channel, idx) => (
            <motion.div
              key={channel.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -6, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between rounded-2xl border border-[#EAE2F6] bg-[#FAF7FF]/60 p-7 shadow-[0_6px_24px_rgba(37,32,51,0.04)] transition-colors duration-200 hover:border-[#D8C7F0] hover:bg-white hover:shadow-[0_16px_36px_rgba(144,30,212,0.1)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#901ED4] text-white shadow-[0_6px_16px_rgba(144,30,212,0.22)]">
                      <SocialPlatformIcon id={channel.id} />
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#252033]">
                        {channel.name}
                      </h3>
                      <p className="text-xs font-medium text-[#7015A8]">{channel.handle}</p>
                    </div>
                  </div>
                </div>

                <p className="mt-5 font-display text-base font-semibold text-[#252033]">
                  {channel.title}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#777184]">
                  {channel.description}
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-[#EDE7F6] pt-4">
                  {channel.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2.5 text-sm text-[#252033]"
                    >
                      <span
                        className="mt-0.5 inline-flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#F3E8FF] text-[#7015A8]"
                        aria-hidden="true"
                      >
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#901ED4] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(144,30,212,0.22)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4]"
              >
                <span>{channel.ctaLabel}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
          className="mt-6 flex flex-col justify-between gap-6 rounded-2xl border border-[#D8C7F0] bg-[#FAF7FF] p-6 shadow-[0_8px_28px_rgba(144,30,212,0.08)] sm:p-8 lg:flex-row lg:items-center"
        >
          <div className="flex items-start gap-4 sm:gap-5">
            <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#901ED4] text-white shadow-[0_6px_16px_rgba(144,30,212,0.22)]">
              <WhatsAppChannelIcon />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#7015A8]">
                {content.whatsappChannel.eyebrow}
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#252033]">
                {content.whatsappChannel.title}
              </h3>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#777184]">
                {content.whatsappChannel.description}
              </p>
            </div>
          </div>

          <a
            href={content.whatsappChannel.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2 rounded-xl bg-[#901ED4] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(144,30,212,0.22)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4]"
          >
            <span>{content.whatsappChannel.ctaLabel}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
