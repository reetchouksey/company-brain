import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play, Sparkles, CheckCircle2 } from 'lucide-react';
import { Container } from '../ui/Container';
import { Button } from '../ui/Button';
import { Scroll3DWrap } from '../ui/Scroll3DWrap';
import { DEMO_URL, TOUR_URL } from '../../data/config';

export const FinalCTA: React.FC = () => {
  return (
    <section id="book-demo" className="py-20 md:py-32 relative overflow-hidden scroll-mt-20">
      <Container>
        <Scroll3DWrap intensity="subtle">
        <div className="relative rounded-3xl md:rounded-[40px] bg-gradient-to-br from-ink-900 via-brain-950 to-ink-950 p-8 sm:p-14 lg:p-20 text-white shadow-2xl overflow-hidden border border-brain-800/40">
          {/* Subtle animated floating shapes */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brain-500/20 rounded-full blur-[100px] pointer-events-none animate-float-slow" />
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-electric-500/20 rounded-full blur-[100px] pointer-events-none animate-float-slow" style={{ animationDelay: '3s' }} />

          {/* Grid pattern overlay */}
          <div className="absolute inset-0 bg-[radial-gradient(#ffffff0a_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none opacity-50" />

          <div className="relative z-10 max-w-3xl mx-auto text-center">
            {/* Pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brain-500/20 text-brain-300 text-xs font-semibold border border-brain-500/30 mb-8"
            >
              <Sparkles className="w-3.5 h-3.5 text-brain-400" />
              <span>Transform your company knowledge base today</span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6"
            >
              Ready to stop searching and{' '}
              <span className="bg-gradient-to-r from-brain-300 via-sky-200 to-electric-300 bg-clip-text text-transparent">
                start knowing?
              </span>
            </motion.h2>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-base sm:text-xl text-ink-200/90 leading-relaxed font-normal mb-10 max-w-2xl mx-auto"
            >
              Connect your Google Workspace, Slack, Notion, and Microsoft docs in minutes. Give your team instant answers backed by direct source citations.
            </motion.p>

            {/* Two Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Button
                href={DEMO_URL}
                variant="white"
                size="lg"
                icon={<ArrowRight className="w-4 h-4 text-ink" />}
                className="w-full sm:w-auto"
              >
                Book a demo
              </Button>

              <Button
                href={TOUR_URL}
                variant="secondary"
                size="lg"
                icon={<Play className="w-4 h-4 text-brain-400 fill-current" />}
                className="w-full sm:w-auto bg-white/10 text-white border-white/20 hover:bg-white/20 dark:bg-white/10 dark:text-white"
              >
                See it in action
              </Button>
            </motion.div>

            {/* Assurance footer */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-ink-300"
            >
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Free 14-day assisted pilot
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> No credit card required
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> SOC2 certified infrastructure
              </span>
            </motion.div>
          </div>
        </div>
        </Scroll3DWrap>
      </Container>
    </section>
  );
};
