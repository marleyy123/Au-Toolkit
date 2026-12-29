// Active Midtrans catalog aligned with the AU Toolkit landing page pricing.
export const MIDTRANS_PLANS = [
  { id: 'monthly', title: 'Akses 1 Bulan', accessDays: 30, domesticAmount: 20000, internationalAmount: 50000 },
  { id: 'semiannual', title: 'Akses 6 Bulan', accessDays: 180, domesticAmount: 108000, internationalAmount: 270000 },
  { id: 'yearly', title: 'Akses 1 Tahun', accessDays: 365, domesticAmount: 192000, internationalAmount: 480000 },
];

export function midtransPlans(country, context) {
  const env = typeof context === 'object' && context !== null ? context : (typeof process !== 'undefined' ? process.env : {});
  const devPriceStr = env?.MIDTRANS_DEV_PRICE || env?.VITE_MIDTRANS_DEV_PRICE ||
    (typeof process !== 'undefined' && process.env ? process.env.VITE_MIDTRANS_DEV_PRICE : null) ||
    (env?.plans?.[0]?.amount ? String(env.plans[0].amount) : null);
  const devPrice = devPriceStr ? Number(devPriceStr) : null;

  return MIDTRANS_PLANS.map(plan => {
    let amount = country === 'ID' ? plan.domesticAmount : plan.internationalAmount;
    if (devPrice !== null && plan.id === 'monthly') {
      amount = devPrice;
    }
    return {
      id: plan.id,
      title: plan.title,
      accessDays: plan.accessDays,
      amount,
      checkout: null,
      available: true
    };
  });
}
