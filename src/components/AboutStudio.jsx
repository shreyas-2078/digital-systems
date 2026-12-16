import React from 'react';
import { motion } from 'framer-motion';
import { Globe2, Award, Code2, ArrowUpRight } from 'lucide-react';
import { BRAND } from '../data/siteData';

const PILLARS = [
  {
    icon: Code2,
    title: 'Principal-Led Pods',
    desc: 'Every client pod is anchored by staff engineers with 8–14 years of production distributed systems experience—never outsourced juniors.',
  },
  {
    icon: Award,
    title: 'Design-Engineered Craft',
    desc: 'We treat frontend interfaces with the same rigor as backend infrastructure: 60fps motion, accessible components, and zero visual debt.',
  },
  {
    icon: Globe2,
    title: 'Global Time-Zone Overlap',
    desc: 'Engineering hubs across Pune, Bengaluru, San Francisco, and London ensure seamless daily syncs across US, EU, and APAC schedules.',
  },
];

export default function AboutStudio({ onOpenBooking }) {
  return (
    <section
      id="about"
      className="relative border-t border-slate-200/80 bg-[#FAF8F5] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Studio Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-xl shadow-orange-500/10">
              <div className="relative overflow-hidden rounded-xl aspect-[16/10]">
                <img
                  src="/images/engineering-studio.jpg"
                  alt="Axiom Engineering Studio"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-xl border border-white/60 bg-white/90 px-4 py-3 backdrop-blur-md shadow-lg">
                  <div>
                    <p className="text-xs font-bold text-slate-900">
                      {BRAND.fullName} Studio
                    </p>
                    <p className="font-mono text-[11px] text-slate-500">
                      {BRAND.hq}
                    </p>
                  </div>
                  <span className="rounded-lg bg-orange-500 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                    110+ Engineers
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Narrative Column */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-6"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              About Axiom
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Built by Systems Architects Who Ship Under Pressure
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              We founded Axiom to close the gap between strategy consultancies that only draw slides and dev shops that accumulate technical debt. Our teams embed like co-founders—owning architecture, security, design, and production reliability end-to-end.
            </p>

            <div className="mt-8 space-y-4">
              {PILLARS.map((pillar) => {
                const Icon = pillar.icon;
                return (
                  <div
                    key={pillar.title}
                    className="flex gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-xs transition hover:border-orange-300"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-600 border border-orange-200">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-slate-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-slate-600">{pillar.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 transition hover:text-orange-700 cursor-pointer"
              >
                Meet our principal engineering leads
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
