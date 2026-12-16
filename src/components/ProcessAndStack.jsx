import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Layers } from 'lucide-react';
import { PROCESS_STEPS, TECH_STACK } from '../data/siteData';

export default function ProcessAndStack() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            Delivery Architecture
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            From Blueprint to Production in Predictable Sprints
          </h2>
          <p className="mt-4 text-base text-slate-600">
            No black boxes. Every milestone produces live staging builds, automated security checks, and observable performance benchmarks.
          </p>
        </motion.div>

        {/* Interactive 4-Step Engineering Lifecycle */}
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((item, idx) => {
            const isSelected = activeStep === idx;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                onClick={() => setActiveStep(idx)}
                onMouseEnter={() => setActiveStep(idx)}
                className={`relative cursor-pointer rounded-2xl border p-6 transition-all duration-300 ${
                  isSelected
                    ? 'border-orange-400 bg-gradient-to-b from-orange-50/90 to-white shadow-xl shadow-orange-500/10'
                    : 'border-slate-200 bg-white hover:border-orange-200'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-sm font-bold ${
                      isSelected ? 'text-orange-600' : 'text-slate-400'
                    }`}
                  >
                    PHASE {item.step}
                  </span>
                  <span
                    className={`rounded-md border px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                      isSelected
                        ? 'border-orange-200 bg-orange-100/70 text-orange-700'
                        : 'border-slate-200 bg-slate-50 text-slate-600'
                    }`}
                  >
                    {item.duration}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>

                <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {item.artifacts.map((artifact) => (
                    <div
                      key={artifact}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className={`h-3.5 w-3.5 shrink-0 ${
                          isSelected ? 'text-orange-500' : 'text-slate-400'
                        }`}
                      />
                      <span>{artifact}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Stack Marquee */}
        <div className="mt-20">
          <div className="mb-6 flex items-center justify-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
            <Layers className="h-3.5 w-3.5 text-orange-500" />
            <span>Production Engineering Stack</span>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF8F5] py-5 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <div className="animate-marquee flex items-center gap-4">
              {[...TECH_STACK, ...TECH_STACK].map((tech, idx) => (
                <div
                  key={`${tech}-${idx}`}
                  className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 font-mono text-xs font-semibold text-slate-700 shadow-xs whitespace-nowrap transition-colors hover:border-orange-300 hover:text-orange-600"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-orange-500" />
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
