import React from 'react';
import { motion } from 'framer-motion';
import {
  Database,
  FileCheck2,
  Sparkles,
  ShieldCheck,
  CheckCircle,
  Lock,
  Layers,
  ArrowRight,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Scroll3DWrap } from '../ui/Scroll3DWrap';
import { WHY_BRAIN_CARDS } from '../../data/content';

export const WhyBrain: React.FC = () => {
  return (
    <section id="why-brain" className="py-20 md:py-32 relative">
      <Container>
        <SectionHeading
          badge="Why Company Brain"
          title="The intelligent core your company is missing"
          highlightWord="intelligent"
          subtitle="Stop burning hours chasing down files and pinging colleagues. Unify every document and conversation into a self-updating knowledge base."
        />

        {/* 2x2 Grid of Benefit Cards */}
        <Scroll3DWrap>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {/* Card 1: One source of truth */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            whileHover={{ y: -6, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 lg:p-10 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brain-50 dark:bg-brain-950/60 text-brain-600 dark:text-brain-400 flex items-center justify-center border border-brain-100 dark:border-brain-800/80 group-hover:scale-105 transition-transform">
                  <Database className="w-6 h-6" />
                </div>
                <Badge variant="violet">{WHY_BRAIN_CARDS[0].tag}</Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white mb-3">
                {WHY_BRAIN_CARDS[0].title}
              </h3>
              <p className="text-sm sm:text-base text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {WHY_BRAIN_CARDS[0].description}
              </p>
            </div>

            {/* Visual 1: Converging Streams to Central Brain */}
            <div className="relative mt-2 p-4 sm:p-5 rounded-2xl bg-surface-light dark:bg-ink-950/60 border border-ink-100 dark:border-surface-darkBorder/60 overflow-hidden">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                {/* Source Nodes */}
                <div className="grid grid-cols-3 sm:grid-cols-1 gap-2 w-full sm:w-auto shrink-0">
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder shadow-soft-sm font-medium text-ink-700 dark:text-ink-300 text-[11px] sm:text-xs truncate">
                    <span className="w-2 h-2 rounded-full bg-electric-500 shrink-0" /> <span className="truncate">Cloud Drives</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder shadow-soft-sm font-medium text-ink-700 dark:text-ink-300 text-[11px] sm:text-xs truncate">
                    <span className="w-2 h-2 rounded-full bg-brain-600 shrink-0" /> <span className="truncate">Chat History</span>
                  </div>
                  <div className="flex items-center justify-center sm:justify-start gap-1.5 sm:gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder shadow-soft-sm font-medium text-ink-700 dark:text-ink-300 text-[11px] sm:text-xs truncate">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" /> <span className="truncate">Wikis & SOPs</span>
                  </div>
                </div>

                {/* Converging Arrows SVG */}
                <div className="flex-1 flex justify-center text-brain-500 rotate-90 sm:rotate-0 my-1 sm:my-0">
                  <svg className="w-16 sm:w-24 h-12 sm:h-16 stroke-brain-400 dark:stroke-brain-500" fill="none" viewBox="0 0 100 60">
                    <path d="M10 15 C 40 15, 60 30, 90 30" strokeWidth="2" strokeDasharray="3 3" />
                    <path d="M10 30 L 90 30" strokeWidth="2" />
                    <path d="M10 45 C 40 45, 60 30, 90 30" strokeWidth="2" strokeDasharray="3 3" />
                    <circle cx="92" cy="30" r="3" fill="currentColor" />
                  </svg>
                </div>

                {/* Unified Output Core */}
                <div className="w-full sm:w-auto shrink-0 px-4 py-3 rounded-xl bg-gradient-to-tr from-brain-600 to-electric-600 text-white shadow-soft text-center">
                  <div className="font-bold text-xs">Unified Index</div>
                  <div className="text-[10px] text-brain-100">Live Sync</div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Instant answers with source references */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
            whileHover={{ y: -6, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 lg:p-10 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-electric-50 dark:bg-blue-950/60 text-electric-600 dark:text-blue-400 flex items-center justify-center border border-electric-100 dark:border-blue-800/80 group-hover:scale-105 transition-transform">
                  <FileCheck2 className="w-6 h-6" />
                </div>
                <Badge variant="blue">{WHY_BRAIN_CARDS[1].tag}</Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white mb-3">
                {WHY_BRAIN_CARDS[1].title}
              </h3>
              <p className="text-sm sm:text-base text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {WHY_BRAIN_CARDS[1].description}
              </p>
            </div>

            {/* Visual 2: Answer Card with Clickable Citations */}
            <div className="relative mt-2 p-5 rounded-2xl bg-surface-light dark:bg-ink-950/60 border border-ink-100 dark:border-surface-darkBorder/60 space-y-3">
              <div className="p-3 rounded-xl bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-xs text-ink-800 dark:text-ink-200">
                <span className="font-semibold text-ink dark:text-white">Generated Summary:</span> "Parental leave covers 16 paid weeks, effective after 90 days tenure."
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> Cited from:
                </span>
                <span className="px-2 py-1 rounded bg-brain-50 dark:bg-brain-950/60 text-brain-700 dark:text-brain-300 text-[11px] font-medium border border-brain-200/60">
                  Benefits-2024.pdf #p22
                </span>
                <span className="px-2 py-1 rounded bg-electric-50 dark:bg-blue-950/60 text-electric-700 dark:text-blue-300 text-[11px] font-medium border border-electric-200/60">
                  Handbook_v4.docx #sec6
                </span>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Faster onboarding for new hires */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
            whileHover={{ y: -6, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 lg:p-10 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accentPink-50 dark:bg-ink-900 text-accentPink-500 dark:text-brain-400 flex items-center justify-center border border-ink-200 dark:border-brain-800/80 group-hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <Badge variant="pink">{WHY_BRAIN_CARDS[2].tag}</Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white mb-3">
                {WHY_BRAIN_CARDS[2].title}
              </h3>
              <p className="text-sm sm:text-base text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {WHY_BRAIN_CARDS[2].description}
              </p>
            </div>

            {/* Visual 3: Onboarding Ramp Roadmap */}
            <div className="relative mt-2 p-5 rounded-2xl bg-surface-light dark:bg-ink-950/60 border border-ink-100 dark:border-surface-darkBorder/60">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-ink dark:text-white">New Hire Onboarding Track</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-bold">4x Faster Ramp</span>
                </div>
                {/* Step bars */}
                <div className="w-full bg-ink-200 dark:bg-ink-800 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-brain-500 to-accentPink-500 h-full w-[85%] rounded-full" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[11px] text-ink-600 dark:text-ink-400">
                  <div className="p-1.5 rounded bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-center font-medium">
                    Day 1: Setup ✓
                  </div>
                  <div className="p-1.5 rounded bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-center font-medium">
                    Day 3: Policies ✓
                  </div>
                  <div className="p-1.5 rounded bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-center font-medium text-brain-600 dark:text-sky-300">
                    Day 5: Ready
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 4: Enterprise-grade privacy and role-based access */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.4, ease: 'easeOut' }}
            whileHover={{ y: -6, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 lg:p-10 shadow-soft hover:shadow-soft-lg transition-all duration-300 flex flex-col justify-between overflow-hidden"
          >
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-100 dark:border-emerald-800/80 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <Badge variant="success">{WHY_BRAIN_CARDS[3].tag}</Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-ink dark:text-white mb-3">
                {WHY_BRAIN_CARDS[3].title}
              </h3>
              <p className="text-sm sm:text-base text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {WHY_BRAIN_CARDS[3].description}
              </p>
            </div>

            {/* Visual 4: RBAC & Permission Matrix */}
            <div className="relative mt-2 p-5 rounded-2xl bg-surface-light dark:bg-ink-950/60 border border-ink-100 dark:border-surface-darkBorder/60">
              <div className="space-y-2 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder">
                  <span className="font-medium text-ink dark:text-white flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" /> General Workspace
                  </span>
                  <span className="text-[11px] text-emerald-600 font-semibold">Accessible to All</span>
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 p-2.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder">
                  <span className="font-medium text-ink dark:text-white flex items-center gap-1.5">
                    <Lock className="w-3 h-3 text-amber-500 shrink-0" /> Executive Compensation
                  </span>
                  <span className="text-[11px] text-amber-600 font-semibold">Restricted (C-Suite Only)</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
        </Scroll3DWrap>
      </Container>
    </section>
  );
};
