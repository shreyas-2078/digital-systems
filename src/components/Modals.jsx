import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, CheckCircle2, ArrowRight, Layers } from 'lucide-react';

export function CaseStudyModal({ study, onClose, onRequestSimilar }) {
  return (
    <AnimatePresence>
      {study && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#0B101B] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#07090F]/80 text-slate-300 backdrop-blur-md hover:text-white cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#07090F]">
              <img
                src={study.image}
                alt={study.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B101B] via-[#0B101B]/30 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="rounded-md border border-cyan-400/30 bg-cyan-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300">
                  {study.client} • {study.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {study.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-4 rounded-xl border border-white/10 bg-white/[0.02] p-4">
                {study.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-bold text-cyan-300 sm:text-2xl">
                      {m.value}
                    </p>
                    <p className="text-xs text-slate-400">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-rose-300">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {study.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-emerald-300">
                    Architectural Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {study.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-indigo-400" />
                  Core Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                <p className="text-xs text-slate-400">
                  Want a similar architecture blueprint for your team?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestSimilar(study.category);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white hover:brightness-110 cursor-pointer"
                >
                  Discuss Similar Build
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

const SLOTS = ['10:00 AM IST', '12:30 PM IST', '04:00 PM IST', '07:30 PM IST'];
const DAYS = ['Tomorrow', 'Thu, Dec 18', 'Fri, Dec 19', 'Mon, Dec 22'];

export function BookingModal({ open, onClose }) {
  const [selectedDay, setSelectedDay] = useState(DAYS[0]);
  const [selectedSlot, setSelectedSlot] = useState(SLOTS[1]);
  const [email, setEmail] = useState('');
  const [booked, setBooked] = useState(false);

  const handleConfirm = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setBooked(true);
  };

  const resetAndClose = () => {
    setBooked(false);
    setEmail('');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border border-white/15 bg-[#0B101B] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white cursor-pointer"
              aria-label="Close booking modal"
            >
              <X className="h-4 w-4" />
            </button>

            {booked ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Discovery Call Scheduled
                </h3>
                <p className="mt-2 text-sm text-slate-300">
                  Calendar invite sent to <span className="font-mono text-cyan-300">{email}</span> for{' '}
                  <span className="font-semibold text-white">
                    {selectedDay} at {selectedSlot}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 rounded-xl bg-indigo-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-400 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div>
                  <span className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                    30-Min Architecture Review
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    Book a Discovery Session
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Meet directly with a Principal Systems Architect—no sales scripts.
                  </p>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                    Select Day
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {DAYS.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => setSelectedDay(day)}
                        className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                          selectedDay === day
                            ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Clock className="h-3.5 w-3.5 text-indigo-400" />
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl border px-3 py-2 text-xs font-mono transition cursor-pointer ${
                          selectedSlot === slot
                            ? 'border-indigo-400/60 bg-indigo-500/20 text-indigo-200'
                            : 'border-white/10 bg-white/[0.02] text-slate-400 hover:border-white/20'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-medium text-slate-300">
                    Your Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-white/10 bg-[#07090F] px-4 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 to-cyan-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:brightness-110 cursor-pointer"
                >
                  Confirm Discovery Call
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
