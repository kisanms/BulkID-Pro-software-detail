import React, { useState } from 'react';
import {
  MousePointerClick,
  Type,
  ScanFace,
  QrCode,
  PenTool,
  Printer,
  Languages,
  Save,
  Check,
  Sparkles,
} from 'lucide-react';
import { SHEET_PRESETS, UI_LANGUAGES } from '../data/landingData';

export default function BentoShowcase() {
  const [selectedPreset, setSelectedPreset] = useState(SHEET_PRESETS[0]);
  const [duplexMode, setDuplexMode] = useState(true);
  const [photoShape, setPhotoShape] = useState('rounded'); // square | rounded | circle
  const [cropMode, setCropMode] = useState('Auto Face');
  const [sigOpacity, setSigOpacity] = useState(90);
  const [uiLang, setUiLang] = useState('en');

  const langData = UI_LANGUAGES[uiLang];

  return (
    <section id="features" className="py-20 sm:py-24 bg-slate-100/60 dark:bg-slate-950/50 border-y border-slate-200/70 dark:border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 reveal-section">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800/70 text-[#10B981] text-xs font-semibold uppercase tracking-wider mb-4">
            Built for Indian Print Presses
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Every Production Tool You Need —{' '}
            <span className="text-[#4338CA] dark:text-indigo-400">Zero Cloud Cost</span>
          </h2>
          <p className="mt-3 text-slate-600 dark:text-slate-300 text-base sm:text-lg">
            Engineered around real print-shop bottlenecks: Hindi fonts, rotated phone photos, missing student images, duplex mirroring, and 12×18 sheet imposition.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-5">
          {/* 1. Interactive Card Studio (3 cols) */}
          <div className="md:col-span-3 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-blue-500/30 transition-all reveal-section">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-400 flex items-center justify-center">
                <MousePointerClick className="w-5 h-5" />
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300">
                <Save className="w-3 h-3 text-[#2563EB]" />
                .bulkid Project Save/Load
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Interactive Card Studio
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Design Front &amp; Back sides with drag, resize, and magnetic center-snap guides. Flip through students with live Prev/Next preview and save reusable <code className="font-mono text-xs px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800">.bulkid</code> project files.
            </p>
            <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-1 rounded-md bg-[#2563EB] text-white font-semibold">Front</span>
                <span className="px-2 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-semibold">Back</span>
              </div>
              <span className="font-mono text-[#10B981] font-semibold">Center-Snap: ON</span>
            </div>
          </div>

          {/* 2. Hindi & Windows Fonts + Auto-Fit Text (3 cols) */}
          <div className="md:col-span-3 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:shadow-xl hover:border-indigo-500/30 transition-all reveal-section">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-[#4338CA] dark:text-indigo-400 flex items-center justify-center">
                <Type className="w-5 h-5" />
              </div>
              <span className="px-2.5 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-950/60 text-[11px] font-semibold text-[#4338CA] dark:text-indigo-300">
                Auto-Fit Text Engine
              </span>
            </div>
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              Hindi &amp; Windows Fonts + Auto-Fit
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Full support for <strong>Mangal, Nirmala UI, and Kruti Dev</strong> along with every Windows-installed font. Long student or employee names auto-shrink cleanly to fit inside the card box.
            </p>
            <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-slate-800 dark:text-slate-200">
                श्री चंद्रशेखर वेंकटरमन उपाध्याय
              </span>
              <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                Auto-scaled 14pt → 10.5pt
              </span>
            </div>
          </div>

          {/* 3. Smart Auto Face-Crop (2 cols) */}
          <div className="md:col-span-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all reveal-section">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 dark:bg-emerald-950/70 text-[#10B981] flex items-center justify-center mb-4">
              <ScanFace className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Smart Auto Face-Crop
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              EXIF auto-rotate fixes sideways phone photos. Choose <strong>Auto Face</strong>, <strong>Top/Head</strong>, or <strong>Center</strong> crop — zero stretching.
            </p>
            <div className="mt-4 space-y-2.5">
              <div className="flex gap-1.5">
                {['Auto Face', 'Top/Head', 'Center'].map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setCropMode(mode)}
                    className={`flex-1 py-1.5 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                      cropMode === mode
                        ? 'bg-[#10B981] text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Frame:</span>
                <div className="flex gap-1.5">
                  {[
                    { id: 'square', label: 'Square', cls: 'rounded-none' },
                    { id: 'rounded', label: 'Rounded', cls: 'rounded-md' },
                    { id: 'circle', label: 'Circle', cls: 'rounded-full' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setPhotoShape(f.id)}
                      className={`px-2 py-1 text-[10px] font-medium border cursor-pointer ${f.cls} ${
                        photoShape === f.id
                          ? 'border-[#2563EB] bg-blue-50 dark:bg-blue-950/60 text-[#2563EB] dark:text-blue-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-500'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* 4. Dynamic QR & Code128 Barcodes (2 cols) */}
          <div className="md:col-span-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all reveal-section">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-400 flex items-center justify-center mb-4">
              <QrCode className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Dynamic QR &amp; Code128
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Generate crisp vector QR codes and Code128 library/attendance barcodes locally per card from any Excel column.
            </p>
            <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="w-8 h-8 text-slate-800 dark:text-slate-200" />
                <div className="text-[11px] font-mono">
                  <div className="text-slate-800 dark:text-slate-200 font-semibold">Col: ROLL_NO</div>
                  <div className="text-slate-400">qrcode + bwip-js</div>
                </div>
              </div>
              <div className="flex gap-[1.5px] h-6 items-center">
                {[2, 1, 2, 1, 3, 1, 2, 1, 2, 1, 3, 1].map((w, i) => (
                  <span key={i} className="bg-slate-800 dark:bg-slate-200 h-full" style={{ width: `${w}px` }} />
                ))}
              </div>
            </div>
          </div>

          {/* 5. Principal / Head Signature Tool (2 cols) */}
          <div className="md:col-span-2 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 shadow-sm hover:shadow-xl transition-all reveal-section">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/70 text-[#4338CA] dark:text-indigo-400 flex items-center justify-center mb-4">
              <PenTool className="w-5 h-5" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
              Principal Signature Tool
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Upload any scanned signature on white paper — automatic white-background removal, opacity control, and custom label.
            </p>
            <div className="mt-4 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-[11px]">
                <span className="inline-flex items-center gap-1 text-[#10B981] font-semibold">
                  <Sparkles className="w-3 h-3" /> White BG Removed
                </span>
                <span className="font-mono text-slate-500">Opacity: {sigOpacity}%</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={sigOpacity}
                onChange={(e) => setSigOpacity(Number(e.target.value))}
                aria-label="Signature opacity"
                className="w-full accent-[#4338CA] h-1.5 cursor-pointer"
              />
            </div>
          </div>

          {/* 6. Press-Ready 300 DPI PDF Imposition (4 cols) */}
          <div className="md:col-span-4 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/90 dark:border-slate-800 p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all reveal-section">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#4338CA] text-white flex items-center justify-center shadow-md shadow-blue-600/20">
                  <Printer className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Press-Ready 300 DPI PDF Imposition
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Vector crop marks, 2-side duplex mirroring &amp; live batch progress (500–1,000+ cards)
                  </p>
                </div>
              </div>

              <button
                onClick={() => setDuplexMode(!duplexMode)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                  duplexMode
                    ? 'bg-emerald-50 dark:bg-emerald-950/60 border-[#10B981] text-emerald-700 dark:text-emerald-300'
                    : 'bg-slate-100 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                2-Side Duplex Mirror: {duplexMode ? 'ON' : 'OFF'}
              </button>
            </div>

            {/* Preset Tabs */}
            <div className="flex flex-wrap gap-2 mb-5">
              {SHEET_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setSelectedPreset(preset)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                    selectedPreset.id === preset.id
                      ? 'bg-[#2563EB] text-white shadow-md shadow-blue-600/20'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Live Mini Sheet Layout Diagram */}
            <div className="grid sm:grid-cols-12 gap-4 items-center p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
              <div className="sm:col-span-7">
                <div
                  className="grid gap-1.5 p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 relative"
                  style={{
                    gridTemplateColumns: `repeat(${selectedPreset.cols}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: Math.min(selectedPreset.cardsPerSheet, 15) }).map((_, idx) => (
                    <div
                      key={idx}
                      className="h-6 rounded-[3px] border border-dashed border-[#2563EB]/60 bg-blue-50/70 dark:bg-blue-950/40 flex items-center justify-center text-[9px] font-mono text-[#2563EB] dark:text-blue-300"
                    >
                      {idx + 1}
                    </div>
                  ))}
                </div>
              </div>

              <div className="sm:col-span-5 space-y-2 text-xs">
                <div className="font-display font-bold text-slate-900 dark:text-white">
                  {selectedPreset.label} — {selectedPreset.desc}
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  Grid: <strong className="font-mono">{selectedPreset.cols}×{selectedPreset.rows}</strong> ({selectedPreset.cardsPerSheet} cards/sheet)
                </div>
                <div className="text-slate-600 dark:text-slate-300">
                  Crop Marks: <strong className="text-[#10B981]">Vector 0.25pt</strong>
                </div>
                <div className="pt-1">
                  <div className="flex justify-between text-[10px] font-mono text-slate-500 mb-1">
                    <span>Batch: 1,000 cards</span>
                    <span>98%</span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full w-[98%] bg-gradient-to-r from-[#2563EB] to-[#10B981] rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 7. Built for Every Operator (2 cols) */}
          <div className="md:col-span-2 rounded-3xl bg-gradient-to-br from-[#2563EB] to-[#4338CA] text-white p-6 sm:p-7 shadow-xl shadow-blue-600/20 flex flex-col justify-between reveal-section">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center mb-4">
                <Languages className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-display text-xl font-bold">
                Built for Every Operator
              </h3>
              <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                Instant <strong>English / Hinglish / हिन्दी</strong> UI switcher, Light &amp; Dark modes, and zero cloud or server cost.
              </p>

              {/* Interactive Language Preview */}
              <div className="mt-5 flex gap-1.5 p-1 rounded-xl bg-black/20">
                {Object.entries(UI_LANGUAGES).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => setUiLang(key)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                      uiLang === key
                        ? 'bg-white text-[#2563EB] shadow'
                        : 'text-blue-100 hover:text-white'
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 p-3.5 rounded-2xl bg-white/10 border border-white/15 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="text-blue-100">{langData.matchedText}</span>
                <Check className="w-4 h-4 text-[#10B981]" />
              </div>
              <div className="py-1.5 px-3 rounded-lg bg-[#10B981] text-white font-semibold text-center">
                {langData.generateBtn}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
