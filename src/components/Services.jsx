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
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B101B]/90 p-6 transition-all duration-300 ${service.borderGlow}`}
    >
      {/* Cursor-following spotlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(360px circle at ${mousePos.x}px ${mousePos.y}px, rgba(99, 102, 241, 0.14), transparent 70%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        <div>
          <div className="flex items-center justify-between">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${service.accent} border border-white/10 text-white`}
            >
              <Icon className="h-6 w-6" />
            </div>
            <button
              type="button"
              onClick={() => onSelectService(service.title)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-400 transition group-hover:border-white/20 group-hover:text-white cursor-pointer"
              aria-label={`Inquire about ${service.title}`}
            >
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>

          <h3 className="mt-5 font-display text-xl font-semibold text-white">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
            {service.shortDesc}
          </p>

          <ul className="mt-5 space-y-2 border-t border-white/5 pt-4">
            {service.deliverables.map((item) => (
              <li key={item} className="flex items-start gap-2 text-xs text-slate-300">
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 flex flex-wrap gap-1.5 pt-2">
          {service.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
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
    <section id="services" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-2xl"
        >
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400">
            Core Capabilities
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
            End-to-End Engineering for High-Stakes Systems
          </h2>
          <p className="mt-4 text-base text-slate-400">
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
