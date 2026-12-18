import { Fragment, useMemo, useState } from 'react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import {
  PUBLISHER_SAMPLES,
  PublisherNiche,
  PublisherSample,
  TierId,
} from '../data/content';

interface PublisherInventorySectionProps {
  onReserveSite: (tier: TierId, publisherCode: string, niche?: PublisherNiche) => void;
}

type DrRange = 'all' | 'US' | 'Co.uk' | 'DE' | 'ID';
type TrafficRange = 'all' | 'KR' | 'EU' | 'BR';
type SortOption = 'dr-desc' | 'traffic-desc' | 'price-asc' | 'age-desc';

type ServiceFilterOption =
  | 'All'
  | 'EDU'
  | 'CBD & Vape'
  | 'CASINO TLD'
  | 'BET TLD'
  | 'CA';

const NICHE_OPTIONS: ServiceFilterOption[] = [
  'All',
  'EDU',
  'CBD & Vape',
  'CASINO TLD',
  'BET TLD',
  'CA',
];

const DR_OPTIONS: Array<{ id: Exclude<DrRange, 'all'>; label: string }> = [
  { id: 'US', label: 'US' },
  { id: 'Co.uk', label: 'Co.uk' },
  { id: 'DE', label: 'DE' },
  { id: 'ID', label: 'ID' },
];

const TRAFFIC_OPTIONS: Array<{ id: TrafficRange; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'KR', label: 'KR' },
  { id: 'EU', label: 'EU' },
  { id: 'BR', label: 'BR' },
];

function matchesDr(site: PublisherSample, drRange: DrRange): boolean {
  if (drRange === 'all') return true;
  return (site.nicheLabel ?? site.niche) === drRange;
}

function matchesTraffic(site: PublisherSample, trafficRange: TrafficRange): boolean {
  if (trafficRange === 'all') return true;
  return (site.nicheLabel ?? site.niche) === trafficRange;
}

