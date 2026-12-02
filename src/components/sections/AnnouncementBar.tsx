import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, Sparkles } from 'lucide-react';
import { TOUR_URL } from '../../data/config';

export const AnnouncementBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="relative bg-gradient-to-r from-brain-900 via-ink-900 to-brain-950 text-white text-xs sm:text-sm font-medium border-b border-brain-800/40 z-40 overflow-hidden"
      >
        <div className="w-full px-4 sm:px-6 lg:px-8 pt-[max(0.5rem,env(safe-area-inset-top))] pb-2 sm:py-2.5 flex items-center justify-between gap-3">
          <div className="flex-1 flex items-center justify-center gap-2 text-center flex-wrap leading-snug">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-brain-500/20 text-brain-300 text-[11px] font-semibold border border-brain-500/30">
              <Sparkles className="w-3 h-3 text-brain-400" />
              New
            </span>
            <span className="text-ink-100">
              Company Brain 2.0: Instant policy answers and verified document links are now live.
            </span>
            <a
              href={TOUR_URL}
              className="inline-flex items-center gap-1 font-semibold text-brain-300 hover:text-white underline underline-offset-4 transition-colors py-1"
            >
              Explore what's new <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            aria-label="Dismiss announcement"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md text-ink-300 hover:text-white hover:bg-white/10 transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-400"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
