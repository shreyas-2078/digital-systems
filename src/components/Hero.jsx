import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Activity,
  Cpu,
  CheckCircle2,
} from 'lucide-react';
import { CLIENT_LOGOS, HERO_METRICS } from '../data/siteData';

function AnimatedCounter({ value, suffix, decimals = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const start = 0;
    const duration = 1400;
    const startTime = performance.now();

    const frame = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (value - start) * eased;
      setDisplay(current);
      if (progress < 1) {
        requestAnimationFrame(frame);
      } else {
        setDisplay(value);
      }
    };

    const rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ onOpenBooking }) {
  return (
    <section className="relative overflow-hidden bg-white pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Light Architectural Grid + Warm Orange Ambient Aura */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-80 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_82%)]" />
      <motion.div
        animate={{ opacity: [0.45, 0.7, 0.45], scale: [1, 1.07, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-32 right-1/4 h-[500px] w-[500px] rounded-full bg-orange-400/15 blur-[110px]"
      />
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute top-40 -left-24 h-[420px] w-[420px] rounded-full bg-amber-300/20 blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6"
          >
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3.5 py-1.5 text-xs font-semibold text-orange-700"
            >
              <Sparkles className="h-3.5 w-3.5 text-orange-500" />
              <span>SOC 2 Type II • Cloud, AI & Enterprise Engineering</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl"
            >
              We Engineer{' '}
              <span className="bg-gradient-to-r from-orange-500 via-orange-600 to-amber-500 bg-clip-text text-transparent">
                Mission-Critical
              </span>{' '}
              Software & AI Systems.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            >
              Axiom partners with ambitious enterprises and high-growth technology leaders to design, build, and scale resilient cloud platforms, applied AI copilots, and high-craft digital products.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 cursor-pointer"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:border-orange-300 hover:bg-orange-50/50"
              >
                Explore Case Studies
              </a>
            </motion.div>

            {/* Trust Bullet Points */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
                100% IP Ownership
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
                Senior Principal Pods
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-orange-500" />
                14-Day Kickoff SLA
              </span>
            </motion.div>
          </motion.div>

          {/* Right Visual Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative lg:col-span-6"
          >
            <div className="relative rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-2xl shadow-orange-500/10">
              {/* Top window chrome bar */}
              <div className="flex items-center justify-between border-b border-slate-100 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-orange-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  axiom-core://production-mesh-v4
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-orange-600 border border-orange-200">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-orange-500" />
                  LIVE
                </span>
              </div>

              {/* Hero Image Container */}
              <div className="relative mt-2 overflow-hidden rounded-xl aspect-[16/10] bg-orange-50/40">
                <img
                  src="/images/hero-architecture.jpg"
                  alt="Axiom Distributed Cloud and AI Architecture"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent" />

                {/* Bottom Overlay Bar inside visual */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/60 bg-white/90 px-4 py-2.5 backdrop-blur-md shadow-lg">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-500 text-white">
                      <Cpu className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900">Multi-Region Kubernetes Mesh</p>
                      <p className="font-mono text-[10px] text-slate-500">us-east • ap-south • eu-central</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs font-semibold">
                    <span className="text-orange-600">P99: 18ms</span>
                    <span className="text-slate-300">|</span>
                    <span className="text-slate-700">Zero Trust</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Telemetry Card 1 */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
              className="glass-card absolute -left-3 -bottom-6 hidden rounded-xl p-3.5 sm:flex items-center gap-3 md:-left-8"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-50 text-orange-600 border border-orange-200">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  System Uptime
                </p>
                <p className="font-display text-lg font-bold text-slate-900">99.994%</p>
              </div>
            </motion.div>

            {/* Floating Telemetry Card 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-card absolute -right-2 -top-5 hidden rounded-xl p-3.5 sm:flex items-center gap-3 md:-right-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-500 text-white shadow-sm">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                  Security Posture
                </p>
                <p className="font-display text-sm font-bold text-slate-900">SOC 2 + ISO 27001</p>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Animated KPI Counter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-2 gap-4 rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50/70 via-white to-amber-50/40 p-6 shadow-sm md:grid-cols-4 md:divide-x md:divide-orange-200/60"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-2 text-center md:px-6">
              <div className="font-display text-3xl font-bold text-slate-900 sm:text-4xl">
                <span className="text-orange-600">
                  <AnimatedCounter
                    value={metric.value}
                    suffix={metric.suffix}
                    decimals={metric.decimals}
                  />
                </span>
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-600 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Client Logo Marquee */}
        <div className="mt-14 overflow-hidden border-y border-slate-200/80 py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex items-center gap-12">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-display text-sm font-semibold tracking-[0.22em] text-slate-400 transition-colors hover:text-orange-600 whitespace-nowrap"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
