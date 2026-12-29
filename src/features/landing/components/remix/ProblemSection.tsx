import { motion } from 'motion/react';
import { Clock, Layers, Repeat, SlidersHorizontal } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

const PROBLEM_ICONS = [SlidersHorizontal, Repeat, Layers, Clock];

interface ProblemSectionProps {
  content: SiteContent['problem'];
}

export function ProblemSection({ content }: ProblemSectionProps) {
  return (
    <section className="bg-white py-20 sm:py-24">
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <ScrollRevealTitle
            text={content.headline}
            className="font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
          />
          <p className="mt-4 text-base leading-relaxed text-[#777184] sm:text-lg">
            {content.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {content.items.map((item, idx) => {
            const Icon = PROBLEM_ICONS[idx % PROBLEM_ICONS.length];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#EDE7F6] bg-[#FAF7FF]/70 p-6 transition-colors duration-200 hover:border-[#D8C7F0] hover:bg-[#FAF7FF] hover:shadow-[0_12px_28px_rgba(144,30,212,0.08)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#901ED4] shadow-[0_2px_8px_rgba(37,32,51,0.05)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#252033]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#777184]">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        <p className="mt-10 text-center font-display text-lg font-medium text-[#7015A8]">
          {content.closing}
        </p>
      </div>
    </section>
  );
}
