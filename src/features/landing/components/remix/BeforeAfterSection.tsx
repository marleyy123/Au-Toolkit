import { motion } from 'motion/react';
import { Check, Minus } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface BeforeAfterSectionProps {
  content: SiteContent['beforeAfter'];
}

export function BeforeAfterSection({ content }: BeforeAfterSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollRevealTitle
            text={content.headline}
            className="font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
          />
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col rounded-2xl border border-[#EAE4F3] bg-[#FAF9FC] p-7 sm:p-8 transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(37,32,51,0.06)]"
          >
            <div className="border-b border-[#EAE4F3] pb-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#777184]">
                {content.beforeEyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#252033]">
                {content.beforeTitle}
              </h3>
            </div>

            <ul className="mt-6 space-y-4">
              {content.beforeItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base text-[#777184]">
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFEAF6] text-[#777184]"
                    aria-hidden="true"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col rounded-2xl border border-[#DFC7FA] bg-gradient-to-br from-[#FAF7FF] to-[#F3E8FF]/60 p-7 sm:p-8 shadow-[0_12px_32px_rgba(144,30,212,0.08)] transition-shadow duration-200 hover:shadow-[0_18px_40px_rgba(144,30,212,0.14)]"
          >
            <div className="border-b border-[#E5D4FA] pb-4">
              <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#901ED4]">
                {content.afterEyebrow}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-[#252033]">
                {content.afterTitle}
              </h3>
            </div>

            <ul className="mt-6 space-y-4">
              {content.afterItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-base font-medium text-[#252033]">
                  <span
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#901ED4] text-white"
                    aria-hidden="true"
                  >
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
