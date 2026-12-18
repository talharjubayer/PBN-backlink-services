import { Check, Minus } from 'lucide-react';
import {
  GAMING_VERTICAL_POINTS,
  IMAGES,
  PRICING_TIERS,
  PROS_CONS_ROWS,
  TierId,
} from '../data/content';
import { EditorialImage } from './EditorialImage';

interface VerticalsAndCompareSectionProps {
  onSelectTier: (tier: TierId) => void;
}

export function VerticalsAndCompareSection({
  onSelectTier,
}: VerticalsAndCompareSectionProps) {
  return (
    <>
      {/* Built For Competitive Verticals — Dark Architectural Band */}
      <section className="bg-[#0F172A] py-20 text-slate-100 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm font-medium tracking-[0.01em] text-blue-300">
                Built For Competitive Verticals
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                PBN Backlinks for Licensed US Gaming &amp; Sports Betting Sites
              </h2>
              <p className="mt-5 text-base leading-relaxed tracking-[0.01em] text-slate-300">
                Online sports betting and casino gaming are legal and regulated in a
                growing number of US states. It’s also one of the highest-CPC, most
                competitive verticals in SEO — mainstream publishers rarely link to
                gambling brands regardless of budget, which is exactly where PBN
                backlinks earn their keep.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 lg:col-span-6">
              <EditorialImage
                src={IMAGES.regulatedStadium}
                alt="Modern American sports stadium press box illuminated at dusk"
                caption="Regulated US sports betting and gaming vertical"
                darkFallback
                className="aspect-[16/9] lg:aspect-auto lg:h-full"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-[#0F172A]/25 to-transparent"
                aria-hidden="true"
              />
              <div className="absolute right-6 bottom-5 left-6 flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.01em] text-slate-200">
                <span className="font-medium text-white">
                  Licensed US operators only
                </span>
                <span className="font-mono text-slate-300">
                  State-level anchor &amp; editorial alignment
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 grid gap-8 border-t border-slate-800 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {GAMING_VERTICAL_POINTS.map((point) => (
              <div key={point.title}>
                <div className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-base font-semibold tracking-[0.01em] text-white">
                    {point.title}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed tracking-[0.01em] text-slate-300">
                  {point.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compare — What You Actually Get at Each Tier */}
      <section id="compare" className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8]">Compare</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              What You Actually Get at Each Tier
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Every specification is verified prior to publication and included in your
              post-placement delivery report.
            </p>
          </div>

          <div className="mt-10 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8F9FA] text-xs font-semibold text-slate-600">
                  <th className="py-4 pr-4 pl-6">Tier</th>
                  <th className="px-4 py-4">Price / Link</th>
                  <th className="px-4 py-4">Domain Rating</th>
                  <th className="px-4 py-4">Backlinks</th>
                  <th className="px-4 py-4">Turnaround</th>
                  <th className="px-4 py-4">Content Writing</th>
                  <th className="py-4 pr-6 pl-4 text-right">Order</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {PRICING_TIERS.map((tier) => (
                  <tr
                    key={tier.id}
                    className={`transition-colors hover:bg-slate-50/80 ${
                      tier.popular ? 'bg-[#1D4ED8]/[0.025]' : ''
                    }`}
                  >
                    <td className="py-4 pr-4 pl-6 font-display font-bold text-slate-950">
                      <span>{tier.name}</span>
                      {tier.popular && (
                        <span className="ml-2 text-xs font-medium text-[#1D4ED8]">
                          · Most Popular
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4 font-mono font-semibold text-slate-950 tabular-figures">
                      ${tier.pricePerLink}
                    </td>
                    <td className="px-4 py-4 font-mono text-slate-700 tabular-figures">
                      {tier.domainRating.replace('DR ', '')}
                    </td>
                    <td className="px-4 py-4 font-mono text-slate-700 tabular-figures">
                      {tier.verifiedTraffic}
                    </td>
                    <td className="px-4 py-4 font-mono text-slate-700 tabular-figures">
                      {tier.turnaround.replace(' business', '')}
                    </td>
                    <td className="px-4 py-4 text-slate-700">
                      {tier.contentWritingLabel}
                    </td>
                    <td className="py-4 pr-6 pl-4 text-right">
                      <button
                        type="button"
                        onClick={() => onSelectTier(tier.id)}
                        className="font-medium text-[#1D4ED8] whitespace-nowrap hover:text-[#1E40AF] hover:underline cursor-pointer"
                      >
                        Select {tier.name}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Weigh the Trade-offs — Honest Pros and Cons */}
      <section id="pros-cons" className="border-b border-slate-200 bg-[#F8F9FA] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8]">Weigh the Trade-offs</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              PBN Backlinks and Casino Guestpost: Pros and Cons
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              An honest side-by-side of what you gain and what you’re trading off before
              you buy.
            </p>
          </div>

          <div className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-white">
            {/* Desktop Header Row */}
            <div className="hidden grid-cols-2 divide-x divide-slate-200 border-b border-slate-200 bg-[#F8F9FA] md:grid">
              <div className="px-7 py-4">
                <p className="font-display text-sm font-bold text-emerald-900">
                  Pros — What you gain
                </p>
              </div>
              <div className="px-7 py-4">
                <p className="font-display text-sm font-bold text-slate-900">
                  Cons — What you trade off
                </p>
              </div>
            </div>

            {/* Paired Rows */}
            <div className="divide-y divide-slate-200">
              {PROS_CONS_ROWS.map((row, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-1 divide-y divide-slate-100 md:grid-cols-2 md:divide-x md:divide-y-0 md:divide-slate-200"
                >
                  <div className="flex items-start gap-3 px-6 py-4.5 sm:px-7">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-emerald-700">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="mb-1 block text-xs font-semibold text-emerald-800 md:hidden">
                        Pro
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {row.pro}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 bg-slate-50/40 px-6 py-4.5 sm:px-7">
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center text-red-700">
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <span className="mb-1 block text-xs font-semibold text-red-800 md:hidden">
                        Con
                      </span>
                      <p className="text-sm leading-relaxed text-slate-700">
                        {row.con}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
