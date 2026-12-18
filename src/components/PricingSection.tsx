import { ArrowRight, Check } from 'lucide-react';
import { PRICING_TIERS, TierId } from '../data/content';

interface PricingSectionProps {
  onSelectTier: (tier: TierId) => void;
}

export function PricingSection({ onSelectTier }: PricingSectionProps) {
  return (
    <section id="pricing" className="border-b border-slate-200 bg-[#F8F9FA] py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#1D4ED8]">Pricing</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
            Simple, Per-Link Pricing — No Subscriptions Required
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            Every tier includes manual site vetting, editorial submission, and a live URL
            once published. Transparent per-link pricing with zero monthly lock-in.
          </p>
        </div>

        {/* 3-Column Pricing Grid */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isPopular = Boolean(tier.popular);
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-2xl border p-8 transition-colors ${
                  isPopular
                    ? 'border-[#1D4ED8] bg-white shadow-sm'
                    : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold text-slate-950">
                      {tier.name}
                    </h3>
                    {isPopular && (
                      <span className="text-xs font-semibold text-[#1D4ED8]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="mt-2 text-sm text-slate-600">{tier.tagline}</p>

                  <div className="mt-6 flex items-baseline gap-1.5 border-b border-slate-100 pb-6">
                    <span className="font-mono text-4xl font-semibold tracking-tight text-slate-950 tabular-figures">
                      ${tier.pricePerLink}
                    </span>
                    <span className="text-sm text-slate-500">/ link</span>
                  </div>

                  <ul className="mt-6 space-y-3.5 text-sm text-slate-700">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectTier(tier.id)}
                  className={`mt-8 flex min-h-[46px] w-full items-center justify-center rounded-lg px-5 py-3 text-sm font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer ${
                    isPopular
                      ? 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF] focus-visible:outline-[#1D4ED8]'
                      : 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50 focus-visible:outline-slate-900'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        {/* Volume Callout + Anchor to Publisher Inventory */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white px-6 py-5 sm:flex-row sm:items-center">
          <div className="text-sm text-slate-700">
            <span className="font-semibold text-slate-950">
              Ordering 10+ links per month?
            </span>{' '}
            <button
              type="button"
              onClick={() => onSelectTier('volume')}
              className="font-medium text-[#1D4ED8] underline decoration-[#1D4ED8]/40 underline-offset-4 hover:text-[#1E40AF] cursor-pointer"
            >
              Contact us for volume / agency pricing.
            </button>
          </div>

          <a
            href="#inventory"
            className="inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold text-slate-900 whitespace-nowrap shrink-0 hover:text-[#1D4ED8]"
          >
            <span>Browse Publisher Inventory</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
