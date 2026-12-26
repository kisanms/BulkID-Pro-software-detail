import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WorkflowStrip from './components/WorkflowStrip';
import BentoShowcase from './components/BentoShowcase';
import SecurityAndPricing from './components/SecurityAndPricing';
import { SpecsAndFaq, FooterCta, ActionModal } from './components/SpecsFaqFooter';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [modalState, setModalState] = useState({
    open: false,
    type: 'download',
    title: '',
    subtitle: '',
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Subtle scroll reveal observer
  useEffect(() => {
    const elements = document.querySelectorAll('.reveal-section');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const openDownloadModal = () => {
    setModalState({
      open: true,
      type: 'download',
      title: 'Download BulkID Pro for Windows',
      subtitle:
        'Get BulkID_Pro_Setup.exe for Windows 10/11 (x64). Run 100% offline with built-in Free Sales Demo mode.',
    });
  };

  const openDemoModal = () => {
    setModalState({
      open: true,
      type: 'demo',
      title: 'Try Free Sales Demo (10 Cards)',
      subtitle:
        'Install BulkID_Pro_Setup.exe and launch directly in Demo Mode — test up to 10 cards with full 300 DPI PDF export (watermarked).',
    });
  };

  const openPlanModal = (plan) => {
    setModalState({
      open: true,
      type: 'plan',
      title: `${plan.name} — ${plan.price}`,
      subtitle: `Ready to activate ${plan.name} (${plan.duration})? Download the Windows installer and message our WhatsApp sales desk for instant license key activation.`,
    });
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] dark:bg-[#060913] text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onDownloadClick={openDownloadModal}
      />

      <main>
        <HeroSection
          onDownloadClick={openDownloadModal}
          onDemoClick={openDemoModal}
        />
        <WorkflowStrip />
        <BentoShowcase />
        <SecurityAndPricing
          onSelectPlan={openPlanModal}
          onDemoClick={openDemoModal}
        />
        <SpecsAndFaq />
      </main>

      <FooterCta onDownloadClick={openDownloadModal} />

      <ActionModal
        modalState={modalState}
        onClose={() => setModalState((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
