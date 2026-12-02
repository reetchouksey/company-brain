import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  ChevronDown,
  Sun,
  Moon,
  ArrowRight,
} from 'lucide-react';
import { BrainLogo } from '../ui/BrainLogo';
import { Button } from '../ui/Button';
import { DynamicIcon } from '../ui/DynamicIcon';
import { NAV_LINKS, MegaMenuItem } from '../../data/navigation';
import { DEMO_URL, LOGIN_URL } from '../../data/config';
import { useTheme } from '../../context/ThemeContext';

export const Navbar: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Detect scroll to adjust backdrop intensity
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Prevent background scrolling when mobile drawer is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  const toggleMegaMenu = (label: string) => {
    setActiveMenu((prev) => (prev === label ? null : label));
  };

  const handleMobileSectionToggle = (label: string) => {
    setMobileExpandedSection((prev) => (prev === label ? null : label));
  };

  return (
    <header
      ref={navRef}
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? 'bg-white/85 dark:bg-ink-950/85 backdrop-blur-md shadow-soft-sm border-b border-ink-100 dark:border-surface-darkBorder'
          : 'bg-white/60 dark:bg-ink-950/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20 w-full">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-500 rounded-lg py-1"
            aria-label="Company Brain Home"
          >
            <BrainLogo />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
            {NAV_LINKS.map((link) => {
              if (link.isMega) {
                const isOpen = activeMenu === link.label;
                return (
                  <div
                    key={link.label}
                    className="relative"
                    onMouseEnter={() => setActiveMenu(link.label)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <button
                      type="button"
                      onClick={() => toggleMegaMenu(link.label)}
                      aria-expanded={isOpen}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-xl transition-colors duration-150 ${
                        isOpen
                          ? 'text-brain-600 dark:text-brain-400 bg-brain-50/80 dark:bg-brain-950/40'
                          : 'text-ink-800 dark:text-ink-100 hover:text-brain-600 dark:hover:text-brain-400 hover:bg-ink-50 dark:hover:bg-ink-800/50'
                      }`}
                    >
                      <span>{link.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-brain-600 dark:text-brain-400' : 'text-ink-400'
                        }`}
                      />
                    </button>

                    {/* Desktop Mega Dropdown */}
                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 8, scale: 0.98 }}
                          transition={{ duration: 0.18, ease: 'easeOut' }}
                          className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-[min(540px,calc(100vw-2rem))] z-50"
                        >
                          <div className="bg-white dark:bg-surface-darkCard rounded-2xl shadow-soft-lg border border-ink-100 dark:border-surface-darkBorder p-5 grid grid-cols-2 gap-3">
                            {link.items?.map((item: MegaMenuItem) => (
                              <a
                                key={item.title}
                                href={item.href}
                                onClick={() => setActiveMenu(null)}
                                className="group flex items-start gap-3.5 p-3 rounded-xl hover:bg-brain-50/60 dark:hover:bg-ink-800/80 transition-all border border-transparent hover:border-brain-100 dark:hover:border-brain-900/50"
                              >
                                <div className="p-2 rounded-lg bg-brain-50 dark:bg-brain-950/60 text-brain-600 dark:text-brain-400 group-hover:bg-brain-600 group-hover:text-white transition-colors shrink-0">
                                  <DynamicIcon name={item.icon} size={18} />
                                </div>
                                <div>
                                  <div className="text-sm font-semibold text-ink dark:text-white group-hover:text-brain-600 dark:group-hover:text-brain-400 transition-colors">
                                    {item.title}
                                  </div>
                                  <div className="text-xs text-ink-800/70 dark:text-ink-300/70 line-clamp-2 mt-0.5 leading-snug">
                                    {item.description}
                                  </div>
                                </div>
                              </a>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-3.5 py-2 text-sm font-medium text-ink-800 dark:text-ink-100 hover:text-brain-600 dark:hover:text-brain-400 hover:bg-ink-50 dark:hover:bg-ink-800/50 rounded-xl transition-colors"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Action Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="p-2.5 rounded-xl text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-500"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-ink-700" />}
            </button>

            {/* Login Link */}
            <a
              href={LOGIN_URL}
              className="text-sm font-semibold text-ink-800 dark:text-ink-100 hover:text-brain-600 dark:hover:text-brain-400 px-3 py-2 rounded-xl transition-colors"
            >
              Login
            </a>

            {/* Primary CTA */}
            <Button
              href={DEMO_URL}
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4 h-4" />}
            >
              Book a demo
            </Button>
          </div>

          {/* Mobile Right Controls: Theme Toggle & Hamburger */}
          <div className="flex items-center gap-1.5 lg:hidden">
            <button
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5 text-ink-700" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open mobile navigation menu"
              className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-ink-800 dark:text-white hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Animated Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-ink-950/60 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 250 }}
              className="fixed inset-y-0 right-0 w-full max-w-sm bg-white dark:bg-ink-950 border-l border-ink-100 dark:border-surface-darkBorder z-50 flex flex-col px-6 pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl lg:hidden overflow-y-auto"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between pb-6 border-b border-ink-100 dark:border-surface-darkBorder">
                <BrainLogo size="sm" />
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl text-ink-600 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="py-6 flex-1 space-y-3">
                {NAV_LINKS.map((link) => {
                  if (link.isMega) {
                    const isExpanded = mobileExpandedSection === link.label;
                    return (
                      <div key={link.label} className="border-b border-ink-100/60 dark:border-surface-darkBorder/60 pb-2">
                        <button
                          type="button"
                          onClick={() => handleMobileSectionToggle(link.label)}
                          className="w-full flex items-center justify-between py-2 text-base font-semibold text-ink dark:text-white"
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-180 text-brain-600' : 'text-ink-400'
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {isExpanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              className="pl-3 py-2 space-y-2.5 overflow-hidden"
                            >
                              {link.items?.map((item) => (
                                <a
                                  key={item.title}
                                  href={item.href}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="flex items-start gap-2.5 text-sm text-ink-800/80 dark:text-ink-200 hover:text-brain-600 dark:hover:text-brain-400 py-1"
                                >
                                  <DynamicIcon name={item.icon} size={16} className="text-brain-500 mt-0.5 shrink-0" />
                                  <div>
                                    <div className="font-medium text-ink dark:text-white">{item.title}</div>
                                    <div className="text-xs text-ink-800/60 dark:text-ink-400">{item.description}</div>
                                  </div>
                                </a>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  }

                  return (
                    <div key={link.label} className="border-b border-ink-100/60 dark:border-surface-darkBorder/60 pb-2">
                      <a
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-2 text-base font-semibold text-ink dark:text-white hover:text-brain-600 dark:hover:text-brain-400"
                      >
                        {link.label}
                      </a>
                    </div>
                  );
                })}
              </div>

              {/* Drawer Footer Actions */}
              <div className="pt-6 border-t border-ink-100 dark:border-surface-darkBorder space-y-3">
                <Button
                  href={DEMO_URL}
                  variant="primary"
                  size="lg"
                  className="w-full"
                  onClick={() => setMobileMenuOpen(false)}
                  icon={<ArrowRight className="w-4 h-4" />}
                >
                  Book a demo
                </Button>
                <a
                  href={LOGIN_URL}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-center py-2.5 text-sm font-semibold text-ink dark:text-white hover:text-brain-600 dark:hover:text-brain-400"
                >
                  Log into workspace
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};
