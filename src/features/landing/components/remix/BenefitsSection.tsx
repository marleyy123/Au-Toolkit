import { motion } from 'motion/react';
import {
  Clock,
  Download,
  Eye,
  LayoutGrid,
  MousePointerClick,
  PenLine,
} from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

const BENEFIT_ICONS = [
  Clock,
  MousePointerClick,
  PenLine,
  LayoutGrid,
  Eye,
  Download,
];

interface BenefitsSectionProps {
  content: SiteContent['benefits'];
}

export function BenefitsSection({ content }: BenefitsSectionProps) {
  return (
    <section id="benefits" className="bg-white py-20 sm:py-24 border-t border-[#EFE8FA]">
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

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((benefit, idx) => {
            const Icon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
            return (
              <motion.div
                key={benefit.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="rounded-2xl border border-[#EDE7F6]/70 bg-white p-6 sm:p-7 shadow-[0_6px_24px_rgba(37,32,51,0.04)] transition-shadow duration-200 hover:border-[#D8C7F0] hover:shadow-[0_14px_34px_rgba(144,30,212,0.09)]"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#901ED4]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-[#252033]">
                  {benefit.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#777184] sm:text-base">
                  {benefit.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