export function PublisherInventorySection({
  onReserveSite,
}: PublisherInventorySectionProps) {
  const [selectedNiche, setSelectedNiche] = useState<ServiceFilterOption>('All');
  const [selectedDr, setSelectedDr] = useState<DrRange>('all');
  const [selectedTraffic, setSelectedTraffic] = useState<TrafficRange>('all');
  const [sortBy, setSortBy] = useState<SortOption>('dr-desc');
  const [expandedId, setExpandedId] = useState<string | null>(PUBLISHER_SAMPLES[0].id);

  const hasActiveFilters =
    selectedNiche !== 'All' || selectedDr !== 'all' || selectedTraffic !== 'all';

  const filteredSites = useMemo(() => {
    const filtered = PUBLISHER_SAMPLES.filter(
      (site) =>
        (selectedNiche === 'All' ||
          (site.nicheLabel ?? site.niche) === selectedNiche) &&
        matchesDr(site, selectedDr) &&
        matchesTraffic(site, selectedTraffic)
    );

    return [...filtered].sort((a, b) => {
      if (sortBy === 'dr-desc') {
        if (Boolean(a.featured) !== Boolean(b.featured)) {
          return a.featured ? -1 : 1;
        }
        if (a.featured && b.featured) {
          return (a.featuredRank ?? 99) - (b.featuredRank ?? 99);
        }
        return b.dr - a.dr;
      }
      if (sortBy === 'traffic-desc') return b.monthlyTrafficNum - a.monthlyTrafficNum;
      if (sortBy === 'price-asc') return a.price - b.price || b.dr - a.dr;
      return b.domainAgeYears - a.domainAgeYears || b.dr - a.dr;
    });
  }, [selectedNiche, selectedDr, selectedTraffic, sortBy]);

  const resetFilters = () => {
    setSelectedNiche('All');
    setSelectedDr('all');
    setSelectedTraffic('all');
    setSortBy('dr-desc');
  };

  return (
    <section
      id="inventory"
      className="border-b border-slate-200 bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8]">Publisher Inventory</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Explore Vetted PBN and Sidebar Links, DR &amp; Traffic
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Filter representative sites from our private network to inspect domain
              rating, independently verified organic traffic, hosting isolation, and
              per-link pricing before you order.
            </p>
          </div>

          <p className="text-xs leading-relaxed text-slate-500 lg:max-w-xs lg:text-right">
            Domain URLs are redacted to protect footprint hygiene. Full live URLs are
            shared with qualified buyers prior to placement.
          </p>
        </div>

        {/* Interactive Filter Controls */}
        <div className="mt-10 space-y-5 rounded-2xl border border-slate-200 bg-[#F8F9FA] p-5 sm:p-6">
          {/* Niche Filter Row */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <span className="text-xs font-semibold text-slate-700">PBN SERVICES</span>
            <div
              role="group"
              aria-label="Filter publishers by niche"
              className="flex flex-wrap items-center gap-1.5 rounded-lg bg-slate-200/70 p-1"
            >
              {NICHE_OPTIONS.map((niche) => (
                <button
                  key={niche}
                  type="button"
                  onClick={() => {
                    setSelectedNiche(niche);
                    setSelectedDr('all');
                    setSelectedTraffic('all');
                  }}
                  aria-pressed={selectedNiche === niche}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    selectedNiche === niche
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950'
                  }`}
                >
                  {niche}
                </button>
              ))}
            </div>
          </div>

          {/* Domain, Monthly Traffic, and Sort Row */}
          <div className="grid gap-4 border-t border-slate-200 pt-5 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-4">
              <span className="block text-xs font-semibold text-slate-700">
                Domain
              </span>
              <div
                role="group"
                aria-label="Filter publishers by domain"
                className="mt-2 flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1"
              >
                {DR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSelectedNiche('All');
                      setSelectedTraffic('all');
                      setSelectedDr((curr) => (curr === opt.id ? 'all' : opt.id));
                    }}
                    aria-pressed={selectedDr === opt.id}
                    className={`min-h-[34px] flex-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selectedDr === opt.id
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <span className="block text-xs font-semibold text-slate-700">
                More
              </span>
              <div
                role="group"
                aria-label="Filter publishers by monthly organic traffic"
                className="mt-2 flex flex-wrap gap-1 rounded-lg bg-slate-200/70 p-1"
              >
                {TRAFFIC_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSelectedNiche('All');
                      setSelectedDr('all');
                      setSelectedTraffic(opt.id);
                    }}
                    aria-pressed={selectedTraffic === opt.id}
                    className={`min-h-[34px] flex-1 rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                      selectedTraffic === opt.id
                        ? 'bg-white text-slate-950 shadow-xs'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-3">
              <label
                htmlFor="inventory-sort"
                className="block text-xs font-semibold text-slate-700"
              >
                Sort Placements
              </label>
              <select
                id="inventory-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="mt-2 block min-h-[42px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
              >
                <option value="dr-desc">Highest Domain Rating</option>
                <option value="traffic-desc">Highest Monthly Traffic</option>
                <option value="price-asc">Lowest Price per Link</option>
                <option value="age-desc">Oldest Domain Age</option>
              </select>
            </div>
          </div>
        </div>

        {/* Quiet Inline Result Summary Bar */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-slate-800 tabular-figures">
              Showing {filteredSites.length} of {PUBLISHER_SAMPLES.length} sample sites
            </span>
            <span aria-hidden="true">·</span>
            <span>Click any site row to inspect editorial focus &amp; ASN isolation</span>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 font-semibold text-[#1D4ED8] hover:text-[#1E40AF] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          )}
        </div>

        {/* Inventory Data Table or Empty State */}
        {filteredSites.length === 0 ? (
          <div className="mt-4 rounded-2xl border border-slate-200 bg-[#F8F9FA] px-6 py-12 text-center">
            <p className="font-display text-lg font-bold text-slate-950">
              No sample placements match that exact filter combination
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600">
              Higher Domain Rating sites in our vetted network carry proportionally higher
              verified organic traffic (for example, DR 60+ sites average 10,000+ monthly
              visitors). Try widening one range or request a custom inventory sheet.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={resetFilters}
                className="min-h-[42px] rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap hover:bg-slate-800 cursor-pointer"
              >
                Reset All Filters
              </button>
              <button
                type="button"
                onClick={() => onReserveSite('growth', 'Custom Inventory Request')}
                className="min-h-[42px] rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 whitespace-nowrap hover:bg-slate-50 cursor-pointer"
              >
                Request Custom Site List
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
            <table className="w-full min-w-[820px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-[#F8F9FA] text-xs font-semibold text-slate-600">
                  <th className="py-3.5 pr-4 pl-6">PBN Services</th>
                  <th className="px-4 py-3.5">Domain</th>
                  <th className="px-4 py-3.5">DR</th>
                  <th className="px-4 py-3.5">Services</th>
                  <th className="px-4 py-3.5">Free Content</th>
                  <th className="px-4 py-3.5">Time Duration</th>
                  <th className="px-4 py-3.5">Price</th>
                  <th className="py-3.5 pr-6 pl-4 text-right">Placement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredSites.map((site) => {
                  const isExpanded = expandedId === site.id;
                  return (
                    <Fragment key={site.id}>
                      <tr
                        onClick={() =>
                          setExpandedId((curr) => (curr === site.id ? null : site.id))
                        }
                        className={`cursor-pointer transition-colors hover:bg-slate-50/90 ${
                          isExpanded ? 'bg-slate-50/70' : ''
                        }`}
                      >
                        <td className="py-4 pr-4 pl-6">
                          <div className="flex items-start gap-2.5">
                            <ChevronDown
                              className={`mt-0.5 h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 ${
                                isExpanded ? 'rotate-180 text-[#1D4ED8]' : ''
                              }`}
                              aria-hidden="true"
                            />
                            <div>
                              <span className="font-mono text-xs font-semibold text-slate-950">
                                {site.code}
                              </span>
                              <p className="mt-0.5 text-xs text-slate-600">
                                {site.editorialFocus}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-4 py-4 text-slate-700 whitespace-nowrap">
                          {site.nicheLabel ?? site.niche}
                        </td>
                        <td className="px-4 py-4 font-mono font-semibold text-slate-950 tabular-figures">
                          {site.drLabel ?? site.dr}
                        </td>
                        <td className="px-4 py-4 font-mono text-slate-800 tabular-figures">
                          {site.monthlyTraffic}
                        </td>
                        <td className="px-4 py-4 font-mono text-slate-600 tabular-figures whitespace-nowrap">
                          {site.domainAge}
                        </td>
                        <td className="px-4 py-4 font-mono text-xs text-slate-600 tabular-figures whitespace-nowrap">
                          {site.turnaround}
                        </td>
                        <td className="px-4 py-4 font-mono font-semibold text-slate-950 tabular-figures whitespace-nowrap">
                          ${site.price}
                        </td>
                        <td
                          className="py-4 pr-6 pl-4 text-right whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              onReserveSite(site.tier, site.code, site.niche)
                            }
                            className="min-h-[34px] rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-900 whitespace-nowrap transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] cursor-pointer"
                          >
                            Reserve slot
                          </button>
                        </td>
                      </tr>

                      {isExpanded && (
                        <tr className="bg-[#F8F9FA]">
                          <td colSpan={8} className="px-6 py-5 sm:px-12">
                            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                              <div className="sm:col-span-2">
                                <p className="text-xs font-semibold text-slate-500">
                                  Sample Editorial Placement Context
                                </p>
                                <p className="mt-1 text-sm font-medium text-slate-900">
                                  PBN Services
                                </p>
                                <p className="mt-1.5 text-xs text-slate-600">
                                  Sidebar Link
                                </p>
                              </div>

                              <div>
                                <p className="text-xs font-semibold text-slate-500">
                                  Footprint Isolation
                                </p>
                                <p className="mt-1 font-mono text-xs text-slate-800">
                                  {site.hostingProfile}
                                </p>
                                <p className="mt-1 text-xs text-slate-600">
                                  {site.outboundCap}
                                </p>
                              </div>

                              <div className="flex items-end lg:justify-end">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onReserveSite(site.tier, site.code, site.niche)
                                  }
                                  className="min-h-[40px] rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E40AF] cursor-pointer"
                                >
                                  Request {site.code} · ${site.price}
                                </button>
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
