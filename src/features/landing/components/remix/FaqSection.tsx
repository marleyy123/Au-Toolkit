import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface FaqSectionProps {
  content: SiteContent['faq'];
}

export function FaqSection({ content }: FaqSectionProps) {
  const [openId, setOpenId] = useState<string | null>(content.items[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="bg-[#FAF7FF] py-20 sm:py-24 border-t border-[#EFE8FA]">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <ScrollRevealTitle
            text={content.headline}
            className="font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
          />
          <p className="mt-4 text-base leading-relaxed text-[#777184] sm:text-lg">
            {content.description}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 divide-y divide-[#EAE2F6] rounded-2xl border border-[#EAE2F6] bg-white px-5 sm:px-7 shadow-[0_6px_24px_rgba(37,32,51,0.03)]"
        >
          {content.items.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `faq-trigger-${item.id}`;
            const panelId = `faq-panel-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(item.id)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-[#252033] transition-colors hover:text-[#7015A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] rounded-lg sm:text-lg cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#901ED4] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-5 pr-8 text-sm leading-relaxed text-[#777184] sm:text-base">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          whileHover={{ y: -3, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.38, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 flex flex-col justify-between gap-5 rounded-2xl border border-[#E2D4F8] bg-white p-6 sm:flex-row sm:items-center sm:p-7 shadow-[0_10px_28px_rgba(144,30,212,0.06)] transition-shadow duration-200 hover:shadow-[0_16px_36px_rgba(144,30,212,0.1)]"
        >
          <div className="flex items-start gap-4">
            <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#901ED4]">
              <HelpCircle className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-lg font-bold text-[#252033]">
                {content.stillQuestions.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-[#777184]">
                {content.stillQuestions.description}
              </p>
            </div>
          </div>

          <a
            href={content.stillQuestions.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] shrink-0 items-center justify-center gap-2.5 rounded-xl bg-[#901ED4] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_rgba(144,30,212,0.22)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="flex flex-col text-left leading-tight">
              <span>{content.stillQuestions.whatsappLabel}</span>
              <span className="text-[11px] font-medium text-[#F3E8FF] tabular-nums">
                {content.stillQuestions.whatsappDisplay}
              </span>
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
