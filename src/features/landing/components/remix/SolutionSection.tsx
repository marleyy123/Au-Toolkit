import { motion } from 'motion/react';
import { LayoutDashboard, Sparkles, Workflow } from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import { ScrollRevealTitle } from './ScrollRevealTitle';

const SOLUTION_ICONS = [LayoutDashboard, Workflow, Sparkles];

interface SolutionSectionProps {
  content: SiteContent['solution'];
}

export function SolutionSection({ content }: SolutionSectionProps) {
  return (
    <section className="bg-[#FAF7FF] py-20 sm:py-24 border-y border-[#EFE8FA]">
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

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {content.steps.map((step, idx) => {
            const Icon = SOLUTION_ICONS[idx % SOLUTION_ICONS.length];
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5, transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] } }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col rounded-2xl border border-[#EDE7F6]/70 bg-white p-7 shadow-[0_8px_28px_rgba(37,32,51,0.05)] transition-shadow duration-200 hover:border-[#D8C7F0] hover:shadow-[0_14px_34px_rgba(144,30,212,0.1)]"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F3E8FF] text-[#901ED4]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#901ED4] tabular-nums">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-semibold text-[#252033]">
                  {step.number}. {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#777184] sm:text-base">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
