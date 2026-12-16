import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle2, Mail, MapPin, Clock, Sparkles } from 'lucide-react';
import { BRAND, SERVICES } from '../data/siteData';

const BUDGETS = ['$25k – $50k', '$50k – $120k', '$120k – $250k', '$250k+'];

export default function ContactSection({ preselectedTopic }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    service: preselectedTopic || SERVICES[0].title,
    budget: BUDGETS[1],
    brief: '',
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedTopic) {
      setForm((prev) => ({ ...prev, service: preselectedTopic }));
    }
  }, [preselectedTopic]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-white py-20 sm:py-28">
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-orange-50/70 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left Info Panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-orange-600">
              Start a Conversation
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold text-slate-900 sm:text-4xl">
              Let’s Architect Your Next Platform
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Share your technical goals, timeline, or bottlenecks. A principal architect will review your brief and respond with concrete recommendations within 24 hours.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#FAF8F5] p-4">
                <Mail className="mt-0.5 h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Direct Engineering Desk
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{BRAND.email}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#FAF8F5] p-4">
                <MapPin className="mt-0.5 h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Global Engineering Hubs
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">{BRAND.hq}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#FAF8F5] p-4">
                <Clock className="mt-0.5 h-5 w-5 text-orange-500" />
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-slate-500">
                    Response SLA
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    Under 1 Business Day • NDA Ready
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-7"
          >
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-600 border border-orange-200">
                    <CheckCircle2 className="h-9 w-9" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                    Engineering Brief Received
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-sm text-slate-600">
                    Thank you, <span className="font-bold text-slate-900">{form.name}</span>. Our solutions architecture lead has logged your inquiry for{' '}
                    <span className="font-semibold text-orange-600">{form.service}</span> and will email{' '}
                    <span className="font-mono text-xs text-slate-800">{form.email}</span> shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm((prev) => ({ ...prev, brief: '' }));
                    }}
                    className="mt-7 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-semibold text-slate-800 hover:bg-orange-50 hover:border-orange-300 cursor-pointer"
                  >
                    Submit Another Brief
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold text-orange-600">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>PROJECT SCOPING BRIEF</span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Aarav Kulkarni"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="aarav@company.com"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Company / Organization
                      </label>
                      <input
                        type="text"
                        value={form.company}
                        onChange={(e) => setForm({ ...form, company: e.target.value })}
                        placeholder="Velocity Fintech Pvt Ltd"
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Primary Capability
                      </label>
                      <select
                        value={form.service}
                        onChange={(e) => setForm({ ...form, service: e.target.value })}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2.5 text-sm text-slate-900 focus:border-orange-500 focus:bg-white focus:outline-none"
                      >
                        {SERVICES.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                        <option value="Dedicated Engineering Pod">Dedicated Engineering Pod</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-slate-700">
                      Estimated Engagement Budget
                    </label>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {BUDGETS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setForm({ ...form, budget: b })}
                          className={`rounded-xl border px-3 py-2 text-xs font-semibold transition cursor-pointer ${
                            form.budget === b
                              ? 'border-orange-500 bg-orange-50 text-orange-700'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-orange-300'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                      Project Goals & Technical Context
                    </label>
                    <textarea
                      rows={4}
                      value={form.brief}
                      onChange={(e) => setForm({ ...form, brief: e.target.value })}
                      placeholder="Tell us about your target launch window, existing stack, or scaling challenges..."
                      className="w-full rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder-slate-400 focus:border-orange-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-orange-500/25 transition hover:brightness-105 cursor-pointer"
                  >
                    Send Engineering Brief
                    <Send className="h-4 w-4" />
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
