import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Zap } from 'lucide-react';
import { Language, TimeSavingsContent } from '../../data/remixLandingContent';
import type { Quote } from '../../hooks/useRegionalPricing';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface TimeSavingsSectionProps {
  content: TimeSavingsContent;
  language: Language;
  quote: Quote | null;
  onExplorePricing: () => void;
}

const PERIOD_TO_PLAN_ID: Record<'1m' | '6m' | '1y', string> = {
  '1m': 'monthly',
  '6m': 'semiannual',
  '1y': 'yearly',
};

const PERIOD_DAYS: Record<'1m' | '6m' | '1y', number> = {
  '1m': 30,
  '6m': 180,
  '1y': 365,
};

function formatNumberId(value: number): string {
  return value.toLocaleString('id-ID');
}

function formatHoursDisplay(hours: number): string {
  if (hours >= 10) {
    return formatNumberId(Math.round(hours));
  }
  return hours.toLocaleString('id-ID', {
    minimumFractionDigits: hours % 1 === 0 ? 0 : 1,
    maximumFractionDigits: 1,
  });
}

function formatCurrency(value: number, language: Language): string {
  const rounded = Math.round(value);
  return language === 'id'
    ? `Rp${rounded.toLocaleString('id-ID')}`
    : `IDR ${rounded.toLocaleString('en-US')}`;
}

