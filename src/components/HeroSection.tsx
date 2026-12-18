import { FormEvent, useState } from 'react';
import { ArrowRight, CheckCircle2, Clock, Mail, Star } from 'lucide-react';
import { BRAND, HERO_STATS } from '../data/content';

export function HeroSection() {
  const [siteUrl, setSiteUrl] = useState('');
  const [keywords, setKeywords] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleConsultSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmedUrl = siteUrl.trim();
    const trimmedKeywords = keywords.trim();
    const trimmedEmail = email.trim();

    if (!trimmedUrl) {
      setError('Please enter your website URL so we can review your link profile.');
      return;
    }
    if (!trimmedKeywords) {
      setError('Please enter at least one target keyword or page topic.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid work email address.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('https://formsubmit.co/ajax/talharjubayer@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          website_url: trimmedUrl,
          target_keywords: trimmedKeywords,
          email: trimmedEmail,
          _subject: 'New PBN Fit Check Request',
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitted(true);
    } catch {
      setError(
        'Could not send your request right now. Please try again or email talharjubayer@gmail.com directly.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="top" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-6 pt-14 pb-12 lg:pt-20 lg:pb-16">
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8]">
                Backlinks Service
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-slate-950"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                  lineHeight: 1.08,
                }}
              >
                PBN Backlinks Service Built on Verified Traffic, Not Inflated Metrics
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                {BRAND.name} builds and manages a private network of aged, hand-vetted
                domains — each with its own hosting, IP range, and content history — so
                your PBN backlinks look, act, and rank like natural editorial links.
                Transparent per-link pricing, manual placement, full metrics reporting.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <a
                  href="#pricing"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <span>See Pricing &amp; Packages</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#faq"
                  className="inline-flex min-h-[44px] items-center text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-slate-950 hover:decoration-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
                >
                  Is This Safe? Read the FAQ
                </a>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-6 text-sm text-slate-600">
              <div className="flex items-center gap-0.5 text-amber-500" aria-label="Rated 5 out of 5 stars">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                ))}
              </div>
              <span aria-hidden="true" className="text-slate-300">
                ·
              </span>
              <span className="font-medium text-slate-700">
                Verified traffic, independently checked on every listed site
              </span>
            </div>
          </div>

          {/* Right Pre-Order Consultation Card */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8F9FA] p-7 sm:p-8 lg:col-span-5">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-xs font-semibold text-slate-500">
                  Talk to us before you order
                </p>
                <span className="text-xs font-medium text-slate-500">
                  No obligation
                </span>
              </div>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-slate-950">
                PBN Account Team
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Send us your site and target keywords — we’ll tell you honestly whether
                PBN links make sense for your situation before you pay for anything.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-emerald-200 bg-white p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Review request received
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Our account team will review <span className="font-medium text-slate-900">{siteUrl}</span> and reply to{' '}
                        <span className="font-medium text-slate-900">{email}</span> within one business day with a candid fit assessment.
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(false);
                          setSiteUrl('');
                          setKeywords('');
                          setEmail('');
                        }}
                        className="mt-3 text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        Submit another domain
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  action="https://formsubmit.co/talharjubayer@gmail.com"
                  method="POST"
                  onSubmit={handleConsultSubmit}
                  noValidate
                  className="mt-5 space-y-3.5"
                >
                  <input type="hidden" name="_subject" value="New PBN Fit Check Request" />
                  <div>
                    <label
                      htmlFor="hero-site-url"
                      className="block text-xs font-medium text-slate-700"
                    >
                      Your website URL
                    </label>
                    <input
                      id="hero-site-url"
                      name="website_url"
                      type="url"
                      value={siteUrl}
                      onChange={(e) => setSiteUrl(e.target.value)}
                      placeholder="https://yourdomain.com"
                      className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-keywords"
                      className="block text-xs font-medium text-slate-700"
                    >
                      Target keywords
                    </label>
                    <input
                      id="hero-keywords"
                      name="target_keywords"
                      type="text"
                      value={keywords}
                      onChange={(e) => setKeywords(e.target.value)}
                      placeholder="e.g., NJ sportsbook bonus, B2B payroll software"
                      className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="hero-email"
                      className="block text-xs font-medium text-slate-700"
                    >
                      Work email
                    </label>
                    <input
                      id="hero-email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15 focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-1 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                  >
                    {isSubmitting ? 'Sending...' : 'Request Honest Fit Check'}
                  </button>
                </form>
              )}
            </div>

            <div className="mt-6 flex flex-col gap-2 border-t border-slate-200 pt-5 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
              <a
                href="mailto:talharjubayer@gmail.com"
                className="inline-flex items-center gap-2 font-medium text-slate-800 hover:text-[#1D4ED8]"
              >
                <Mail className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>talharjubayer@gmail.com</span>
              </a>
              <span className="inline-flex items-center gap-2 text-slate-500">
                <Clock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
                <span>{BRAND.hours}</span>
              </span>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip Below Hero Split */}
        <div className="mt-12 grid grid-cols-2 gap-y-6 border-t border-slate-200 pt-10 sm:grid-cols-4 sm:divide-x sm:divide-slate-200">
          {HERO_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={idx > 0 ? 'sm:pl-8' : ''}
            >
              <p className="font-mono text-2xl font-semibold tracking-tight text-slate-950 tabular-figures sm:text-3xl">
                {stat.value}
              </p>
              <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
