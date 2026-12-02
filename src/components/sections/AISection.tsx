import React from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquareQuote,
  Zap,
  Compass,
  CheckCircle2,
  AlertTriangle,
  Send,
  FileText,
  Sparkles,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Scroll3DWrap } from '../ui/Scroll3DWrap';
import { AI_PILLARS } from '../../data/content';

export const AISection: React.FC = () => {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      <Container>
        <SectionHeading
          badge="Core Intelligence"
          title="AI that answers, acts and anticipates"
          highlightWord="answers, acts and anticipates"
          subtitle="True company intelligence goes beyond answering queries. It proactively streamlines workflows and protects your organization from stale documentation."
        />

        <Scroll3DWrap>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Card 1: Answers */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: 'easeOut' }}
            whileHover={{ y: -8, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 shadow-soft hover:shadow-glow-violet transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-brain-50 dark:bg-brain-950/60 text-brain-600 dark:text-brain-400 flex items-center justify-center border border-brain-100 dark:border-brain-800/80 group-hover:scale-105 transition-transform">
                  <MessageSquareQuote className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold text-brain-600 dark:text-brain-400 tracking-wider">
                  {AI_PILLARS[0].tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-ink dark:text-white mb-2">
                {AI_PILLARS[0].title}
              </h3>
              <p className="text-sm font-semibold text-brain-600 dark:text-brain-400 mb-3">
                {AI_PILLARS[0].tagline}
              </p>
              <p className="text-sm text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {AI_PILLARS[0].description}
              </p>
            </div>

            {/* Visual 1: Answers with Citations */}
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-ink-950 border border-ink-100 dark:border-surface-darkBorder/60 space-y-2.5">
              <div className="text-xs font-medium text-ink-500">Query: "Who owns the SOC2 vendor reviews?"</div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-xs text-ink-800 dark:text-ink-200">
                "Sarah Miller (Security Lead) oversees annual vendor reviews via Vanta."
              </div>
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5" /> Direct link: Security_Charter_2024.pdf
              </div>
            </div>
          </motion.div>

          {/* Card 2: Acts */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.2, ease: 'easeOut' }}
            whileHover={{ y: -8, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 shadow-soft hover:shadow-glow-blue transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-electric-50 dark:bg-ink-900 text-electric-600 dark:text-electric-400 flex items-center justify-center border border-electric-100 dark:border-surface-darkBorder group-hover:scale-105 transition-transform">
                  <Zap className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold text-electric-600 dark:text-electric-400 tracking-wider">
                  {AI_PILLARS[1].tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-ink dark:text-white mb-2">
                {AI_PILLARS[1].title}
              </h3>
              <p className="text-sm font-semibold text-electric-600 dark:text-electric-400 mb-3">
                {AI_PILLARS[1].tagline}
              </p>
              <p className="text-sm text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {AI_PILLARS[1].description}
              </p>
            </div>

            {/* Visual 2: Action Workflow Drafting */}
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-ink-950 border border-ink-100 dark:border-surface-darkBorder/60 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold text-ink-600 dark:text-ink-400">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-electric-500" /> Auto-Draft Action
                </span>
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-electric-100 dark:bg-blue-950 text-electric-700 dark:text-blue-300 font-bold">
                  Ready to send
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-xs text-ink-800 dark:text-ink-200 line-clamp-3">
                "Hi Team, per our Q3 SLA agreement, system maintenance is scheduled for Saturday 2:00 AM UTC..."
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  className="px-2.5 py-1 rounded-lg bg-electric-600 text-white text-[11px] font-semibold flex items-center gap-1 shadow-soft-sm hover:bg-electric-700 transition-colors"
                >
                  <Send className="w-3 h-3" /> Approve Draft
                </button>
              </div>
            </div>
          </motion.div>

          {/* Card 3: Anticipates */}
          <motion.div
            initial={{ opacity: 0, y: 28, rotateX: 8, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: 0.3, ease: 'easeOut' }}
            whileHover={{ y: -8, scale: 1.01 }}
            style={{ transformPerspective: 1000 }}
            className="group relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-8 shadow-soft hover:shadow-glow-violet transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-2xl bg-accentPink-50 dark:bg-ink-900 text-accentPink-500 dark:text-brain-300 flex items-center justify-center border border-ink-200 dark:border-surface-darkBorder group-hover:scale-105 transition-transform">
                  <Compass className="w-6 h-6" />
                </div>
                <span className="text-xs font-mono font-bold text-accentPink-500 dark:text-brain-300 tracking-wider">
                  {AI_PILLARS[2].tag}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-ink dark:text-white mb-2">
                {AI_PILLARS[2].title}
              </h3>
              <p className="text-sm font-semibold text-accentPink-500 dark:text-brain-300 mb-3">
                {AI_PILLARS[2].tagline}
              </p>
              <p className="text-sm text-ink-800/75 dark:text-ink-200/75 leading-relaxed mb-6">
                {AI_PILLARS[2].description}
              </p>
            </div>

            {/* Visual 3: Proactive Gap Alert */}
            <div className="p-4 rounded-2xl bg-surface-light dark:bg-ink-950 border border-ink-100 dark:border-surface-darkBorder/60 space-y-2.5">
              <div className="flex items-center gap-1.5 text-xs font-bold text-amber-600 dark:text-amber-400">
                <AlertTriangle className="w-4 h-4" /> Policy Discrepancy Detected
              </div>
              <div className="p-2.5 rounded-xl bg-white dark:bg-ink-900 border border-amber-200/60 dark:border-amber-900/60 text-xs text-ink-800 dark:text-ink-200 space-y-1">
                <div className="font-semibold text-ink dark:text-white">Travel Expense Max mismatch:</div>
                <div className="text-[11px] text-ink-500">
                  Handbook v2 says $150/night, whereas Travel Portal specifies $225/night.
                </div>
              </div>
              <div className="text-[11px] font-semibold text-brain-600 dark:text-brain-400 flex items-center gap-1">
                Owner notified: Finance Operations Team
              </div>
            </div>
          </motion.div>
        </div>
        </Scroll3DWrap>
      </Container>
    </section>
  );
};
