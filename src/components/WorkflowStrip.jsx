import React, { useState, useEffect } from 'react';
import {
  FileImage,
  FileSpreadsheet,
  FolderSearch,
  Printer,
  Play,
  Pause,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  FolderOpen,
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/landingData';

const STEP_ICONS = [FileImage, FileSpreadsheet, FolderSearch, Printer];

export default function WorkflowStrip() {
  const [activeStep, setActiveStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % 4);
    }, 3200);
    return () => clearInterval(timer);
  }, [isPlaying]);

  return (
    <section id="workflow" className="py-20 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-section">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/70 text-[#4338CA] dark:text-indigo-300 text-xs font-semibold uppercase tracking-wider mb-4">
            4-Step Print Workflow
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            From Raw Excel &amp; Photos to{' '}
            <span className="text-[#2563EB] dark:text-blue-400">300 DPI Press Sheets</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            No manual CorelDRAW copy-pasting. Load your template once, connect your folder, and let BulkID Pro impose 1,000+ cards locally.
          </p>
        </div>

        {/* 4-Step Visual Numbered Strip */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10 reveal-section">
          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx];
            const isActive = activeStep === idx;
            return (
              <button
                key={item.step}
                onClick={() => {
                  setActiveStep(idx);
                  setIsPlaying(false);
                }}
                className={`text-left p-5 rounded-2xl border transition-all duration-300 cursor-pointer relative overflow-hidden ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 border-[#2563EB] shadow-xl shadow-blue-600/10 -translate-y-1'
                    : 'bg-white/60 dark:bg-slate-900/50 border-slate-200/80 dark:border-slate-800 hover:border-blue-300 dark:hover:border-slate-700'
                }`}
              >
                {isActive && (
                  <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#4338CA] to-[#10B981]" />
                )}
                <div className="flex items-center justify-between mb-3">
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                      isActive
                        ? 'bg-[#2563EB] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    <Icon className="w-4.5 h-4.5" />
                  </span>
                  <span className="font-mono text-xs font-bold text-slate-400 dark:text-slate-500">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="font-display font-bold text-base text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.subtitle}
                </p>
                <span className="inline-block mt-3 px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-[10px] font-mono font-semibold text-[#4338CA] dark:text-indigo-300">
                  {item.badge}
                </span>
              </button>
            );
          })}
        </div>

        {/* Auto-Playing Animated Pipeline Preview */}
        <div className="rounded-3xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden reveal-section">
          {/* Preview Header */}
          <div className="px-5 py-3.5 bg-slate-50 dark:bg-slate-950/70 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] animate-pulse" />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Interactive Pipeline Preview — Step {WORKFLOW_STEPS[activeStep].step}:{' '}
                {WORKFLOW_STEPS[activeStep].title}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-blue-500 transition-colors cursor-pointer"
              >
                {isPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Pause Tour</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Auto-Play</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Animated Stage Body */}
          <div className="p-6 sm:p-8 grid lg:grid-cols-12 gap-8 items-center">
            {/* Left Explanation */}
            <div className="lg:col-span-5 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-[#2563EB] dark:text-blue-400">
                <span>STAGE {WORKFLOW_STEPS[activeStep].step} / 04</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                {WORKFLOW_STEPS[activeStep].title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {WORKFLOW_STEPS[activeStep].detail}
              </p>
              <div className="flex items-center gap-2 pt-2">
                {[0, 1, 2, 3].map((dot) => (
                  <button
                    key={dot}
                    onClick={() => {
                      setActiveStep(dot);
                      setIsPlaying(false);
                    }}
                    aria-label={`Go to step ${dot + 1}`}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      activeStep === dot
                        ? 'w-8 bg-[#2563EB]'
                        : 'w-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Dynamic Visual Canvas */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-slate-100/80 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-5 min-h-[230px] flex items-center justify-center relative overflow-hidden">
                {activeStep === 0 && (
                  <div className="w-full grid sm:grid-cols-2 gap-4 animate-[fadeIn_0.35s_ease-out]">
                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-blue-200 dark:border-blue-900/60 p-4 shadow-sm">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                        <span>Front_Template.png</span>
                        <span className="text-[#10B981] font-mono">Loaded</span>
                      </div>
                      <div className="h-24 rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/50 dark:to-indigo-950/50 border border-dashed border-blue-300 dark:border-blue-700 flex items-center justify-center text-xs text-[#2563EB] dark:text-blue-300 font-medium">
                        85.6 × 54 mm (CR80)
                      </div>
                    </div>
                    <div className="rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 shadow-sm">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200 mb-2">
                        <span>Back + Principal_Sign.png</span>
                        <span className="text-[#10B981] font-mono">BG Removed</span>
                      </div>
                      <div className="h-24 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-dashed border-slate-300 dark:border-slate-700 flex flex-col items-center justify-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                        <Sparkles className="w-4 h-4 text-[#10B981]" />
                        <span>Transparent Signature Ready</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 1 && (
                  <div className="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden shadow-sm">
                    <div className="px-4 py-2 bg-emerald-50 dark:bg-emerald-950/50 border-b border-emerald-200/70 dark:border-emerald-900 flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                        students_1024_rows.xlsx
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#10B981] text-white font-semibold">
                        1-Click Sample Ready
                      </span>
                    </div>
                    <div className="p-3 text-xs font-mono space-y-1.5 text-slate-700 dark:text-slate-300">
                      <div className="grid grid-cols-4 gap-2 font-bold text-slate-400 pb-1 border-b border-slate-100 dark:border-slate-800">
                        <span>ID_NO</span>
                        <span>NAME</span>
                        <span>HINDI_NAME</span>
                        <span>CLASS</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <span className="text-[#2563EB]">DPS-0142</span>
                        <span>Aarav Sharma</span>
                        <span>आरव शर्मा</span>
                        <span>X - A</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <span className="text-[#2563EB]">DPS-0143</span>
                        <span>Priya Deshmukh</span>
                        <span>प्रिया देशमुख</span>
                        <span>X - A</span>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <span className="text-[#2563EB]">DPS-0144</span>
                        <span>Zaid Khan</span>
                        <span>ज़ैद खान</span>
                        <span>X - B</span>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 2 && (
                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs">
                      <span className="font-mono text-slate-600 dark:text-slate-300">
                        D:\School_2026\Photos\
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        Case-Insensitive Match: 1,021 / 1,024
                      </span>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-xs">
                        <p className="font-semibold text-emerald-800 dark:text-emerald-300">
                          Auto Face-Crop + EXIF Rotate
                        </p>
                        <p className="text-emerald-700/80 dark:text-emerald-400/80 mt-0.5 font-mono">
                          dps-0143.JPG → DPS-0143 ✓
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-900 text-xs flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                        <div>
                          <p className="font-semibold text-amber-800 dark:text-amber-300">
                            Missing Photos Alert (3)
                          </p>
                          <p className="text-amber-700/80 dark:text-amber-400/80 font-mono">
                            DPS-0412, DPS-0889, DPS-0910
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeStep === 3 && (
                  <div className="w-full space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-slate-800 dark:text-slate-200">
                        Exporting 12×18" 300 DPI Sheet PDF (41 Sheets)
                      </span>
                      <span className="font-mono font-bold text-[#10B981]">100% Complete</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-[#2563EB] via-[#4338CA] to-[#10B981] rounded-full" />
                    </div>
                    <div className="grid grid-cols-5 gap-1.5 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-10 rounded border border-dashed border-blue-400/60 bg-blue-50/60 dark:bg-blue-950/30 flex items-center justify-center text-[9px] font-mono text-[#2563EB] dark:text-blue-300"
                        >
                          ID #{i + 1}
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-end gap-1.5 text-xs font-medium text-[#2563EB] dark:text-blue-400">
                      <FolderOpen className="w-4 h-4" />
                      <span>Output folder opened automatically</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
