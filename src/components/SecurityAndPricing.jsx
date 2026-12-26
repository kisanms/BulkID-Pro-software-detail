import React from 'react';
import {
  ShieldCheck,
  Cpu,
  WifiOff,
  RefreshCw,
  Store,
  KeyRound,
  Check,
  Sparkles,
  Info,
} from 'lucide-react';
import { PRICING_PLANS } from '../data/landingData';

export default function SecurityAndPricing({ onSelectPlan, onDemoClick }) {
  const securityItems = [
    {
      icon: Cpu,
      title: 'Hardware-Locked Activation',
      desc: 'Tied securely to your Windows PC hardware ID to protect your commercial license.',
    },
    {
      icon: WifiOff,
      title: '7-Day Offline Grace Period',
      desc: 'Work at school camps or remote print shops without internet — syncs only once a week.',
    },
    {
      icon: RefreshCw,
      title: 'Fast Approval Sync',
      desc: 'Instant license verification and plan status refresh in under 2 seconds.',
    },
    {
      icon: Store,
      title: 'Shop Details & Plan Expiry View',
      desc: 'View your registered press/studio name, license tier, and exact expiry date inside the app.',
    },
    {
      icon: KeyRound,
      title: '2-Step Safe Account Deactivation',
      desc: 'Upgrading or formatting your PC? Deactivate safely in 2 steps and move to a new computer.',
    },
  ];

  return (
    <>
      {/* Security & Licensing Highlight */}
      <section id="security" className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-[#0f172a] to-[#1e1b4b] text-white p-8 sm:p-12 shadow-2xl border border-slate-800 relative overflow-hidden reveal-section">
            <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#2563EB]/25 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#10B981]/15 blur-3xl" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                  <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                  <span>Commercial Licensing &amp; Trust</span>
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                  Built for Real Print Shops.{' '}
                  <span className="text-blue-400">Protected Offline.</span>
                </h2>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  No intrusive cloud logins or per-card fees. Your customer photos and Excel sheets never leave your shop computer.
                </p>

                {/* Mini License Card Preview */}
                <div className="mt-4 p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Registered Shop</span>
                    <span className="font-semibold text-white">Shree Ganesh Digital Press</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">License Status</span>
                    <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
                      <span className="w-2 h-2 rounded-full bg-[#10B981]" /> Active (Offline Grace: 7 Days)
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">PC Transfer</span>
                    <span className="font-mono text-blue-300">2-Step Deactivation Ready</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                {securityItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="p-4 rounded-2xl bg-white/5 border border-white/10 hover:border-blue-400/40 transition-colors"
                    >
                      <Icon className="w-5 h-5 text-[#10B981] mb-2.5" />
                      <h3 className="font-display font-bold text-sm text-white">{item.title}</h3>
                      <p className="mt-1 text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 sm:py-24 bg-slate-100/60 dark:bg-slate-950/50 border-y border-slate-200/70 dark:border-slate-800/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14 reveal-section">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800/70 text-[#2563EB] dark:text-blue-300 text-xs font-semibold uppercase tracking-wider mb-4">
              Simple Transparent Pricing
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Pay Once. Print{' '}
              <span className="text-[#10B981]">Unlimited ID Cards.</span>
            </h2>
            <p className="mt-3 text-slate-600 dark:text-slate-300 text-base">
              No per-card charges. Recover your entire software cost in your very first school ID order.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6 items-stretch reveal-section">
            {PRICING_PLANS.map((plan) => (
              <div
                key={plan.name}
                className={`rounded-3xl p-7 flex flex-col justify-between transition-all relative ${
                  plan.popular
                    ? 'bg-white dark:bg-slate-900 border-2 border-[#2563EB] shadow-2xl shadow-blue-600/15 lg:-translate-y-2'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm hover:shadow-xl'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#2563EB] to-[#4338CA] text-white text-xs font-bold shadow-md">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Most Popular</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      {plan.name}
                    </h3>
                    <span className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400">
                      {plan.duration}
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-2">
                    <span className="font-display text-4xl font-extrabold text-slate-900 dark:text-white">
                      {plan.price}
                    </span>
                    <span className="text-xs font-medium text-[#10B981]">
                      {plan.perMonth}
                    </span>
                  </div>

                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                    {plan.description}
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                        <Check className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => onSelectPlan(plan)}
                  className={`mt-8 w-full py-3.5 px-5 rounded-2xl font-semibold text-sm transition-all cursor-pointer ${
                    plan.popular
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#4338CA] hover:from-blue-700 hover:to-indigo-700 text-white shadow-lg shadow-blue-600/25'
                      : 'bg-slate-900 dark:bg-slate-800 hover:bg-[#2563EB] dark:hover:bg-[#2563EB] text-white'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            ))}
          </div>

          {/* Free Sales Demo Note */}
          <div className="mt-10 max-w-2xl mx-auto rounded-2xl bg-emerald-50/90 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 reveal-section">
            <div className="flex items-center gap-3 text-sm text-emerald-900 dark:text-emerald-200">
              <Info className="w-5 h-5 text-[#10B981] shrink-0" />
              <span>
                <strong>Free Sales Demo:</strong> Max 10 Cards with Watermark — test every studio &amp; PDF feature before you buy.
              </span>
            </div>
            <button
              onClick={onDemoClick}
              className="shrink-0 px-4 py-2 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Try Free Demo
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
