import { motion } from 'motion/react';
import { Layers, RefreshCw } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface ContinuousDevSectionProps {
  content: SiteContent['continuousDev'];
}

export function ContinuousDevSection({ content }: ContinuousDevSectionProps) {
  return (
    <section className="bg-gradient-to-r from-[#FAF7FF] via-[#F3E8FF]/80 to-[#FAF7FF] py-16 sm:py-20 border-y border-[#E9DDF9]">
      <div className="w-full px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          whileHover={{ y: -3, rotate: 12, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#901ED4] shadow-[0_4px_16px_rgba(144,30,212,0.12)]"
        >
          <RefreshCw className="h-5 w-5" aria-hidden="true" />
        </motion.div>

        <ScrollRevealTitle
          text={content.headline}
          className="mt-5 font-display text-3xl font-bold tracking-tight text-[#252033] sm:text-4xl [text-wrap:balance]"
        />

        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#777184] sm:text-lg">
          {content.description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-[#7015A8]">
          <span className="inline-flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#901ED4]" aria-hidden="true" />
            {content.point1}
          </span>
          <span className="text-[#C7B2E6]" aria-hidden="true">·</span>
          <span>{content.point2}</span>
        </div>
      </div>
    </section>
  );
}
