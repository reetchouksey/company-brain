import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { BrainLogo } from '../ui/BrainLogo';
import { FOOTER_COLUMNS } from '../../data/content';
import { PRODUCT_COPYRIGHT_YEAR, BUILT_BY } from '../../data/config';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-white dark:bg-ink-950 border-t border-ink-100 dark:border-surface-darkBorder/80 pt-16 pb-[max(3rem,env(safe-area-inset-bottom))] text-ink dark:text-white transition-colors duration-200">
      <Container>
        {/* Top Newsletter & Brand Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-ink-100 dark:border-surface-darkBorder/80 items-start">
          <div className="lg:col-span-5 space-y-4">
            <BrainLogo size="md" />
            <p className="text-sm text-ink-800/70 dark:text-ink-300/70 max-w-sm leading-relaxed">
              Company Brain learns your company's documents, data, and conversations so employees can ask questions in plain language and get instant, sourced answers.
            </p>
            {/* Social Placeholder Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#social"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder flex items-center justify-center text-ink-600 dark:text-ink-400 hover:text-brain-600 dark:hover:text-brain-400 hover:border-brain-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="#social"
                aria-label="Twitter / X"
                className="w-9 h-9 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder flex items-center justify-center text-ink-600 dark:text-ink-400 hover:text-brain-600 dark:hover:text-brain-400 hover:border-brain-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#social"
                aria-label="GitHub"
                className="w-9 h-9 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder flex items-center justify-center text-ink-600 dark:text-ink-400 hover:text-brain-600 dark:hover:text-brain-400 hover:border-brain-400 transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Newsletter Input (UI only) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-surface-light dark:bg-surface-darkCard border border-ink-100 dark:border-surface-darkBorder">
              <div className="text-base font-bold text-ink dark:text-white mb-1">
                Subscribe to the Enterprise Knowledge Brief
              </div>
              <p className="text-xs sm:text-sm text-ink-500 dark:text-ink-400 mb-4">
                Monthly teardowns of enterprise AI search, knowledge management benchmarks, and security protocols.
              </p>

              {subscribed ? (
                <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-sm font-medium border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Thank you for subscribing! Check your inbox for our latest whitepaper.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your work email"
                    aria-label="Work email address"
                    className="flex-1 min-h-[44px] px-4 py-2.5 rounded-xl bg-white dark:bg-ink-900 border border-ink-200 dark:border-surface-darkBorder text-sm text-ink dark:text-white placeholder:text-ink-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-500"
                  />
                  <button
                    type="submit"
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-brain-600 hover:bg-brain-500 text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors shadow-soft"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Multi-column Navigation Links */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 py-12">
          {FOOTER_COLUMNS.map((column) => (
            <div key={column.title} className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-ink-900 dark:text-white">
                {column.title}
              </h4>
              <ul className="space-y-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-ink-800/70 dark:text-ink-300/70 hover:text-brain-600 dark:hover:text-brain-400 transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Credits & Built by Netlink */}
        <div className="pt-8 border-t border-ink-100 dark:border-surface-darkBorder/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-500 dark:text-ink-400">
          <div>
            © {PRODUCT_COPYRIGHT_YEAR} Company Brain. Built by {BUILT_BY}. All rights reserved.
          </div>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>All systems operational • SOC 2 Type II Certified</span>
          </div>
        </div>
      </Container>
    </footer>
  );
};
