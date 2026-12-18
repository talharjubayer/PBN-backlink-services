import { useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
  Star,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticle,
  BRAND,
  FAQ_ITEMS,
  TESTIMONIALS,
} from '../data/content';

interface ProofFaqFooterSectionProps {
  onGetStarted: () => void;
  onOpenArticle: (article: BlogArticle) => void;
}

export function ProofFaqFooterSection({
  onGetStarted,
  onOpenArticle,
}: ProofFaqFooterSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const toggleFaq = (id: string) => {
    setOpenFaqId((current) => (current === id ? '' : id));
  };

  return (
    <>
      {/* Results — What Site Owners Say */}
      <section className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8]">Results</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              What Site Owners Say
            </h2>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.name}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8F9FA] p-7"
              >
                <div>
                  <div
                    className="flex items-center gap-0.5 text-amber-500"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <blockquote className="mt-5 text-base leading-relaxed text-slate-800">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-7 border-t border-slate-200 pt-4">
                  <p className="font-display text-sm font-bold text-slate-950">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {item.role} · {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="border-b border-slate-200 bg-[#F8F9FA] py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#1D4ED8]">FAQ</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
              Common Questions About Our PBN Backlinks Service
            </h2>
          </div>

          <div className="mt-10 divide-y divide-slate-200 border-t border-b border-slate-200 bg-white px-6 sm:px-8 rounded-2xl border">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left font-display text-base font-semibold text-slate-950 transition-colors hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] cursor-pointer sm:text-lg"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#1D4ED8]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="space-y-3 pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                    >
                      {item.answer && <p>{item.answer}</p>}
                      {item.bullets && item.bullets.length > 0 && (
                        <ul className="list-disc space-y-2 pl-5">
                          {item.bullets.map((bullet) => (
                            <li key={bullet}>{bullet}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final Conversion Band */}
      <section className="border-b border-slate-800 bg-[#0F172A] py-20 text-white">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Ready to Stop Guessing Which Sites Are Worth It?
              </h2>
              <p className="mt-4 text-base leading-relaxed tracking-[0.01em] text-slate-300">
                Browse verified publishers, see real pricing, and get your first placement
                live this week.
              </p>
            </div>

            <button
              type="button"
              onClick={onGetStarted}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-[#1D4ED8] px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white cursor-pointer"
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer id="contact" className="bg-white py-16 text-slate-600">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
            {/* About Us */}
            <div className="lg:col-span-4">
              <a
                href="#top"
                className="font-display text-lg font-bold tracking-tight text-slate-950"
              >
                {BRAND.name}
              </a>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
                {BRAND.name} operates an independently audited network of aged,
                isolated-hosting domains for SEO teams and licensed operators who require
                verified organic traffic, predictable per-link pricing, and full placement
                reporting.
              </p>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="font-display text-sm font-bold text-slate-950">
                Quick Links
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a href="#top" className="transition-colors hover:text-slate-950">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-slate-950">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="transition-colors hover:text-slate-950">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="transition-colors hover:text-slate-950">
                    Pricing
                  </a>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={onGetStarted}
                    className="transition-colors hover:text-slate-950 cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>

            {/* Recent Posts */}
            <div id="blog" className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-slate-950">
                Recent Posts
              </h3>
              <ul className="mt-4 space-y-3.5 text-sm">
                {BLOG_ARTICLES.map((article) => (
                  <li key={article.id}>
                    <button
                      type="button"
                      onClick={() => onOpenArticle(article)}
                      className="text-left leading-snug text-slate-700 transition-colors hover:text-[#1D4ED8] cursor-pointer"
                    >
                      <span className="block font-medium">{article.title}</span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {article.date} · {article.readTime}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-3">
              <h3 className="font-display text-sm font-bold text-slate-950">
                Contact Info
              </h3>
              <ul className="mt-4 space-y-3 text-sm">
                <li className="flex items-start gap-2.5">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>Dhaka, Bangladesh</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Phone
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <a
                    href="tel:+8801774441125"
                    className="hover:text-slate-950"
                  >
                    +8801774441125
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail
                    className="h-4 w-4 shrink-0 text-slate-400"
                    aria-hidden="true"
                  />
                  <a
                    href="mailto:talharjubayer@gmail.com"
                    className="hover:text-slate-950"
                  >
                    talharjubayer@gmail.com
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} {BRAND.name}. All rights reserved.
            </p>
            <p>{BRAND.hours}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
