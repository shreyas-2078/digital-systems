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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 backdrop-blur-md hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
              aria-label="Close modal"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/9] w-full overflow-hidden bg-orange-50">
              <img
                src={study.image}
                alt={study.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/75 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6">
                <span className="rounded-md bg-orange-500 px-2.5 py-1 font-mono text-[11px] font-semibold text-white">
                  {study.client} • {study.category}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                  {study.title}
                </h3>
              </div>
            </div>

            <div className="space-y-6 p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-4 rounded-xl border border-orange-100 bg-orange-50/50 p-4">
                {study.metrics.map((m) => (
                  <div key={m.label}>
                    <p className="font-display text-xl font-bold text-orange-600 sm:text-2xl">
                      {m.value}
                    </p>
                    <p className="text-xs font-medium text-slate-600">{m.label}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-[#FAF8F5] p-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                    The Challenge
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {study.challenge}
                  </p>
                </div>
                <div className="rounded-xl border border-orange-200 bg-orange-50/40 p-4">
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                    Architectural Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {study.solution}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="mb-2.5 flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <Layers className="h-3.5 w-3.5 text-orange-500" />
                  Core Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {study.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                <p className="text-xs text-slate-500">
                  Want a similar architecture blueprint for your team?
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onRequestSimilar(study.category);
                  }}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-orange-500/20 hover:brightness-105 cursor-pointer"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={resetAndClose}
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 hover:bg-orange-50 hover:text-orange-600 cursor-pointer"
              aria-label="Close booking modal"
            >
              <X className="h-4 w-4" />
            </button>

            {booked ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 border border-orange-200">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-slate-900">
                  Discovery Call Scheduled
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  Calendar invite sent to <span className="font-mono text-orange-600">{email}</span> for{' '}
                  <span className="font-bold text-slate-900">
                    {selectedDay} at {selectedSlot}
                  </span>
                  .
                </p>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="mt-6 rounded-xl bg-orange-500 px-6 py-2.5 text-sm font-semibold text-white hover:bg-orange-600 cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : (
              <form onSubmit={handleConfirm} className="space-y-5">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider text-orange-600">
                    30-Min Architecture Review
                  </span>
                  <h3 className="mt-1 font-display text-2xl font-bold text-slate-900">
                    Book a Discovery Session
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">
                    Meet directly with a Principal Systems Architect—no sales scripts.
                  </p>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Calendar className="h-3.5 w-3.5 text-orange-500" />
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
                            ? 'border-orange-500 bg-orange-50 text-orange-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-orange-300'
                        }`}
                      >
                        {day}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-700">
                    <Clock className="h-3.5 w-3.5 text-orange-500" />
                    Select Time Slot
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {SLOTS.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`rounded-xl border px-3 py-2 font-mono text-xs font-medium transition cursor-pointer ${
                          selectedSlot === slot
                            ? 'border-orange-500 bg-orange-50 text-orange-700'
                            : 'border-slate-200 bg-white text-slate-600 hover:border-orange-300'
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                    Your Work Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 hover:brightness-105 cursor-pointer"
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
