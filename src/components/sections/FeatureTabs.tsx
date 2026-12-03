import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2,
  ArrowRight,
  Bot,
  Network,
  FileText,
  Compass,
  ShieldCheck,
  BarChart3,
  Search,
  Users,
  Lock,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Badge } from '../ui/Badge';
import { Scroll3DWrap } from '../ui/Scroll3DWrap';
import { FEATURE_TABS, TabFeature } from '../../data/content';
import { TOUR_URL } from '../../data/config';

export const FeatureTabs: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>(FEATURE_TABS[0].id);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const activeIndex = FEATURE_TABS.findIndex((t) => t.id === activeTabId);
  const currentTab = FEATURE_TABS[activeIndex] || FEATURE_TABS[0];
  const tabListRef = useRef<HTMLDivElement>(null);

  // Auto-advance tabs every 7s, pause on hover
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveTabId((prevId) => {
        const idx = FEATURE_TABS.findIndex((t) => t.id === prevId);
        const nextIdx = (idx + 1) % FEATURE_TABS.length;
        return FEATURE_TABS[nextIdx].id;
      });
    }, 7000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Keyboard navigation for tabs (ArrowLeft, ArrowRight)
  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (index + 1) % FEATURE_TABS.length;
      setActiveTabId(FEATURE_TABS[nextIndex].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (index - 1 + FEATURE_TABS.length) % FEATURE_TABS.length;
      setActiveTabId(FEATURE_TABS[prevIndex].id);
    }
  };

  const getTabIcon = (id: string) => {
    switch (id) {
      case 'ask-ai':
        return <Bot className="w-4 h-4" />;
      case 'knowledge-graph':
        return <Network className="w-4 h-4" />;
      case 'document-intelligence':
        return <FileText className="w-4 h-4" />;
      case 'onboarding-assistant':
        return <Compass className="w-4 h-4" />;
      case 'admin-security':
        return <ShieldCheck className="w-4 h-4" />;
      case 'analytics':
        return <BarChart3 className="w-4 h-4" />;
      default:
        return <Bot className="w-4 h-4" />;
    }
  };

  // Render unique bespoke mockup for each tab
  const renderTabMockup = (tabId: string) => {
    switch (tabId) {
      case 'ask-ai':
        return (
          <div className="space-y-4">
            <div className="flex items-center gap-2 p-2.5 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder text-xs text-ink-500">
              <Search className="w-4 h-4 text-brain-500" />
              <span>Filter by: Slack, Notion, Google Docs (All indexed)</span>
            </div>
            <div className="p-4 rounded-xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm space-y-2">
              <div className="text-xs font-semibold text-ink dark:text-white">
                "What are the quarterly travel allowance guidelines for sales?"
              </div>
              <div className="text-xs text-ink-700 dark:text-ink-300 leading-relaxed">
                Sales team members have up to $2,500/quarter for client entertainment and travel. All expenses require receipt submission via Concur within 14 business days.
              </div>
              <div className="pt-2 flex items-center gap-2 text-[11px] text-brain-600 dark:text-brain-400 font-medium">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Verified in Travel_Policy_2024.pdf (Page 8)
              </div>
            </div>
          </div>
        );

      case 'knowledge-graph':
        return (
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-ink-600 dark:text-ink-400 mb-1">
              <span>Interactive Knowledge Map</span>
              <span className="text-electric-500">142 Connected Entities</span>
            </div>
            <div className="relative min-h-[224px] p-4 sm:p-0 rounded-xl bg-surface-light dark:bg-ink-950/70 border border-ink-200/60 dark:border-surface-darkBorder overflow-hidden flex flex-col sm:flex-row items-center justify-center gap-3">
              {/* SVG Connecting nodes (hidden on narrow mobile, shown on sm+) */}
              <svg className="hidden sm:block absolute inset-0 w-full h-full stroke-brain-300 dark:stroke-brain-800/80" strokeWidth="1.5">
                <line x1="25%" y1="30%" x2="50%" y2="50%" />
                <line x1="75%" y1="25%" x2="50%" y2="50%" />
                <line x1="30%" y1="75%" x2="50%" y2="50%" />
                <line x1="70%" y1="75%" x2="50%" y2="50%" />
              </svg>
              {/* Mobile Top Satellites */}
              <div className="grid grid-cols-2 gap-2 w-full sm:hidden">
                <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm text-center">
                  Sales Playbooks
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm text-center">
                  Client Agreements
                </div>
              </div>
              {/* Center Node */}
              <div className="relative z-10 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brain-600 to-electric-600 text-white font-bold text-xs shadow-soft flex items-center gap-1.5">
                <Network className="w-4 h-4" /> Company Brain
              </div>
              {/* Mobile Bottom Satellites */}
              <div className="grid grid-cols-2 gap-2 w-full sm:hidden">
                <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm text-center">
                  Product Guides
                </div>
                <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm text-center">
                  HR Benefits
                </div>
              </div>
              {/* Desktop/Tablet Satellite Nodes */}
              <div className="hidden sm:block absolute top-4 left-6 px-2.5 py-1 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm">
                Sales Playbooks
              </div>
              <div className="hidden sm:block absolute top-4 right-6 px-2.5 py-1 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm">
                Client Agreements
              </div>
              <div className="hidden sm:block absolute bottom-4 left-8 px-2.5 py-1 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm">
                Product Specs
              </div>
              <div className="hidden sm:block absolute bottom-4 right-8 px-2.5 py-1 rounded-lg bg-white dark:bg-ink-900 border border-ink-200/80 dark:border-surface-darkBorder text-[11px] font-semibold text-ink dark:text-white shadow-soft-sm">
                HR Benefits
              </div>
            </div>
          </div>
        );

      case 'document-intelligence':
        return (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-ink dark:text-white mb-2">
                <span className="flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-brain-500" /> Quarterly_Report_Q3.pdf
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-bold">
                  OCR Extracted
                </span>
              </div>
              <div className="bg-surface-light dark:bg-ink-900/60 p-2.5 rounded-lg border border-ink-100 dark:border-surface-darkBorder text-[11px] font-mono text-ink-700 dark:text-ink-300 space-y-1">
                <div>[TABLE: Revenue Distribution]</div>
                <div className="flex justify-between border-t border-ink-200/40 dark:border-surface-darkBorder pt-1">
                  <span>Enterprise ARR:</span> <span className="font-bold text-ink dark:text-white">$14.2M (+24%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Expansion Rate:</span> <span className="font-bold text-ink dark:text-white">118% NRR</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'onboarding-assistant':
        return (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-ink dark:text-white">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-accentPink-500" /> New Engineer Starter Quest
                </span>
                <span className="text-accentPink-500 font-semibold text-[11px]">Day 2 of 14</span>
              </div>
              <div className="space-y-1.5 text-xs text-ink-700 dark:text-ink-300">
                <div className="flex items-center gap-2 p-1.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Set up dev environment & SSH keys
                </div>
                <div className="flex items-center gap-2 p-1.5 rounded bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> Read security protocol and NDA
                </div>
                <div className="flex items-center gap-2 p-1.5 rounded bg-brain-50 dark:bg-brain-950/40 text-brain-700 dark:text-brain-300 font-medium">
                  <Sparkles className="w-3.5 h-3.5 text-brain-500" /> Next: Deploy your first staging pull request
                </div>
              </div>
            </div>
          </div>
        );

      case 'admin-security':
        return (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-ink dark:text-white">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" /> Access Governance Engine
                </span>
                <span className="text-emerald-600 font-semibold text-[11px]">Strict Mode Active</span>
              </div>
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between p-2 rounded-lg bg-surface-light dark:bg-ink-900 border border-ink-100 dark:border-surface-darkBorder">
                  <span>Okta Directory Sync:</span>
                  <span className="font-semibold text-emerald-600">Active (Sync every 5m)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-surface-light dark:bg-ink-900 border border-ink-100 dark:border-surface-darkBorder">
                  <span>Data Residency VPC:</span>
                  <span className="font-semibold text-ink dark:text-white">US-East (Isolated)</span>
                </div>
                <div className="flex items-center justify-between p-2 rounded-lg bg-surface-light dark:bg-ink-900 border border-ink-100 dark:border-surface-darkBorder">
                  <span>Audit Logs Export:</span>
                  <span className="font-semibold text-brain-600">Encrypted SIEM Stream</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'analytics':
        return (
          <div className="space-y-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-sm space-y-2.5">
              <div className="flex items-center justify-between text-xs font-bold text-ink dark:text-white">
                <span className="flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-brain-500" /> Team Inquiry Volume
                </span>
                <span className="text-emerald-600 font-semibold text-[11px]">+32% query resolution</span>
              </div>
              {/* Mini Bar Chart Mock */}
              <div className="h-24 flex items-end gap-2 pt-2 px-2 border-b border-ink-100 dark:border-surface-darkBorder">
                <div className="flex-1 bg-brain-200 dark:bg-brain-900 h-[40%] rounded-t" />
                <div className="flex-1 bg-brain-300 dark:bg-brain-800 h-[60%] rounded-t" />
                <div className="flex-1 bg-brain-400 dark:bg-brain-700 h-[50%] rounded-t" />
                <div className="flex-1 bg-brain-500 dark:bg-brain-600 h-[75%] rounded-t" />
                <div className="flex-1 bg-gradient-to-t from-brain-600 to-electric-500 h-[92%] rounded-t" />
              </div>
              <div className="text-[11px] text-ink-500 dark:text-ink-400 flex items-center justify-between">
                <span>Top flagged gap:</span>
                <span className="font-medium text-accentPink-500">2025 Health Benefits (Updated needed)</span>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      id="features"
      className="py-20 md:py-32 bg-ink-50/40 dark:bg-ink-950/30 border-y border-ink-100 dark:border-surface-darkBorder/60 relative scroll-mt-20"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div id="product-tour" className="absolute top-0 left-0 w-full h-0 pointer-events-none scroll-mt-20" aria-hidden="true" />
      <Container>
        <SectionHeading
          badge="Unified Platform"
          title="One platform to unify your company's knowledge"
          highlightWord="unify"
          subtitle="Everything you need to turn fragmented folders, internal chats, and scattered wikis into an always-on, trustworthy brain."
        />

        {/* Tab Selection Header (Keyboard accessible) */}
        <div
          ref={tabListRef}
          role="tablist"
          aria-label="Platform feature categories"
          className="flex items-center justify-start sm:justify-center overflow-x-auto gap-2 pb-4 mb-10 no-scrollbar"
        >
          {FEATURE_TABS.map((tab, idx) => {
            const isSelected = tab.id === activeTabId;
            return (
              <button
                key={tab.id}
                role="tab"
                id={`tab-${tab.id}`}
                aria-selected={isSelected}
                aria-controls={`tabpanel-${tab.id}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTabId(tab.id)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold whitespace-nowrap transition-all duration-200 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brain-500 ${
                  isSelected
                    ? 'bg-brain-600 text-white shadow-soft shadow-brain-600/30'
                    : 'bg-white dark:bg-surface-darkCard text-ink-700 dark:text-ink-300 border border-ink-200/70 dark:border-surface-darkBorder hover:bg-ink-100 dark:hover:bg-ink-800'
                }`}
              >
                {getTabIcon(tab.id)}
                <span>{tab.name}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Panel with AnimatePresence */}
        <Scroll3DWrap>
        <div className="relative rounded-3xl bg-white dark:bg-surface-darkCard border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-lg p-6 sm:p-10 lg:p-12 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentTab.id}
              role="tabpanel"
              id={`tabpanel-${currentTab.id}`}
              aria-labelledby={`tab-${currentTab.id}`}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              {/* Left Details */}
              <div className="lg:col-span-7 space-y-6">
                <Badge variant={currentTab.accent === 'electric' ? 'blue' : currentTab.accent === 'accentPink' ? 'pink' : 'violet'}>
                  {currentTab.badge}
                </Badge>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-ink dark:text-white leading-tight">
                  {currentTab.title}
                </h3>

                <p className="text-base text-ink-800/80 dark:text-ink-200/80 leading-relaxed font-normal">
                  {currentTab.description}
                </p>

                {/* Bullets */}
                <ul className="space-y-3 pt-2">
                  {currentTab.bullets.map((bullet, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-ink-800 dark:text-ink-200">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More link */}
                <div className="pt-4">
                  <a
                    href={TOUR_URL}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-brain-600 dark:text-brain-400 hover:text-brain-700 dark:hover:text-brain-300 group"
                  >
                    <span>{currentTab.linkText}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>

              {/* Right Mockup Display */}
              <div className="lg:col-span-5">
                <div className="p-6 rounded-2xl bg-surface-light dark:bg-ink-950 border border-ink-100 dark:border-surface-darkBorder/80 shadow-soft">
                  {renderTabMockup(currentTab.id)}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        </Scroll3DWrap>
      </Container>
    </section>
  );
};