export function TimeSavingsSection({
  content,
  language,
  quote,
  onExplorePricing,
}: TimeSavingsSectionProps) {
  const [selectedPeriodId, setSelectedPeriodId] = useState<'1m' | '6m' | '1y'>('1y');
  const [hoursPerSession, setHoursPerSession] = useState<number>(3);
  const [sessionsPerWeek, setSessionsPerWeek] = useState<number>(3);

  const selectedPeriod =
    content.periods.find((p) => p.id === selectedPeriodId) ?? content.periods[2];

  const livePlanAmount = useMemo(() => {
    const planId = PERIOD_TO_PLAN_ID[selectedPeriod.id];
    const offer = quote?.plans.find((p) => p.id === planId);
    return offer?.amount ?? selectedPeriod.planPriceValue;
  }, [quote, selectedPeriod]);

  const livePriceFormatted = formatCurrency(livePlanAmount, language);
  const livePerDayFormatted = `≈ ${formatCurrency(
    livePlanAmount / PERIOD_DAYS[selectedPeriod.id],
    language
  )}${language === 'id' ? '/hari' : '/day'}`;

  const stats = useMemo(() => {
    const totalSessions = selectedPeriod.weeks * sessionsPerWeek;
    const manualHours = hoursPerSession * totalSessions;
    const toolkitMinutesPerSession = Math.max(5, Math.round(hoursPerSession * 60 * (1 / 12)));
    const toolkitHours = (toolkitMinutesPerSession / 60) * totalSessions;
    const savedHours = Math.max(0, manualHours - toolkitHours);
    const savedDays = savedHours / 24;
    const savedPercent =
      manualHours > 0 ? Math.round((savedHours / manualHours) * 100) : 0;
    const toolkitBarPct =
      manualHours > 0 ? Math.max(4, Math.min(100, (toolkitHours / manualHours) * 100)) : 0;
    const costPerHourSaved =
      savedHours > 0 ? Math.max(1, Math.round(livePlanAmount / savedHours)) : 0;

    return {
      manualHours,
      toolkitMinutesPerSession,
      toolkitHours,
      savedHours,
      savedDays,
      savedPercent,
      toolkitBarPct,
      costPerHourSaved,
    };
  }, [hoursPerSession, sessionsPerWeek, selectedPeriod, livePlanAmount]);

  const hoursFillPct = ((hoursPerSession - 0.5) / (6 - 0.5)) * 100;
  const sessionsFillPct = ((sessionsPerWeek - 1) / (7 - 1)) * 100;

  return (
    <section
      id="calculator"
      className="bg-[#FAF7FF] py-20 sm:py-24 border-t border-[#EFE8FA]"
    >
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

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-[#EAE2F6] bg-white shadow-[0_14px_40px_rgba(37,32,51,0.06)]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-[#252033]">
                    {content.periodLabel}
                  </span>
                  <div
                    className="inline-flex items-center gap-1 rounded-xl bg-[#FAF7FF] p-1 border border-[#EDE7F6]"
                    role="tablist"
                    aria-label={content.periodLabel}
                  >
                    {content.periods.map((period) => {
                      const active = period.id === selectedPeriodId;
                      return (
                        <button
                          key={period.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setSelectedPeriodId(period.id)}
                          className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] ${
                            active
                              ? 'bg-[#901ED4] text-white shadow-sm'
                              : 'text-[#777184] hover:text-[#252033]'
                          }`}
                        >
                          {period.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-8 space-y-8">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <label
                          htmlFor="manual-hours-slider"
                          className="text-sm font-semibold text-[#252033] block"
                        >
                          {content.hoursSliderLabel}
                        </label>
                        <p className="mt-0.5 text-xs text-[#777184]">
                          {content.hoursSliderHint}
                        </p>
                      </div>
                      <span className="font-display text-2xl font-bold text-[#901ED4] tabular-nums whitespace-nowrap shrink-0">
                        {hoursPerSession.toLocaleString('id-ID', {
                          minimumFractionDigits: hoursPerSession % 1 === 0 ? 0 : 1,
                          maximumFractionDigits: 1,
                        })}{' '}
                        <span className="text-sm font-semibold text-[#777184]">
                          {content.hoursUnit}
                        </span>
                      </span>
                    </div>

                    <div className="mt-4">
                      <input
                        id="manual-hours-slider"
                        type="range"
                        min={0.5}
                        max={6}
                        step={0.5}
                        value={hoursPerSession}
                        onChange={(e) => setHoursPerSession(parseFloat(e.target.value))}
                        style={{
                          background: `linear-gradient(to right, #901ED4 0%, #901ED4 ${hoursFillPct}%, #EFE8FA ${hoursFillPct}%, #EFE8FA 100%)`,
                        }}
                        className="au-slider"
                      />
                      <div className="mt-2 flex items-center justify-between text-xs text-[#777184] tabular-nums">
                        <span>0,5 {content.hoursUnit}</span>
                        <span>3 {content.hoursUnit}</span>
                        <span>6 {content.hoursUnit}</span>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <label
                          htmlFor="sessions-week-slider"
                          className="text-sm font-semibold text-[#252033] block"
                        >
                          {content.sessionsSliderLabel}
                        </label>
                        <p className="mt-0.5 text-xs text-[#777184]">
                          {content.sessionsSliderHint}
                        </p>
                      </div>
                      <span className="font-display text-2xl font-bold text-[#901ED4] tabular-nums whitespace-nowrap shrink-0">
                        {sessionsPerWeek}{' '}
                        <span className="text-sm font-semibold text-[#777184]">
                          {content.sessionsUnit}
                        </span>
                      </span>
                    </div>

                    <div className="mt-4">
                      <input
                        id="sessions-week-slider"
                        type="range"
                        min={1}
                        max={7}
                        step={1}
                        value={sessionsPerWeek}
                        onChange={(e) => setSessionsPerWeek(parseInt(e.target.value, 10))}
                        style={{
                          background: `linear-gradient(to right, #901ED4 0%, #901ED4 ${sessionsFillPct}%, #EFE8FA ${sessionsFillPct}%, #EFE8FA 100%)`,
                        }}
                        className="au-slider"
                      />
                      <div className="mt-2 flex items-center justify-between text-xs text-[#777184] tabular-nums">
                        <span>1 {content.sessionsUnit}</span>
                        <span>4 {content.sessionsUnit}</span>
                        <span>7 {content.sessionsUnit}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-8 border-t border-[#F1EBF9] pt-4 text-xs leading-relaxed text-[#777184]">
                {content.assumptionNote}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#EDE7F6] bg-gradient-to-br from-[#FAF7FF] via-[#F6EEFF] to-[#F3E8FF]/70 p-6 sm:p-8 lg:p-10">
              <div>
                <div className="space-y-5">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-medium text-[#777184]">
                        <Clock className="h-4 w-4 text-[#777184]" aria-hidden="true" />
                        <span>{content.manualLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-xs tabular-nums">
                          {hoursPerSession.toLocaleString('id-ID', {
                            minimumFractionDigits: hoursPerSession % 1 === 0 ? 0 : 1,
                            maximumFractionDigits: 1,
                          })}{' '}
                          {content.hoursUnit} {content.manualSubPrefix}
                        </span>
                      </div>
                      <span className="font-display text-lg font-bold text-[#252033] tabular-nums whitespace-nowrap">
                        {formatHoursDisplay(stats.manualHours)} {content.hoursShortUnit}
                      </span>
                    </div>
                    <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-[#E6DDF5]">
                      <div className="h-full w-full rounded-full bg-[#B4A9C7] transition-all duration-300" />
                    </div>
                  </div>

                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#7015A8]">
                        <Zap className="h-4 w-4 text-[#901ED4]" aria-hidden="true" />
                        <span>{content.toolkitLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-xs font-medium text-[#7015A8]/85 tabular-nums">
                          {content.toolkitSubPrefix} {stats.toolkitMinutesPerSession}{' '}
                          {content.toolkitMinutesSuffix}
                        </span>
                      </div>
                      <span className="font-display text-lg font-bold text-[#901ED4] tabular-nums whitespace-nowrap">
                        {formatHoursDisplay(stats.toolkitHours)} {content.hoursShortUnit}
                      </span>
                    </div>
                    <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-[#E6DDF5]">
                      <div
                        className="h-full rounded-full bg-[#901ED4] transition-all duration-300"
                        style={{ width: `${stats.toolkitBarPct}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="my-7 h-px bg-[#E3D4F6]" />

                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.1em] uppercase text-[#7015A8]">
                      {content.savedLabel} · {selectedPeriod.label}
                    </p>
                    <p className="mt-1.5 font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#252033] tabular-nums leading-none">
                      {formatHoursDisplay(stats.savedHours)}{' '}
                      <span className="text-2xl font-semibold text-[#7015A8]">
                        {content.hoursShortUnit}
                      </span>
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="font-display text-2xl font-bold text-[#901ED4] tabular-nums">
                      {stats.savedPercent}% {content.fasterBadgeSuffix}
                    </p>
                    <p className="mt-0.5 text-xs text-[#777184] tabular-nums">
                      {content.savedEquivalentPrefix}{' '}
                      <span className="font-semibold text-[#252033]">
                        {stats.savedDays.toLocaleString('id-ID', {
                          minimumFractionDigits: stats.savedDays >= 10 ? 0 : 1,
                          maximumFractionDigits: 1,
                        })}
                      </span>{' '}
                      {content.savedDaysUnit}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-col gap-4 border-t border-[#E3D4F6] pt-5 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-sm leading-snug text-[#252033]">
                  {content.valueBridgePrefix}{' '}
                  <span className="font-semibold">{selectedPeriod.planName}</span> (
                  <span className="font-semibold tabular-nums">
                    {livePriceFormatted}
                  </span>{' '}
                  ·{' '}
                  <span className="text-[#7015A8] font-medium tabular-nums">
                    {livePerDayFormatted}
                  </span>
                  ), {content.valueBridgeMiddle}{' '}
                  <span className="font-display font-bold text-[#901ED4] tabular-nums">
                    {formatCurrency(stats.costPerHourSaved, language)}
                  </span>{' '}
                  {content.valueBridgeSuffix}
                </p>

                <button
                  type="button"
                  onClick={onExplorePricing}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#901ED4] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(144,30,212,0.22)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4]"
                >
                  <span>{content.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
