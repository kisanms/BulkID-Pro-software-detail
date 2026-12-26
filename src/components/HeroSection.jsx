import React, { useState, useRef } from 'react';
import {
  Download,
  Play,
  ShieldCheck,
  WifiOff,
  Zap,
  ChevronLeft,
  ChevronRight,
  QrCode,
  Sparkles,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { SAMPLE_STUDENTS } from '../data/landingData';

export default function HeroSection({ onDownloadClick, onDemoClick }) {
  const [studentIdx, setStudentIdx] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const stageRef = useRef(null);

  const student = SAMPLE_STUDENTS[studentIdx];

  const handleMouseMove = (e) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: -y * 14,
      ry: x * 16,
      px: x * 18,
      py: y * 18,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  };

  return (
    <section className="relative pt-28 pb-16 sm:pt-34 sm:pb-24 overflow-hidden bg-grid-pattern">
      {/* Ambient gradient blobs */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-[520px] h-[520px] rounded-full bg-[#2563EB]/12 dark:bg-[#2563EB]/20 blur-3xl" />
      <div className="pointer-events-none absolute top-20 -right-24 w-[460px] h-[460px] rounded-full bg-[#4338CA]/12 dark:bg-[#4338CA]/20 blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-7 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200/80 dark:border-blue-800/70 text-[#2563EB] dark:text-blue-300 text-xs font-semibold tracking-wide">
              <WifiOff className="w-3.5 h-3.5 text-[#10B981]" />
              <span>100% OFFLINE WINDOWS APP • 300 DPI PRESS ENGINE</span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08]">
              Generate{' '}
              <span className="bg-gradient-to-r from-[#2563EB] via-[#4338CA] to-[#10B981] bg-clip-text text-transparent">
                1,000+ Print-Ready
              </span>{' '}
              ID Cards in Minutes — 100% Offline.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              Built for <strong className="font-semibold text-slate-900 dark:text-white">Indian digital printing presses, photo studios, schools, and offices</strong>. Import Excel, auto-crop faces, add dynamic QR &amp; Principal signatures, and export 300 DPI press-ready PDF sheets with zero cloud cost.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-1">
              <button
                onClick={onDownloadClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#2563EB] to-[#4338CA] hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-base shadow-xl shadow-blue-600/25 hover:shadow-blue-600/40 hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Download className="w-5 h-5" />
                <span>Download for Windows (.exe)</span>
              </button>

              <button
                onClick={onDemoClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-[#10B981] dark:hover:border-[#10B981] text-slate-800 dark:text-slate-100 font-semibold text-base shadow-sm hover:-translate-y-0.5 transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 text-[#10B981] fill-[#10B981]" />
                <span>Try Free Demo (10 Cards)</span>
              </button>
            </div>

            {/* Trust indicators */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                Windows 10/11 (x64)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#2563EB]" />
                12×18, 13×19, A4, A3 &amp; PVC Tray
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#4338CA] dark:text-indigo-400" />
                Hindi Fonts + Auto-Fit
              </span>
            </div>
          </div>

          {/* Right Interactive 3D Parallax ID Card Stack */}
          <div className="lg:col-span-6">
            <div
              ref={stageRef}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              className="relative mx-auto max-w-[520px] perspective-1200 py-4 px-2 sm:px-6 select-none"
            >
              {/* Mock Studio Frame */}
              <div className="rounded-3xl bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border border-slate-200/90 dark:border-slate-800 p-4 sm:p-6 shadow-2xl shadow-slate-900/10 dark:shadow-black/50">
                {/* Studio Top Bar */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                    <span className="ml-2 text-xs font-mono font-medium text-slate-500 dark:text-slate-400">
                      studio_dps_2026.bulkid
                    </span>
                  </div>

                  {/* Prev / Next live student preview switcher */}
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        setStudentIdx((prev) => (prev - 1 + SAMPLE_STUDENTS.length) % SAMPLE_STUDENTS.length)
                      }
                      aria-label="Previous student"
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-mono font-semibold text-slate-600 dark:text-slate-300 px-1.5">
                      {studentIdx + 1} / {SAMPLE_STUDENTS.length}
                    </span>
                    <button
                      onClick={() => setStudentIdx((prev) => (prev + 1) % SAMPLE_STUDENTS.length)}
                      aria-label="Next student"
                      className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-blue-900/40 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 3D Tilting Card Stack */}
                <div
                  className="relative h-[340px] sm:h-[360px] flex items-center justify-center preserve-3d transition-transform duration-200 ease-out"
                  style={{
                    transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  }}
                >
                  {/* Back Card (Duplex Back Side) */}
                  <div
                    className="absolute w-[230px] sm:w-[250px] h-[320px] rounded-2xl bg-gradient-to-br from-slate-800 to-slate-950 border border-slate-700/80 shadow-xl p-4 flex flex-col justify-between text-white opacity-90 transition-transform duration-200"
                    style={{
                      transform: `translate3d(${34 + tilt.px * 0.4}px, ${14 + tilt.py * 0.4}px, -40px) rotate(6deg)`,
                    }}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-[10px] font-mono text-emerald-400">
                        <span>BACK • DUPLEX MIRROR</span>
                        <span>300 DPI</span>
                      </div>
                      <div className="h-6 w-full bg-slate-900 rounded border border-slate-700 flex items-center justify-center">
                        <div className="flex gap-[2px] h-3.5 items-center">
                          {[2, 1, 3, 1, 2, 2, 1, 3, 1, 2, 1, 2, 3, 1, 2, 1, 2].map((w, i) => (
                            <span
                              key={i}
                              className="bg-white/90 h-full inline-block"
                              style={{ width: `${w}px` }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2 text-[10px] text-slate-300 leading-relaxed">
                      <p className="font-semibold text-white">Emergency &amp; Address</p>
                      <p>Father: {student.fatherName}</p>
                      <p>Contact: {student.phone}</p>
                      <p className="text-[9px] text-slate-400 pt-2 border-t border-slate-700/80">
                        If found, please return to Delhi Public Academy, Sector 14.
                      </p>
                    </div>
                  </div>

                  {/* Front Primary ID Card */}
                  <div
                    className="relative w-[245px] sm:w-[268px] h-[335px] rounded-2xl bg-white dark:bg-slate-950 border-2 border-[#2563EB]/30 shadow-2xl overflow-hidden preserve-3d transition-transform duration-200"
                    style={{
                      transform: `translate3d(${-16 + tilt.px * 0.6}px, ${-4 + tilt.py * 0.6}px, 20px)`,
                    }}
                  >
                    {/* Card Header Banner */}
                    <div className="bg-gradient-to-r from-[#2563EB] to-[#4338CA] px-4 py-3 text-white relative">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[11px] font-bold tracking-wide uppercase">
                            Delhi Public Academy
                          </p>
                          <p className="text-[9px] text-blue-100">Session 2026–27 • Student ID</p>
                        </div>
                        <span className="px-1.5 py-0.5 rounded bg-white/20 text-[9px] font-mono">
                          300 DPI
                        </span>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-4 flex flex-col items-center text-center relative">
                      {/* Layered Parallax Photo Frame */}
                      <div
                        className="relative mb-2.5 transition-transform duration-150"
                        style={{
                          transform: `translate3d(${tilt.px * 0.55}px, ${tilt.py * 0.55}px, 35px)`,
                        }}
                      >
                        <div
                          className={`w-20 h-22 rounded-xl bg-gradient-to-br ${student.avatarBg} p-0.5 shadow-lg ring-2 ring-[#2563EB]/30`}
                        >
                          <div className="w-full h-full rounded-[10px] bg-slate-100 dark:bg-slate-800 flex flex-col items-center justify-center relative overflow-hidden">
                            <span className="text-xl font-display font-extrabold text-slate-700 dark:text-slate-200">
                              {student.initials}
                            </span>
                            <span className="text-[8px] font-mono text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/70 px-1.5 py-0.5 rounded mt-1">
                              Auto Face-Crop
                            </span>
                          </div>
                        </div>
                        <span className="absolute -top-1.5 -right-2 px-1.5 py-0.5 rounded-md bg-[#10B981] text-white text-[8px] font-bold shadow">
                          EXIF OK
                        </span>
                      </div>

                      {/* Name & Hindi Name */}
                      <h3 className="font-display font-bold text-sm text-slate-900 dark:text-white leading-tight">
                        {student.name}
                      </h3>
                      <p className="text-[11px] font-medium text-[#2563EB] dark:text-blue-400 mt-0.5">
                        {student.hindiName}
                      </p>

                      {/* Details Grid */}
                      <div className="w-full mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 grid grid-cols-2 gap-x-2 gap-y-1 text-left text-[10px]">
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase">ID No.</span>
                          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                            {student.id}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase">Class</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {student.classSection}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase">Blood Grp</span>
                          <span className="font-semibold text-rose-600 dark:text-rose-400">
                            {student.bloodGroup}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 block text-[8px] uppercase">DOB</span>
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            {student.dob}
                          </span>
                        </div>
                      </div>

                      {/* Bottom Row: Parallax QR + Principal Signature */}
                      <div className="w-full mt-3 pt-2 border-t border-dashed border-slate-200 dark:border-slate-800 flex items-end justify-between">
                        {/* Parallax QR */}
                        <div
                          className="p-1 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-sm transition-transform duration-150"
                          style={{
                            transform: `translate3d(${tilt.px * 0.75}px, ${tilt.py * 0.75}px, 45px)`,
                          }}
                        >
                          <QrCode className="w-8 h-8 text-slate-900 dark:text-white" />
                        </div>

                        {/* Parallax Principal Signature */}
                        <div
                          className="text-right transition-transform duration-150"
                          style={{
                            transform: `translate3d(${tilt.px * 0.65}px, ${tilt.py * 0.65}px, 40px)`,
                          }}
                        >
                          {/* Stylized vector signature */}
                          <svg
                            viewBox="0 0 110 34"
                            className="w-20 h-6 ml-auto text-[#4338CA] dark:text-indigo-400"
                            fill="none"
                          >
                            <path
                              d="M6 25 C16 8, 22 6, 25 22 C28 32, 37 10, 46 18 C52 23, 59 12, 68 17 C78 22, 88 12, 102 15"
                              stroke="currentColor"
                              strokeWidth="2.2"
                              strokeLinecap="round"
                            />
                          </svg>
                          <p className="text-[8px] font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                            Principal Sign (No BG)
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Floating Layer Badges */}
                  <div
                    className="hidden sm:flex items-center gap-1.5 absolute -left-3 top-14 px-2.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg text-[11px] font-semibold text-slate-700 dark:text-slate-200 transition-transform duration-200"
                    style={{
                      transform: `translate3d(${tilt.px * 0.9}px, ${tilt.py * 0.9}px, 55px)`,
                    }}
                  >
                    <Layers className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>Center-Snap Studio</span>
                  </div>

                  <div
                    className="hidden sm:flex items-center gap-1.5 absolute -right-2 bottom-10 px-2.5 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/90 border border-emerald-200 dark:border-emerald-800 shadow-lg text-[11px] font-semibold text-emerald-700 dark:text-emerald-300 transition-transform duration-200"
                    style={{
                      transform: `translate3d(${tilt.px * 0.85}px, ${tilt.py * 0.85}px, 50px)`,
                    }}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#10B981]" />
                    <span>Move cursor to inspect layers</span>
                  </div>
                </div>

                {/* Studio Footer Hint */}
                <div className="mt-3 pt-3 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                  <span>Matched: <strong className="text-slate-800 dark:text-slate-200 font-mono">{student.photoFile}</strong></span>
                  <span className="text-[#10B981] font-semibold">Ready for 12×18" Sheet</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
