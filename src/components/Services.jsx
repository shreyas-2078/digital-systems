import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Cpu,
  Layers,
  ShieldCheck,
  Database,
  Workflow,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';

const ICON_MAP = {
  Cloud,
  Cpu,
  Layers,
  ShieldCheck,
  Database,
  Workflow,
};

function ServiceCard({ service, index, onSelectService }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const Icon = ICON_MAP[service.icon] || Layers;

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/10 ${service.borderGlow}`}
    >
      {/* Cursor-following warm orange spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(340px circle at ${mousePos.x}px ${mousePos.y}px, rgba(249, 115, 22, 0.09), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} text-white shadow-md shadow-orange-500/20`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <button
              type="button"
              onClick={() => onSelectService(service.title)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-500 transition group-hover:border-orange-300 group-hover:bg-orange-50 group-hover:text-orange-600 cursor-pointer"
              aria-label={`Inquire about ${service.title}`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
            {service.shortDesc}
          </p>

          <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs font-medium text-slate-700">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-orange-100 bg-orange-50/70 px-2.5 py-1 font-mono text-[11px] font-medium text-orange-800"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Services({ onSelectService }) {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
            Core Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
            End-to-End Engineering for High-Stakes Systems
          </h2>
          <p className="mt-4 text-base text-slate-600">
            From zero-trust cloud foundations to production AI copilots, every engagement is led by principal architects and shipped with observable reliability.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, idx) => (
            <ServiceCard
              key={service.id}
              service={service}
              index={idx}
              onSelectService={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
