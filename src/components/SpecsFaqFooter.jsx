import React, { useState } from 'react';
import {
  ChevronDown,
  Download,
  MessageCircle,
  Cpu,
  IdCard,
  X,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react';
import { TECH_SPECS, FAQS } from '../data/landingData';

export function SpecsAndFaq() {
  const [openIdx, setOpenIdx] = useState(0);

  return (
    <section id="faq" className="py-20 sm:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Technical Specs (5 cols) */}
          <div className="lg:col-span-5 space-y-5 reveal-section">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold">
              <Cpu className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Technical Specifications</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Native Windows x64 Architecture
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Powered by battle-tested local libraries so 1,000-card PDF batches render reliably without internet or server timeouts.
            </p>

            <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-sm">
              {TECH_SPECS.map((spec) => (
                <div key={spec.label} className="px-4 py-3 flex items-center justify-between gap-4 text-xs sm:text-sm">
                  <span className="font-medium text-slate-500 dark:text-slate-400">{spec.label}</span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 text-right">
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* FAQ Accordion (7 cols) */}
          <div className="lg:col-span-7 space-y-5 reveal-section">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300 text-xs font-semibold">
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-display text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Answers for Print Press Owners
            </h2>

            <div className="space-y-3">
              {FAQS.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={item.q}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden transition-all"
                  >
                    <button
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                        {item.q}
                      </span>
                      <ChevronDown
                        className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#2563EB]' : ''
                          }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-5 pb-4 text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FooterCta({ onDownloadClick }) {
  return (
    <footer className="bg-slate-900 dark:bg-[#04060d] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Final CTA Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#2563EB] via-[#4338CA] to-[#2563EB] p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Ready to Deliver Your Next 1,000-Card Order in Minutes?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base">
              Download <code className="font-mono bg-black/20 px-1.5 py-0.5 rounded">BulkID_Pro_Setup.exe</code> for Windows 10/11 (x64) and test up to 10 cards free.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3.5 shrink-0">
            <button
              onClick={onDownloadClick}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-white text-[#2563EB] hover:bg-blue-50 font-bold text-sm shadow-xl transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download for Windows (.exe)</span>
            </button>
            <a
              href="https://wa.me/919999999999?text=Hi%2C%20I%20want%20to%20know%20more%20about%20BulkID%20Pro"
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#10B981] hover:bg-emerald-600 text-white font-bold text-sm shadow-xl transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp Support</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <IdCard className="w-4 h-4 text-[#2563EB]" />
            <span className="font-semibold text-slate-200">BulkID Pro</span>
            <span>•</span>
            <span>© {new Date().getFullYear()} BulkID Pro. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-5">
            <span>Windows x64 Desktop App</span>
            <span>•</span>
            <span>Support: +91 99999 99999 (Placeholder)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export function ActionModal({ modalState, onClose }) {
  if (!modalState.open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-7 shadow-2xl relative">
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] flex items-center justify-center mb-4">
          {modalState.type === 'plan' ? (
            <ShieldCheck className="w-6 h-6 text-[#10B981]" />
          ) : (
            <Download className="w-6 h-6" />
          )}
        </div>

        <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
          {modalState.title}
        </h3>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
          {modalState.subtitle}
        </p>

        <div className="mt-5 p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            <span>Installer: <strong className="font-mono">BulkID_Pro_Setup.exe</strong> (Windows x64)</span>
          </div>
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
            <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
            <span>Includes Free Sales Demo (Max 10 Cards with Watermark)</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col sm:flex-row gap-2.5">
          <a
            href="https://drive.google.com/drive/folders/1JQRLZ1dIehbcw0FDTI9zfYqu6tX5sdRB?usp=drive_link"
            target="_blank"
            rel="noreferrer"
            onClick={onClose}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-sm font-semibold transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Start Setup (.exe)</span>
          </a>
          <a
            href="https://wa.me/916354488125?text=Hi%2C%20I%20want%20to%20activate%20BulkID%20Pro"
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#10B981] hover:bg-emerald-600 text-white text-sm font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Sales</span>
          </a>
        </div>
      </div>
    </div>
  );
}
