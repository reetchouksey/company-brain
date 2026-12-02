import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { DynamicIcon } from '../ui/DynamicIcon';
import { INTEGRATIONS_LIST } from '../../data/content';
import { BrainLogo } from '../ui/BrainLogo';
import { Scroll3DWrap } from '../ui/Scroll3DWrap';

export const Integrations: React.FC = () => {
  return (
    <section id="integrations" className="py-20 md:py-32 bg-ink-50/50 dark:bg-ink-950/40 border-y border-ink-100 dark:border-surface-darkBorder/60 relative overflow-hidden">
      <Container>
        <SectionHeading
          badge="Ecosystem Connectivity"
          title="Works with the tools your team already uses"
          highlightWord="already uses"
          subtitle="Index documents, spreadsheets, conversations, and code across your tech stack. No complex migration required."
        />

        {/* Central Sync Core + Surrounding 12 Integration Tiles */}
        <div className="relative max-w-5xl mx-auto">
          {/* Ambient center radial glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-tr from-brain-600/15 via-electric-500/10 to-accentPink-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />

          {/* Center Connection Banner */}
          <div className="mb-10 text-center flex flex-col items-center justify-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft mb-2">
              <BrainLogo iconOnly size="sm" />
              <span className="text-sm font-bold text-ink dark:text-white">
                Company Brain Workspace Hub
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <p className="text-xs text-ink-500 dark:text-ink-400">
              One-click setup • No duplicate files • Respects team permissions
            </p>
          </div>

          {/* 12 Integration Grid */}
          <Scroll3DWrap intensity="subtle">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
              {INTEGRATIONS_LIST.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  whileHover={{ y: -4, scale: 1.02 }}
                  className="group relative rounded-2xl bg-white dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder p-5 shadow-soft hover:shadow-soft-lg hover:border-brain-300 dark:hover:border-brain-800 transition-all duration-200 flex items-center gap-4 cursor-default"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all duration-500 ease-out group-hover:scale-110 group-hover:rotate-[360deg] shadow-soft-sm group-hover:shadow-soft"
                    style={{
                      backgroundColor: `${item.color}15`,
                      color: item.color,
                    }}
                  >
                    <DynamicIcon name={item.iconName} size={22} />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-ink dark:text-white group-hover:text-brain-600 dark:group-hover:text-brain-400 transition-colors">
                      {item.name}
                    </div>
                    <div className="text-xs text-ink-500 dark:text-ink-400">
                      {item.category}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </Scroll3DWrap>

          {/* Bottom Banner */}
          <div className="mt-12 text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-ink-600 dark:text-ink-300 bg-white/70 dark:bg-ink-900/70 border border-ink-200/60 dark:border-surface-darkBorder px-4 py-2 rounded-xl shadow-soft-sm">
              Custom connections available for your internal business systems and client portals.
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};
