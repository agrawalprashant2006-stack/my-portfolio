import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Eye,
  FileBadge2,
  Trophy,
  X,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { achievementsData } from '../data/portfolioData';

export default function Achievements() {
  const certificates = achievementsData.filter((item) => item.certificateUrl);
  const milestones = achievementsData.filter((item) => !item.certificateUrl);

  const [activeCertIndex, setActiveCertIndex] = useState(null);
  const activeCert =
    activeCertIndex !== null ? certificates[activeCertIndex] : null;

  const closeModal = () => setActiveCertIndex(null);
  const nextCert = () =>
    setActiveCertIndex((prev) =>
      prev === null ? 0 : (prev + 1) % certificates.length
    );
  const prevCert = () =>
    setActiveCertIndex((prev) =>
      prev === null
        ? 0
        : (prev - 1 + certificates.length) % certificates.length
    );

  useEffect(() => {
    if (activeCertIndex === null) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowRight') nextCert();
      if (e.key === 'ArrowLeft') prevCert();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeCertIndex, certificates.length]);

  const getIcon = (type) => {
    switch (type) {
      case 'certification':
        return <FileBadge2 className="h-6 w-6 text-cyan-300" />;
      case 'achievement':
        return <Trophy className="h-6 w-6 text-amber-300" />;
      default:
        return <Award className="h-6 w-6 text-violet-300" />;
    }
  };

  return (
    <section id="achievements" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Milestones"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified technical certifications, academic performance, and problem-solving milestones."
        />

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              whileHover={{ y: -5 }}
              className="gradient-border-card-strong flex flex-col justify-between rounded-3xl p-7 shadow-[0_0_32px_rgba(99,102,241,0.16)] transition-all duration-300 hover:shadow-[0_0_45px_rgba(139,92,246,0.28)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/90">
                    {getIcon(item.type)}
                  </div>

                  <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 font-mono-code text-[11px] font-medium text-blue-300">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-300">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 pt-4">
                <button
                  type="button"
                  onClick={() => setActiveCertIndex(idx)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-[0_0_18px_rgba(99,102,241,0.35)] transition-all hover:scale-[1.03] hover:from-blue-500 hover:to-violet-500"
                >
                  <Eye className="h-3.5 w-3.5" />
                  View Certificate
                </button>

                {item.linkUrl && (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200"
                  >
                    {item.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic & Problem-Solving Milestones */}
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          {milestones.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              whileHover={{ y: -5 }}
              className="gradient-border-card-strong flex flex-col justify-between rounded-3xl p-7 shadow-[0_0_32px_rgba(99,102,241,0.16)] transition-all duration-300 hover:shadow-[0_0_45px_rgba(139,92,246,0.28)]"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700/80 bg-slate-900/90">
                    {getIcon(item.type)}
                  </div>

                  <span className="rounded-full border border-blue-500/40 bg-blue-500/10 px-3 py-1 font-mono-code text-[11px] font-medium text-blue-300">
                    {item.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-cyan-300">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 border-t border-slate-800/90 pt-4">
                {item.linkUrl ? (
                  <a
                    href={item.linkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 transition-colors hover:text-amber-200"
                  >
                    {item.linkLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300">
                    <CheckCircle2 className="h-4 w-4" />
                    Verified Academic Record
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* View Certificate Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-700 bg-[#070d1f] shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
                <div>
                  <h4 className="text-sm font-bold text-white sm:text-base">
                    {activeCert.title}
                  </h4>
                  <p className="text-xs text-slate-400">{activeCert.subtitle}</p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activeCert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/60 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-cyan-300" />
                    Open
                  </a>
                  <a
                    href={activeCert.certificateUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/60 hover:text-white"
                  >
                    <Download className="h-3.5 w-3.5 text-violet-300" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-slate-700 bg-slate-900 text-slate-300 hover:border-violet-400 hover:text-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative bg-slate-950">
                {activeCert.certificateType === 'image' ? (
                  <img
                    src={activeCert.certificateUrl}
                    alt={activeCert.title}
                    className="max-h-[75vh] w-full object-contain"
                  />
                ) : (
                  <iframe
                    src={`${activeCert.certificateUrl}#view=FitH`}
                    title={activeCert.title}
                    className="h-[75vh] w-full border-0 bg-slate-900"
                  />
                )}
              </div>

              <div className="flex items-center justify-between border-t border-slate-800 px-5 py-3">
                <button
                  type="button"
                  onClick={prevCert}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-violet-400 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                  Previous
                </button>
                <span className="font-mono-code text-xs text-slate-400">
                  Certificate {activeCertIndex + 1} of {certificates.length}
                </span>
                <button
                  type="button"
                  onClick={nextCert}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-violet-400 hover:text-white"
                >
                  Next
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
