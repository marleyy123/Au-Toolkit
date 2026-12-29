import { useEffect, useState } from 'react';
import { midtransPlans } from '../../../../lib/midtrans-plans.js';

export type PlanQuote = { id: string; title?: string; accessDays: number; amount: number; checkout: string | null; available?: boolean };
export type Quote = { country: string; region: 'indonesia' | 'international'; amount: number; currency: 'IDR'; checkout: string | null; plans: PlanQuote[]; provider: 'midtrans'; production: boolean; ready: boolean; reason?: string | null };
type PricingState = { status: 'loading' | 'error'; quote?: never } | { status: 'ready'; quote: Quote };

function readQuote(value: unknown): Quote {
  const data = value as Quote & { success?: boolean };
  if (!data || data.success !== true || !/^[A-Z]{2}$/.test(data.country) || data.currency !== 'IDR' ||
      data.region !== (data.country === 'ID' ? 'indonesia' : 'international') ||
      data.provider !== 'midtrans' ||
      typeof data.production !== 'boolean' ||
      typeof data.ready !== 'boolean' ||
      data.checkout !== null ||
      !Array.isArray(data.plans)) {
    throw new Error('Invalid quote');
  }
  const plans: PlanQuote[] = midtransPlans(data.country, data);
  if (data.amount !== plans[0].amount || data.plans.length !== plans.length) {
    throw new Error('Invalid quote plans');
  }
  for (const plan of plans) {
    const matches = data.plans.filter(item => item?.id === plan.id);
    if (matches.length !== 1 || matches[0].accessDays !== plan.accessDays || matches[0].amount !== plan.amount) {
      throw new Error('Invalid plan');
    }
    if (matches[0].checkout !== null || matches[0].available !== true) {
      throw new Error('Invalid payment plan');
    }
    plan.checkout = null;
    plan.available = matches[0].available;
  }
  return { ...data, plans };
}

export function useRegionalPricing() {
  const [state, setState] = useState<PricingState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    setState({ status: 'loading' });
    const timeout = window.setTimeout(() => controller.abort(), 8000);
    (async () => {
      try {
        const response = await fetch('/api/regional-pricing', { cache: 'no-store', signal: controller.signal });
        if (!response.ok) throw new Error('Region unavailable');
        const quote = readQuote(await response.json());
        if (!disposed) setState({ status: 'ready', quote });
      } catch {
        if (!disposed) setState({ status: 'error' });
      } finally { window.clearTimeout(timeout); }
    })();
    return () => { disposed = true; controller.abort(); window.clearTimeout(timeout); };
  }, [attempt]);
  return { ...state, retry: () => setAttempt(current => current + 1) };
}
