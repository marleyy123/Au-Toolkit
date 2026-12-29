import { motion } from 'motion/react';
import { Check, Globe, RotateCw, ShieldCheck } from 'lucide-react';
import { Language, SiteContent } from '../../data/remixLandingContent';
import type { Quote } from '../../hooks/useRegionalPricing';
import { MidtransCheckout } from '../sections/MidtransCheckout';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface PricingSectionProps {
  content: SiteContent['pricing'];
  language: Language;
  pricingStatus: 'loading' | 'error' | 'ready';
  quote: Quote | null;
  onRetryPricing: () => void;
}

const REMIX_TO_MIDTRANS_PLAN_ID: Record<string, string> = {
  'plan-1m': 'monthly',
  'plan-6m': 'semiannual',
  'plan-1y': 'yearly',
};

function formatCurrency(amount: number, language: Language): string {
  const rounded = Math.round(amount);
  return language === 'id'
    ? `Rp${rounded.toLocaleString('id-ID')}`
    : `IDR ${rounded.toLocaleString('en-US')}`;
}

export function PricingSection({
  content,
  language,
  pricingStatus,
  quote,
  onRetryPricing,
}: PricingSectionProps) {
  const copy = (id: string, en: string) => (language === 'id' ? id : en);
  const baseMonthlyOffer = quote?.plans.find((item) => item.id === 'monthly') ?? null;

  return (
    <section id="pricing" className="bg-white py-20 sm:py-24">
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

        {/* Two-column strip: Regional Pricing Detection + Midtrans & Google Auth info */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch"
        >
          {/* Regional Pricing Status Card */}
          <div className="lg:col-span-6 flex flex-col justify-center rounded-2xl border border-[#EAE2F6] bg-[#FAF7FF] px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-[#252033]">
                <Globe className="h-4 w-4 text-[#901ED4] shrink-0" aria-hidden="true" />
                <span>{copy('Harga Sesuai Region', 'Regional Pricing')}</span>
              </span>

              <div className="inline-flex items-center gap-2">
                <span className="inline-flex items-center rounded-full border border-[#DFD3F2] bg-white px-2.5 py-0.5 text-xs font-semibold text-[#7015A8]">
                  {quote
                    ? quote.region === 'indonesia'
                      ? 'Indonesia (ID)'
                      : 'International'
                    : pricingStatus === 'error'
                      ? copy('Region belum tersedia', 'Region unavailable')
                      : copy('Memeriksa region...', 'Checking region...')}
                </span>
                {pricingStatus === 'error' && (
                  <button
                    type="button"
                    onClick={onRetryPricing}
                    aria-label={copy('Coba lagi deteksi region', 'Retry region detection')}
                    title={copy('Coba lagi deteksi region', 'Retry region detection')}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-[#DFD3F2] bg-white text-[#7015A8] transition-colors hover:bg-[#F3E8FF] cursor-pointer"
                  >
                    <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#777184]">
              {pricingStatus === 'error'
                ? copy(
                    'Deteksi region gagal. Klik tombol muat ulang untuk mengambil harga paket aktif.',
                    'Could not detect your region. Click retry to load active plan pricing.'
                  )
                : copy(
                    'Harga otomatis menyesuaikan lokasi aksesmu tanpa biaya tersembunyi dan tidak diperpanjang otomatis.',
                    'Prices automatically match your region with no hidden fees and no automatic renewal.'
                  )}
            </p>
          </div>

          {/* Midtrans + Google Auth Card */}
          <div className="lg:col-span-6 flex flex-col justify-center rounded-2xl border border-[#E5D7F7] bg-[#FAF7FF] px-5 py-4 sm:px-6 sm:py-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-[#252033]">
                <ShieldCheck className="h-4 w-4 text-[#901ED4] shrink-0" aria-hidden="true" />
                <span>{copy('Pembayaran Aman via Midtrans', 'Secure Checkout via Midtrans')}</span>
              </span>
              {quote && (
                <span className="text-xs font-semibold text-[#7015A8]">
                  {quote.production ? 'Midtrans Live' : 'Sandbox Mode'}
                </span>
              )}
            </div>

            <p className="mt-2.5 text-xs leading-relaxed text-[#777184]">
              {copy(
                'Login dengan akun Google saat checkout agar akses langganan langsung aktif otomatis di akunmu (QRIS, VA, e-Wallet, & Kartu).',
                'Sign in with your Google account during checkout so your subscription activates automatically on your account.'
              )}
            </p>
          </div>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3">
          {content.plans.map((plan, idx) => {
            const isHighlighted = Boolean(plan.isHighlighted);
            const midtransId = REMIX_TO_MIDTRANS_PLAN_ID[plan.id] || 'monthly';
            const offer = quote?.plans.find((item) => item.id === midtransId) ?? null;

            const totalAmount = offer ? offer.amount : null;
            const monthlyAmount = totalAmount !== null ? Math.round(totalAmount / plan.months) : null;
            const perDayAmount = totalAmount !== null ? Math.round(totalAmount / plan.days) : null;

            const originalTotalAmount =
              plan.months > 1 && baseMonthlyOffer
                ? baseMonthlyOffer.amount * plan.months
                : null;
            const savingsAmount =
              originalTotalAmount !== null && totalAmount !== null
                ? Math.max(0, originalTotalAmount - totalAmount)
                : 0;
            const discountPercent =
              originalTotalAmount && savingsAmount > 0
                ? Math.round((savingsAmount / originalTotalAmount) * 100)
                : 0;

            const displayMonthly =
              monthlyAmount !== null ? formatCurrency(monthlyAmount, language) : null;
            const displayTotal =
              totalAmount !== null ? formatCurrency(totalAmount, language) : null;
            const displayPerDay =
              perDayAmount !== null ? formatCurrency(perDayAmount, language) : null;
            const displayOriginalMonthly =
              baseMonthlyOffer && savingsAmount > 0
                ? formatCurrency(baseMonthlyOffer.amount, language)
                : null;
            const displayOriginalTotal =
              originalTotalAmount !== null && savingsAmount > 0
                ? formatCurrency(originalTotalAmount, language)
                : null;

            const buttonClassName = `inline-flex min-h-[46px] w-full items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-60 ${
              isHighlighted
                ? 'bg-[#901ED4] text-white shadow-[0_10px_24px_rgba(144,30,212,0.28)] hover:bg-[#7015A8]'
                : 'bg-[#F3E8FF] text-[#7015A8] hover:bg-[#901ED4] hover:text-white'
            }`;

            return (
              <motion.div
                key={plan.id}
                data-plan={midtransId}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{
                  y: -6,
                  transition: { duration: 0.2, ease: [0.16, 1, 0.3, 1] },
                }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.38,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`relative flex flex-col justify-between rounded-2xl p-7 sm:p-8 transition-shadow duration-200 ${
                  isHighlighted
                    ? 'border-2 border-[#901ED4] bg-gradient-to-b from-[#FAF7FF] to-white shadow-[0_18px_46px_rgba(144,30,212,0.14)] hover:shadow-[0_24px_54px_rgba(144,30,212,0.2)]'
                    : 'border border-[#EAE2F6] bg-white shadow-[0_6px_24px_rgba(37,32,51,0.04)] hover:border-[#DCD0F0] hover:shadow-[0_16px_36px_rgba(144,30,212,0.1)]'
                }`}
              >
                <div>
                  {/* Header row */}
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl font-bold text-[#252033]">
                      {plan.name}
                    </h3>
                    {isHighlighted ? (
                      <span className="text-xs font-semibold tracking-[0.06em] uppercase text-[#901ED4] whitespace-nowrap shrink-0">
                        {content.highlightedLabel}
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-[#777184] tabular-nums whitespace-nowrap shrink-0">
                        {plan.duration}
                      </span>
                    )}
                  </div>

                  {/* Strikethrough discount line */}
                  <div className="mt-4 min-h-[22px] flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
                    {displayOriginalMonthly && discountPercent > 0 ? (
                      <>
                        <span className="font-medium text-[#9A93A8] line-through decoration-[#E11D48]/80 decoration-2 tabular-nums">
                          {displayOriginalMonthly}
                        </span>
                        <span aria-hidden="true" className="text-[#C7BBD8]">
                          ·
                        </span>
                        <span className="font-semibold text-[#E11D48] tabular-nums">
                          {language === 'id' ? `Diskon ${discountPercent}%` : `${discountPercent}% Off`}
                        </span>
                        <span aria-hidden="true" className="text-[#C7BBD8]">
                          ·
                        </span>
                        <span className="font-semibold text-[#7015A8] tabular-nums">
                          {language === 'id'
                            ? `Hemat ${formatCurrency(savingsAmount, language)}`
                            : `Save ${formatCurrency(savingsAmount, language)}`}
                        </span>
                      </>
                    ) : (
                      <span className="text-xs font-medium text-[#777184]">
                        {content.basePriceNote}
                      </span>
                    )}
                  </div>

                  {/* Main monthly rate */}
                  <div className="mt-1 flex items-baseline gap-1.5" aria-live="polite" aria-atomic="true">
                    {displayMonthly ? (
                      <>
                        <span className="font-display text-4xl font-bold tracking-tight text-[#252033] tabular-nums">
                          {displayMonthly}
                        </span>
                        <span className="text-sm font-medium text-[#777184]">
                          {content.perMonthSuffix}
                        </span>
                      </>
                    ) : (
                      <span className="font-display text-2xl font-bold tracking-tight text-[#777184]">
                        {pricingStatus === 'error'
                          ? copy('Harga belum tersedia', 'Price unavailable')
                          : copy('Memuat harga...', 'Loading price...')}
                      </span>
                    )}
                  </div>

                  {/* Total billed */}
                  <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 text-xs text-[#777184] tabular-nums min-h-[18px]">
                    {displayTotal ? (
                      <>
                        <span>{content.totalBilledPrefix}</span>
                        {displayOriginalTotal && (
                          <span className="line-through decoration-[#E11D48]/75 decoration-[1.5px] text-[#9A93A8]">
                            {displayOriginalTotal}
                          </span>
                        )}
                        <span className="font-semibold text-[#252033]">
                          {displayTotal}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{plan.duration}</span>
                      </>
                    ) : (
                      <span>{plan.duration}</span>
                    )}
                  </div>

                  {/* Cost per day highlight */}
                  <div
                    className={`mt-5 flex items-baseline justify-between gap-3 rounded-xl px-4 py-3 ${
                      isHighlighted
                        ? 'bg-[#901ED4] text-white'
                        : 'bg-[#FAF7FF] border border-[#EDE7F6] text-[#252033]'
                    }`}
                  >
                    <span
                      className={`text-xs font-medium ${
                        isHighlighted ? 'text-white/85' : 'text-[#777184]'
                      }`}
                    >
                      {savingsAmount > 0 && plan.months === 6
                        ? copy(
                            `Hemat ${formatCurrency(savingsAmount, language)} vs bulanan`,
                            `Save ${formatCurrency(savingsAmount, language)} vs monthly`
                          )
                        : savingsAmount > 0 && plan.months === 12 && displayPerDay
                          ? copy(`Cuma ≈ ${displayPerDay} per hari`, `Only ≈ ${displayPerDay} a day`)
                          : plan.perDayNote}
                    </span>
                    <span className="font-display text-base font-bold tabular-nums whitespace-nowrap shrink-0">
                      {displayPerDay ? `≈ ${displayPerDay}` : '—'}{' '}
                      <span
                        className={`text-xs font-medium ${
                          isHighlighted ? 'text-white/85' : 'text-[#777184]'
                        }`}
                      >
                        {content.perDaySuffix}
                      </span>
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#777184]">
                    {plan.description}
                  </p>

                  <div className="my-6 h-px bg-[#EDE7F6]" />

                  <ul className="space-y-3">
                    {plan.benefits.map((benefit) => (
                      <li
                        key={benefit}
                        className="flex items-start gap-3 text-sm text-[#252033]"
                      >
                        <span
                          className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${
                            isHighlighted
                              ? 'bg-[#901ED4] text-white'
                              : 'bg-[#F3E8FF] text-[#7015A8]'
                          }`}
                          aria-hidden="true"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </span>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 space-y-2.5">
                  {quote && offer?.available ? (
                    <MidtransCheckout
                      quote={quote}
                      plan={offer}
                      buttonClassName={buttonClassName}
                      buttonLabel={content.subscribeButton}
                    />
                  ) : (
                    <button type="button" disabled className={buttonClassName}>
                      {pricingStatus === 'loading'
                        ? copy('Memuat pembayaran...', 'Loading checkout...')
                        : content.subscribeButton}
                    </button>
                  )}

                  <p className="text-center text-[11px] leading-relaxed text-[#777184]" role="status">
                    {pricingStatus === 'loading'
                      ? copy('Memeriksa ketersediaan paket...', 'Checking plan availability...')
                      : pricingStatus === 'error'
                        ? copy(
                            'Region belum terdeteksi. Muat ulang di atas untuk melanjutkan.',
                            'Region unavailable. Retry above to continue.'
                          )
                        : quote?.production
                          ? copy(
                              'Diproses via Midtrans · Login Google saat checkout.',
                              'Processed via Midtrans · Sign in with Google at checkout.'
                            )
                          : copy(
                              'Mode Sandbox Midtrans · Login Google saat checkout.',
                              'Midtrans Sandbox mode · Sign in with Google at checkout.'
                            )}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
