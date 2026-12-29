import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface FinalCtaSectionProps {
  content: SiteContent['finalCta'];
  onGetStarted: () => void;
}

export function FinalCtaSection({ content, onGetStarted }: FinalCtaSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#7015A8] py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 right-1/4 h-72 w-72 rounded-full bg-[#901ED4]/55 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full bg-white/10 blur-3xl"
      />

      <div className="relative w-full px-4 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#E9D5FF]">
          {content.kicker}
        </p>
        <ScrollRevealTitle
          text={content.headline}
          className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl [text-wrap:balance]"
        />
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#F3E8FF] sm:text-lg">
          {content.description}
        </p>

        <div className="mt-8 flex justify-center">
          <motion.button
            type="button"
            onClick={onGetStarted}
            whileHover={{ y: -2, scale: 1.02, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-[#7015A8] shadow-[0_10px_28px_rgba(37,32,51,0.22)] transition-colors duration-150 hover:bg-[#FAF7FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white whitespace-nowrap cursor-pointer"
          >
            <span>{content.button}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
