import React, { useState } from 'react';
import { Terminal, ArrowRight, Check } from 'lucide-react';
import { BRAND, NAV_LINKS } from '../data/siteData';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="border-t border-slate-200 bg-[#FAF8F5] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-sm">
                <Terminal className="h-4 w-4" />
              </div>
              <span className="font-display text-lg font-bold tracking-wider text-slate-900">
                {BRAND.name}
                <span className="text-orange-500">.</span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {BRAND.tagline}. Engineering resilient software platforms, zero-trust cloud architectures, and production AI systems for global enterprises.
            </p>
            <p className="mt-4 font-mono text-xs text-slate-500">
              {BRAND.phone} • {BRAND.email}
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-3">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
              Navigation
            </h4>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-slate-600 transition hover:text-orange-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Engineering Dispatch */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
              Architecture Dispatch
            </h4>
            <p className="mt-3 text-sm text-slate-600">
              Monthly deep-dives on distributed systems, LLM evaluation, and cloud FinOps. Zero spam.
            </p>
            {subscribed ? (
              <div className="mt-4 inline-flex items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-xs font-semibold text-orange-700">
                <Check className="h-4 w-4" />
                Subscribed to Axiom Engineering Notes
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="mt-4 flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="cto@enterprise.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:outline-none"
                />
                <button
                  type="submit"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-orange-500 px-4 py-2.5 text-white shadow-sm transition hover:bg-orange-600 cursor-pointer"
                  aria-label="Subscribe"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-slate-200/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>
            © {BRAND.copyrightYear} {BRAND.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-6 font-mono font-medium text-slate-600">
            <span>SOC 2 Type II</span>
            <span>ISO 27001</span>
            <span>GDPR Compliant</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
