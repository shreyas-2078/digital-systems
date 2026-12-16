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
    let start = 0;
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
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
      {/* Architectural Grid + Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_80%)]" />
      <motion.div
        animate={{ opacity: [0.35, 0.55, 0.35], scale: [1, 1.08, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]"
      />
      <motion.div
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.1, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
        className="pointer-events-none absolute top-32 right-0 h-[420px] w-[420px] rounded-full bg-cyan-500/15 blur-[120px]"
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
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300 backdrop-blur-md">
              <Sparkles className="h-3.5 w-3.5 text-cyan-300" />
              <span>SOC 2 Type II • Cloud, AI & Enterprise Engineering</span>
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              We Engineer{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-indigo-300 to-violet-400 bg-clip-text text-transparent">
                Mission-Critical
              </span>{' '}
              Software & AI Systems.
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              Axiom partners with ambitious enterprises and high-growth technology leaders to design, build, and scale resilient cloud platforms, applied AI copilots, and high-craft digital products.
            </motion.p>

            {/* Primary CTAs */}
            <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onOpenBooking()}
                className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-indigo-500 via-indigo-500 to-cyan-500 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-indigo-500/25 transition hover:brightness-110 cursor-pointer"
              >
                Start Your Project
                <ArrowRight className="h-4 w-4" />
              </motion.button>

              <a
                href="#work"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-slate-100 backdrop-blur-md transition hover:border-white/25 hover:bg-white/10"
              >
                Explore Case Studies
              </a>
            </motion.div>

            {/* Trust Bullet Points */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                100% IP Ownership
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Senior Principal Pods
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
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
            <div className="relative rounded-2xl border border-white/15 bg-[#0D1322]/80 p-2 shadow-2xl shadow-indigo-950/50 backdrop-blur-xl">
              {/* Top window chrome bar */}
              <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  axiom-core://production-mesh-v4
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  LIVE
                </span>
              </div>

              {/* Hero Image Container */}
              <div className="relative mt-2 overflow-hidden rounded-xl aspect-[16/10] bg-[#07090F]">
                <img
                  src="/images/hero-architecture.jpg"
                  alt="Axiom Distributed Cloud and AI Architecture"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07090F]/85 via-transparent to-transparent" />

                {/* Bottom Overlay Bar inside visual */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#07090F]/80 px-4 py-2.5 backdrop-blur-md">
                  <div className="flex items-center gap-2.5">
                    <Cpu className="h-4 w-4 text-cyan-400" />
                    <div>
                      <p className="text-xs font-semibold text-white">Multi-Region Kubernetes Mesh</p>
                      <p className="font-mono text-[10px] text-slate-400">us-east • ap-south • eu-central</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 font-mono text-xs">
                    <span className="text-emerald-400">P99: 18ms</span>
                    <span className="text-slate-500">|</span>
                    <span className="text-cyan-300">Zero Trust</span>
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
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                <Activity className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  System Uptime
                </p>
                <p className="font-display text-lg font-bold text-white">99.994%</p>
              </div>
            </motion.div>

            {/* Floating Telemetry Card 2 */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 6.2, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="glass-card absolute -right-2 -top-5 hidden rounded-xl p-3.5 sm:flex items-center gap-3 md:-right-6"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/20 text-indigo-300">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                  Security Posture
                </p>
                <p className="font-display text-sm font-bold text-white">SOC 2 + ISO 27001</p>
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
          className="mt-20 grid grid-cols-2 gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-white/10"
        >
          {HERO_METRICS.map((metric) => (
            <div key={metric.label} className="px-2 text-center md:px-6">
              <div className="font-display text-3xl font-bold text-white sm:text-4xl">
                <AnimatedCounter
                  value={metric.value}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                />
              </div>
              <p className="mt-1.5 text-xs font-medium text-slate-400 sm:text-sm">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>

        {/* Client Logo Marquee */}
        <div className="mt-14 overflow-hidden border-y border-white/5 py-5 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
          <div className="animate-marquee flex items-center gap-12">
            {[...CLIENT_LOGOS, ...CLIENT_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-display text-sm font-semibold tracking-[0.22em] text-slate-500 transition-colors hover:text-slate-300 whitespace-nowrap"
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
