import { FormEvent, useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, X } from 'lucide-react';
import { PRICING_TIERS, PublisherNiche, TierId } from '../data/content';

interface OrderModalProps {
  open: boolean;
  initialTier: TierId;
  publisherCode?: string;
  initialNiche?: PublisherNiche;
  onClose: () => void;
}

export function OrderModal({
  open,
  initialTier,
  publisherCode,
  initialNiche,
  onClose,
}: OrderModalProps) {
  const [tier, setTier] = useState<TierId>(initialTier);
  const [placementType, setPlacementType] = useState<'guest_post' | 'niche_edit'>(
    'guest_post'
  );
  const [quantity, setQuantity] = useState<number>(initialTier === 'volume' ? 10 : 3);
  const [includeWriting, setIncludeWriting] = useState<boolean>(true);
  const [targetUrl, setTargetUrl] = useState('');
  const [anchorText, setAnchorText] = useState('');
  const [niche, setNiche] = useState<string>('Gaming');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setTier(initialTier);
      setQuantity(initialTier === 'volume' ? 10 : 1);
      setIncludeWriting(initialTier !== 'starter');
      if (initialNiche) {
        setNiche(initialNiche);
      }
      setNotes(
        publisherCode
          ? `Interested in publisher slot ${publisherCode} or similar verified domain.`
          : ''
      );
      setError('');
      setSubmittedRef(null);
    }
  }, [open, initialTier, publisherCode, initialNiche]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const selectedTierObj = PRICING_TIERS.find((t) => t.id === tier);
  const baseUnitPrice =
    tier === 'volume' ? 90 : selectedTierObj ? selectedTierObj.pricePerLink : 100;
  const writingAddonPerLink = tier === 'starter' && includeWriting ? 5 : 0;
  const volumeDiscountRate = quantity >= 10 ? 0.1 : 0;
  const subtotal = (baseUnitPrice + writingAddonPerLink) * quantity;
  const discountAmount = Math.round(subtotal * volumeDiscountRate);
  const estimatedTotal = subtotal - discountAmount;

  const whatsappSummary = [
    `Hello, I'd like to request publisher matches:`,
    `Tier: ${tier.toUpperCase()}`,
    `Placement: ${placementType === 'guest_post' ? 'PBN' : 'SIDEBAR'}`,
    `Quantity: ${quantity} ${quantity === 1 ? 'link' : 'links'}`,
    `Niche: ${niche}`,
    targetUrl.trim() ? `Target URL: ${targetUrl.trim()}` : null,
    anchorText.trim() ? `Anchor Text: ${anchorText.trim()}` : null,
    email.trim() ? `Email: ${email.trim()}` : null,
    notes.trim() ? `Notes: ${notes.trim()}` : null,
    `Estimated Total: $${estimatedTotal.toLocaleString()}`,
  ]
    .filter(Boolean)
    .join('\n');

  const whatsappHref = `https://wa.me/8801301251827?text=${encodeURIComponent(
    whatsappSummary
  )}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!targetUrl.trim()) {
      setError('Please enter the target URL you want linked.');
      return;
    }
    if (!anchorText.trim()) {
      setError('Please provide your preferred anchor text (or write "brand/natural").');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid work email so we can send publisher matches.');
      return;
    }

    setError('');
    const randomCode = `ML-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(randomCode);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-5 sm:px-8">
          <div>
            <p className="text-xs font-semibold text-[#1D4ED8]">
              {tier === 'volume' ? 'Agency & Volume Request' : 'Order Placement'}
            </p>
            <h2
              id="order-modal-title"
              className="mt-1 font-display text-xl font-bold text-slate-950 sm:text-2xl"
            >
              Configure Your PBN Backlink Order
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close order modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-950 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="px-6 py-6 sm:px-8">
          {submittedRef ? (
            <div className="py-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="font-display text-base font-bold text-slate-950">
                    Order Brief Received — Ref {submittedRef}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700">
                    We’ve sent a confirmation summary to{' '}
                    <span className="font-semibold text-slate-950">{email}</span>. Our
                    account team will send vetted domain matches and traffic screenshots
                    for your approval before invoicing or publishing.
                  </p>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-slate-200 bg-[#F8F9FA] p-5 text-sm sm:grid-cols-4">
                <div>
                  <p className="text-xs text-slate-500">Tier</p>
                  <p className="mt-0.5 font-semibold capitalize text-slate-950">
                    {tier}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Quantity</p>
                  <p className="mt-0.5 font-mono font-semibold text-slate-950 tabular-figures">
                    {quantity} {quantity === 1 ? 'link' : 'links'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Format</p>
                  <p className="mt-0.5 font-semibold text-slate-950">
                    {placementType === 'guest_post' ? 'PBN' : 'SIDEBAR'}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Estimated Total</p>
                  <p className="mt-0.5 font-mono font-semibold text-slate-950 tabular-figures">
                    ${estimatedTotal.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 cursor-pointer"
                >
                  Return to Page
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              {/* Tier Segmented Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-700">
                  Select Tier
                </label>
                <div
                  role="group"
                  aria-label="Pricing tier selection"
                  className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4"
                >
                  {(
                    [
                      { id: 'starter', label: 'Starter · $30' },
                      { id: 'growth', label: 'Growth · $100' },
                      { id: 'authority', label: 'Authority · $200' },
                      { id: 'volume', label: 'Volume (10+)' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setTier(item.id);
                        if (item.id === 'volume' && quantity < 10) {
                          setQuantity(10);
                        }
                      }}
                      className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        tier === item.id
                          ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Placement Type + Quantity */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Placement Type
                  </label>
                  <div className="mt-2 grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1">
                    <button
                      type="button"
                      onClick={() => setPlacementType('guest_post')}
                      className={`min-h-[38px] rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        placementType === 'guest_post'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      PBN
                    </button>
                    <button
                      type="button"
                      onClick={() => setPlacementType('niche_edit')}
                      className={`min-h-[38px] rounded-md px-2.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                        placementType === 'niche_edit'
                          ? 'bg-white text-slate-950 shadow-xs'
                          : 'text-slate-600 hover:text-slate-950'
                      }`}
                    >
                      SIDEBAR
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Number Of Order
                  </label>
                  <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-200 bg-white px-2 py-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease link quantity"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="font-mono text-base font-semibold text-slate-950 tabular-figures">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(100, q + 1))}
                      aria-label="Increase link quantity"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Starter Content Writing Toggle */}
              {tier === 'starter' && (
                <label className="flex items-start gap-3 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={includeWriting}
                    onChange={(e) => setIncludeWriting(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-[#1D4ED8] focus:ring-[#1D4ED8]"
                  />
                  <span className="text-sm text-slate-700">
                    <span className="font-semibold text-slate-950">
                      Add editorial content writing (+$5 / link)
                    </span>
                    <span className="mt-0.5 block text-xs text-slate-500">
                      Uncheck if you will supply your own publisher-ready article.
                    </span>
                  </span>
                </label>
              )}

              {/* Target Details */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-target-url"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Target URL
                  </label>
                  <input
                    id="order-target-url"
                    type="url"
                    value={targetUrl}
                    onChange={(e) => setTargetUrl(e.target.value)}
                    placeholder="https://yourdomain.com/target-page"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="order-anchor"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Preferred Anchor Text
                  </label>
                  <input
                    id="order-anchor"
                    type="text"
                    value={anchorText}
                    onChange={(e) => setAnchorText(e.target.value)}
                    placeholder="e.g., licensed NJ sportsbooks"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="order-niche"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Primary Niche / Vertical
                  </label>
                  <select
                    id="order-niche"
                    value={niche}
                    onChange={(e) => setNiche(e.target.value)}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  >
                    <option value="Gaming">Gaming</option>
                    <option value="Finance">Finance</option>
                    <option value="Tech">Tech</option>
                    <option value="Business & SaaS">Business &amp; SaaS</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Other / Multi-Niche">Other / Multi-Niche</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="order-email"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Work Email
                  </label>
                  <input
                    id="order-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="order-notes"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Notes or State / Compliance Requirements (Optional)
                </label>
                <textarea
                  id="order-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share target US states, preferred DR floor, or sites to exclude."
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs font-medium text-red-700">
                  {error}
                </p>
              )}

              {/* Live Cost Estimate Summary */}
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-[#F8F9FA] p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-xs text-slate-600">
                  <p className="font-semibold text-slate-900">
                    Estimated Order Total ({quantity} {quantity === 1 ? 'link' : 'links'})
                  </p>
                  <p className="mt-0.5">
                    {tier !== 'starter'
                      ? 'Content writing included'
                      : includeWriting
                        ? 'Includes +$5/link editorial writing'
                        : 'Client-supplied content'}
                    {volumeDiscountRate > 0 ? ' · 10% volume rate applied' : ''}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <p className="font-mono text-2xl font-bold text-slate-950 tabular-figures">
                    ${estimatedTotal.toLocaleString()}
                  </p>
                  <p className="text-xs text-slate-500">
                    No charge until you approve sites
                  </p>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs text-slate-500">
                  Questions? Email{' '}
                  <a
                    href="mailto:talharjubayer@gmail.com"
                    className="font-medium text-slate-700 underline"
                  >
                    talharjubayer@gmail.com
                  </a>
                </p>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg bg-[#1D4ED8] px-6 py-2.5 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#1E40AF] cursor-pointer"
                >
                  Request Publisher Matches
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
