import { Check } from 'lucide-react';
import {
  BRAND,
  IMAGES,
  PROCESS_STEPS,
  WHY_PILLARS,
} from '../data/content';
import { EditorialImage } from './EditorialImage';

export function ProcessAndValueSection() {
  return (
    <>
      {/* Quick Answer + Editorial Vetting Visual */}
      <section id="services" className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-sm font-medium text-[#1D4ED8]">Quick Answer</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                What a Private Network of Vetted Domains Actually Does
              </h2>
              <p className="mt-6 text-base leading-relaxed text-slate-700 sm:text-lg">
                A PBN backlinks service builds and manages a private network of aged,
                independently hosted websites, then places links to your site within
                relevant content on those domains — giving you full control over anchor
                text and placement to help search engines see your site as more
                authoritative, which can improve your rankings and organic traffic over
                time.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-slate-200 pt-6 text-xs text-slate-500">
                <span>Manual domain auditing</span>
                <span aria-hidden="true">·</span>
                <span>Independent organic traffic checks</span>
                <span aria-hidden="true">·</span>
                <span>Capped outbound slots</span>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-5">
              <EditorialImage
                src={IMAGES.editorialVetting}
                alt="Editorial SEO specialist auditing domain traffic sheets and content history at a desk"
                caption="Manual domain audit and editorial review"
                className="aspect-[4/3] lg:aspect-auto lg:h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How It Works — 3-Step Editorial Sequence */}
      <section id="how-it-works" className="border-b border-slate-200 bg-[#F8F9FA] py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8]">How It Works</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              From Order to Live Link in Three Steps
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              No outreach, no chasing publishers, no guesswork on whether a site is
              actually worth it.
            </p>
          </div>

          <div className="mt-12 grid gap-8 border-t border-slate-200 pt-10 md:grid-cols-3 md:gap-10">
            {PROCESS_STEPS.map((step) => (
              <div key={step.number} className="flex flex-col">
                <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-figures">
                  {step.number}.
                </span>
                <h3 className="mt-3 font-display text-xl font-bold tracking-tight text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Meridian Links — Asymmetric Split with Isolated Hosting Infrastructure */}
      <section id="about" className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:order-1 lg:col-span-5">
              <EditorialImage
                src={IMAGES.infrastructure}
                alt="Isolated server infrastructure corridor representing unique hosting accounts and independent IP ranges"
                caption="Isolated hosting accounts and unique IP architecture"
                className="aspect-[4/3] lg:aspect-auto lg:h-full"
              />
            </div>

            <div className="order-1 flex flex-col justify-center lg:order-2 lg:col-span-7">
              <p className="text-sm font-medium text-[#1D4ED8]">Why {BRAND.name}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
                Built for Buyers Who’ve Been Burned by Cheap Link Sellers
              </h2>

              <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
                {WHY_PILLARS.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="border-t border-slate-200 pt-5"
                  >
                    <div className="flex items-center gap-2.5">
                      <Check
                        className="h-4 w-4 shrink-0 text-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      <h3 className="font-display text-base font-bold text-slate-950">
                        {pillar.title}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
