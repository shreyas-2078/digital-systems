import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, ArrowRight, Quote, ChevronDown } from 'lucide-react';
import { ENGAGEMENT_MODELS, TESTIMONIALS, FAQS } from '../data/siteData';

export default function EngagementAndTestimonials({ onSelectPlan }) {
  const [billingMode, setBillingMode] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      {/* Engagement Models */}
      <section id="engagement" className="relative bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-2xl"
            >
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                Engagement Models
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                Transparent Structures. Zero Surprise Invoices.
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Choose a dedicated senior pod or a fixed-scope turnkey engagement aligned to your release roadmap.
              </p>
            </motion.div>

            {/* Billing Mode Switch */}
            <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100/80 p-1">
              {[
                { key: 'monthly', label: 'Retainer / Pod' },
                { key: 'project', label: 'Fixed-Scope' },
              ].map((opt) => {
                const active = billingMode === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setBillingMode(opt.key)}
                    className={`relative rounded-lg px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                      active ? 'text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="billingToggle"
                        transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-lg bg-gradient-to-r from-orange-500 to-orange-600 shadow-sm"
                      />
                    )}
                    <span className="relative z-10">{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {ENGAGEMENT_MODELS.map((plan, idx) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`relative flex flex-col justify-between rounded-2xl border p-7 ${
                  plan.highlighted
                    ? 'border-orange-500 bg-gradient-to-b from-orange-50/80 via-white to-white shadow-2xl shadow-orange-500/15 ring-1 ring-orange-500/30'
                    : 'border-slate-200 bg-white shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-slate-900">
                      {plan.name}
                    </h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        plan.highlighted
                          ? 'bg-orange-500 text-white'
                          : 'bg-orange-50 text-orange-700 border border-orange-200'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-slate-600">{plan.summary}</p>

                  <div className="mt-6 flex items-baseline gap-2 border-y border-slate-100 py-5">
                    <span className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                      {billingMode === 'monthly' ? plan.monthlyPrice : plan.projectPrice}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {billingMode === 'monthly' ? plan.unitMonthly : plan.unitProject}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange-500" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => onSelectPlan(plan.name)}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition cursor-pointer ${
                    plan.highlighted
                      ? 'bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-md shadow-orange-500/25 hover:brightness-105'
                      : 'border border-slate-200 bg-slate-50 text-slate-900 hover:border-orange-300 hover:bg-orange-50'
                  }`}
                >
                  Configure This Engagement
                  <ArrowRight className="h-4 w-4" />
                </motion.button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials & FAQ */}
      <section className="relative border-t border-slate-200/80 bg-[#FAF8F5] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              Engineering Leaders Speak
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Trusted by CTOs & VP Engineering Teams
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, idx) => (
              <motion.div
                key={t.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Quote className="h-6 w-6 text-orange-400" />
                    <span className="rounded-md border border-orange-200 bg-orange-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-orange-700">
                      {t.metric}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">
                    “{t.quote}”
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4">
                  <p className="font-display text-sm font-bold text-slate-900">{t.author}</p>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="mt-20 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
                FAQ
              </span>
              <h3 className="mt-3 font-display text-2xl font-bold text-slate-900 sm:text-3xl">
                Common Questions Before Kickoff
              </h3>
              <p className="mt-3 text-sm text-slate-600">
                Everything technical leaders ask about IP, onboarding speed, and security compliance.
              </p>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-xl border transition-colors ${
                      isOpen
                        ? 'border-orange-300 bg-white shadow-sm'
                        : 'border-slate-200 bg-white'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                    >
                      <span className="font-display text-sm font-bold text-slate-900 sm:text-base">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-slate-400 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-orange-500' : ''
                        }`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                        >
                          <div className="border-t border-slate-100 px-5 py-4 text-sm leading-relaxed text-slate-600">
                            {item.a}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
