import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CASE_STUDIES } from '../data/siteData';

const CATEGORIES = ['All', 'Cloud & FinTech', 'AI & Data', 'Cybersecurity', 'Enterprise SaaS'];

export default function WorkShowcase({ onOpenCaseStudy }) {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => c.category === activeCategory);

  return (
    <section id="work" className="relative border-t border-slate-200/80 bg-[#FAF8F5] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              Selected Case Studies
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Proven Impact in Production
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Explore how our engineering pods transform latency, security posture, and AI throughput for global enterprises.
            </p>
          </motion.div>

          {/* Animated Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`relative rounded-xl px-4 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    isActive ? 'text-white' : 'text-slate-600 hover:text-orange-600'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="caseFilterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 shadow-sm shadow-orange-500/25"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Case Studies Grid */}
        <motion.div layout className="mt-12 grid gap-8 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((study) => (
              <motion.article
                layout
                key={study.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => onOpenCaseStudy(study)}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-orange-300 hover:shadow-2xl hover:shadow-orange-500/10"
              >
                {/* Image Wrapper */}
                <div className="relative aspect-[16/10] overflow-hidden bg-orange-50">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 via-transparent to-transparent" />
                  <div className="absolute left-4 top-4 flex items-center gap-2">
                    <span className="rounded-lg border border-orange-200 bg-white/95 px-3 py-1 font-mono text-[11px] font-semibold text-orange-600 backdrop-blur-md shadow-sm">
                      {study.category}
                    </span>
                    <span className="rounded-lg border border-slate-200 bg-white/90 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 backdrop-blur-md">
                      {study.year}
                    </span>
                  </div>
                </div>

                {/* Body */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                        {study.client}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                        {study.title}
                      </h3>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition group-hover:border-orange-500 group-hover:bg-orange-500 group-hover:text-white">
                      <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {study.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-6 grid grid-cols-3 gap-3 border-t border-slate-100 pt-5">
                    {study.metrics.map((m) => (
                      <div key={m.label}>
                        <p className="font-display text-lg font-bold text-slate-900 sm:text-xl">
                          {m.value}
                        </p>
                        <p className="text-[11px] font-medium text-slate-500">{m.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
