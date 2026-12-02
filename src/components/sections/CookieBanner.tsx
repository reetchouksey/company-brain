import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cookie, X } from 'lucide-react';

export const CookieBanner: React.FC = () => {
  // Requirement: Hide it after a click using React state (do not use localStorage)
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-4 right-4 sm:left-auto sm:right-6 sm:bottom-[max(1.5rem,env(safe-area-inset-bottom))] sm:max-w-md z-50"
      >
        <div className="p-5 rounded-2xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-2xl backdrop-blur-md">
          <div className="flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-brain-50 dark:bg-brain-950/60 text-brain-600 dark:text-brain-400 flex items-center justify-center shrink-0 border border-brain-100 dark:border-brain-800/80">
              <Cookie className="w-5 h-5" />
            </div>

            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-ink dark:text-white">
                  Privacy & Cookie Preferences
                </span>
                <button
                  onClick={() => setIsVisible(false)}
                  aria-label="Dismiss cookie notice"
                  className="text-ink-400 hover:text-ink-700 dark:hover:text-white transition-colors min-h-[44px] min-w-[44px] -mr-2 -mt-2 flex items-center justify-center rounded-lg"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-ink-800/70 dark:text-ink-300/70 leading-relaxed">
                We use privacy-friendly essential telemetry to enhance your navigation experience. We never sell your company data.
              </p>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setIsVisible(false)}
                  className="flex-1 min-h-[44px] px-3.5 py-2 rounded-lg bg-brain-600 hover:bg-brain-500 text-white text-xs font-semibold shadow-soft transition-colors text-center"
                >
                  Accept
                </button>
                <button
                  type="button"
                  onClick={() => setIsVisible(false)}
                  className="min-h-[44px] px-4 py-2 rounded-lg bg-ink-100 dark:bg-ink-800 hover:bg-ink-200 dark:hover:bg-ink-700 text-ink dark:text-white text-xs font-semibold transition-colors"
                >
                  Reject
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};
