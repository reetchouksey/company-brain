import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Play,
  Bot,
  User,
  FileText,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  Search,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { DEMO_URL, TOUR_URL } from '../../data/config';

const FULL_QUESTION = "What is our company policy on remote work stipends and team benefits?";
const ANSWER_TEXT =
  "Full-time team members receive an annual $1,200 home office stipend for ergonomics and workspace setup. Hardware upgrades are approved every 24 months through People Operations.";

const SOURCE_CHIPS = [
  { name: "HR Policy 2024.pdf", page: "p. 14", match: "99% match" },
  { name: "Team Benefits Guide.docx", page: "sec. 3.2", match: "98% match" },
  { name: "Annual Allowance Sheet.xlsx", page: "tab 2", match: "96% match" },
];

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle Keka-style scroll-driven 3D parallax & tilt
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const scrollRotateX = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 0.97]);

  // Animation state machine: 'typing-question' -> 'thinking' -> 'showing-answer' -> 'pause' -> restart
  const [stage, setStage] = useState<'typing' | 'thinking' | 'answer'>('typing');
  const [displayedQuestion, setDisplayedQuestion] = useState('');
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMockupMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    setTilt({ x, y });
  };

  const handleMockupMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  useEffect(() => {
    let isCancelled = false;

    const runSequence = async () => {
      // 1. Reset
      if (isCancelled) return;
      setStage('typing');
      setDisplayedQuestion('');
      setSelectedSource(null);

      // 2. Type question
      for (let i = 1; i <= FULL_QUESTION.length; i++) {
        if (isCancelled) return;
        setDisplayedQuestion(FULL_QUESTION.slice(0, i));
        await new Promise((r) => setTimeout(r, 38));
      }

      // 3. Short pause before search
      await new Promise((r) => setTimeout(r, 400));
      if (isCancelled) return;
      setStage('thinking');

      // 4. Thinking shimmer delay
      await new Promise((r) => setTimeout(r, 1400));
      if (isCancelled) return;
      setStage('answer');

      // 5. Keep answer visible for 6.5 seconds, then loop
      await new Promise((r) => setTimeout(r, 6500));
      if (isCancelled) return;
      runSequence();
    };

    runSequence();

    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
      {/* Background Floating Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[450px] bg-gradient-to-tr from-brain-500/15 via-electric-500/10 to-accentPink-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-12 -left-20 w-80 h-80 bg-brain-400/10 blur-[90px] rounded-full pointer-events-none -z-10 animate-float-slow" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-electric-400/10 blur-[100px] rounded-full pointer-events-none -z-10 animate-float-slow" style={{ animationDelay: '3s' }} />

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headline, Sub-headline, CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-6 text-center lg:text-left"
          >
            {/* Badge pill */}
            <div className="inline-block mb-6">
              <Badge variant="violet" icon={<Sparkles className="w-3.5 h-3.5 text-brain-500" />}>
                AI knowledge assistant
              </Badge>
            </div>

            {/* Large Headline (8 words, max 10 words, with one gradient-highlighted word) */}
            <h1 className="text-[clamp(2.125rem,4.4vw,3.75rem)] font-extrabold tracking-tight text-ink dark:text-white leading-[1.08] mb-6">
              Stop searching. Start{' '}
              <span className="bg-gradient-to-r from-brain-600 via-brain-500 to-electric-600 dark:from-sky-300 dark:via-brain-300 dark:to-cyan-200 bg-clip-text text-transparent">
                knowing
              </span>{' '}
              your company.
            </h1>

            {/* 2-line sub-headline */}
            <p className="text-[clamp(1rem,1.25vw,1.25rem)] text-ink-800/80 dark:text-ink-200/80 leading-relaxed font-normal mb-8 max-w-2xl mx-auto lg:mx-0">
              One trusted source of company knowledge that connects documents, data, and chats.
              Ask in plain language and get instant, verifiable answers.
            </p>

            {/* Two Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Button
                href={DEMO_URL}
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto"
              >
                Book a demo
              </Button>

              <Button
                href={TOUR_URL}
                variant="secondary"
                size="lg"
                icon={<Play className="w-4 h-4 text-brain-600 dark:text-brain-400 fill-current" />}
                className="w-full sm:w-auto"
              >
                See it in action
              </Button>
            </div>

            {/* Trust bullet footer */}
            <div className="mt-8 pt-6 border-t border-ink-200/80 dark:border-surface-darkBorder/60 flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2.5 text-xs text-ink-800/75 dark:text-ink-300/75">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Enterprise Privacy
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> Zero External Training
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" /> 30-Min Team Setup
              </span>
            </div>
          </motion.div>

          {/* Right Column: Animated Product Mockup with 3D Scroll & Tilt Effect */}
          <motion.div
            style={{ y: scrollY, rotateX: scrollRotateX, scale: scrollScale, transformPerspective: 1200 }}
            initial={{ opacity: 0, scale: 0.96, rotateX: 5 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            onMouseMove={handleMockupMouseMove}
            onMouseLeave={handleMockupMouseLeave}
            className="lg:col-span-6 relative group"
          >
            {/* Ambient Multi-Layer 3D Glow */}
            <div className="absolute -inset-3 bg-gradient-to-tr from-brain-600/20 via-electric-500/15 to-brain-400/15 rounded-[36px] blur-2xl opacity-75 dark:opacity-55 group-hover:opacity-95 transition-opacity duration-500 pointer-events-none" />

            {/* Subtle 3D Layered Glass Backplate */}
            <div
              className="relative transition-transform duration-300 ease-out"
              style={{
                transform: `perspective(1200px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              }}
            >
              <div className="hidden sm:block absolute -inset-2.5 rounded-[28px] bg-white/45 dark:bg-ink-900/45 border border-ink-200/60 dark:border-surface-darkBorder/60 backdrop-blur-md shadow-soft pointer-events-none -z-10 translate-y-2 translate-x-1.5" />

              {/* Floating 3D Status Pill - Top Right */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 right-5 z-20 px-3 py-1.5 rounded-full bg-white/95 dark:bg-ink-900/95 border border-ink-200/80 dark:border-surface-darkBorder shadow-soft-lg backdrop-blur-md text-[11px] font-semibold text-brain-700 dark:text-brain-300 animate-float-slow pointer-events-none">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Verified Citations • 99.8%</span>
              </div>

              {/* Chat Window Frame */}
              <div className="relative rounded-2xl md:rounded-3xl bg-white/95 dark:bg-surface-darkCard/95 backdrop-blur-xl border border-ink-200/90 dark:border-surface-darkBorder shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)] overflow-hidden">
                {/* Specular Top Edge Highlight */}
                <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-brain-400/50 to-transparent pointer-events-none" />

                {/* Window Header */}
                <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-ink-100 dark:border-surface-darkBorder/80 bg-ink-50/70 dark:bg-ink-950/50 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400/80" />
                    <div className="w-3 h-3 rounded-full bg-amber-400/80" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400/80" />
                    <span className="ml-1.5 sm:ml-2 text-xs font-semibold text-ink-600 dark:text-ink-400">
                      Company Brain Assistant
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Connected • 48 Sources
                    </span>
                  </div>
                </div>

                {/* Chat Canvas */}
                <div className="p-4 sm:p-6 space-y-5 min-h-[300px] sm:min-h-[360px] lg:min-h-[390px] flex flex-col justify-between">
                  <div className="space-y-4">
                    {/* User Question Bubble */}
                    <div className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-full bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-300 flex items-center justify-center shrink-0 shadow-soft-sm">
                        <User className="w-4 h-4" />
                      </div>
                      <div className="bg-ink-50 dark:bg-ink-800/80 border border-ink-200/50 dark:border-surface-darkBorder rounded-2xl rounded-tl-sm px-4 py-3 text-sm font-medium text-ink dark:text-white max-w-[85%] shadow-soft-sm">
                        <p className="min-h-[24px]">
                          {displayedQuestion}
                          {stage === 'typing' && (
                            <span className="inline-block w-1.5 h-4 bg-brain-600 ml-1 translate-y-0.5 animate-pulse" />
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Thinking Indicator */}
                    <AnimatePresence>
                      {stage === 'thinking' && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          className="flex items-center gap-3 pl-1"
                        >
                          <div className="w-8 h-8 rounded-full bg-brain-100 dark:bg-brain-900/60 text-brain-600 dark:text-brain-400 flex items-center justify-center shrink-0">
                            <Bot className="w-4 h-4 animate-spin" />
                          </div>
                          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-brain-50/70 dark:bg-brain-900/60 border border-brain-200/40 dark:border-brain-700/60 text-xs font-medium text-brain-700 dark:text-sky-200">
                            <Search className="w-3.5 h-3.5 text-brain-500 dark:text-sky-300 animate-pulse" />
                            <span>Checking company policies & verifying permissions...</span>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* AI Answer Card */}
                    <AnimatePresence>
                      {stage === 'answer' && (
                        <motion.div
                          initial={{ opacity: 0, y: 12 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35 }}
                          className="flex items-start gap-3"
                        >
                          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brain-600 to-electric-600 text-white flex items-center justify-center shrink-0 shadow-soft">
                            <Bot className="w-4 h-4" />
                          </div>

                          <div className="flex-1 bg-gradient-to-b from-white to-brain-50/30 dark:from-surface-darkCard dark:to-ink-900 border border-brain-100 dark:border-brain-900/60 rounded-2xl rounded-tl-sm p-4 sm:p-5 shadow-soft space-y-3.5">
                            {/* Answer text */}
                            <div className="text-sm text-ink-900 dark:text-ink-100 leading-relaxed font-normal">
                              Full-time team members receive an annual{' '}
                              <span className="font-semibold text-brain-600 dark:text-sky-300 bg-brain-50 dark:bg-brain-900/70 px-1.5 py-0.5 rounded">
                                $1,200 home office stipend
                              </span>{' '}
                              for workspace setup. Hardware upgrades are approved every{' '}
                              <span className="font-semibold text-electric-600 dark:text-cyan-200 bg-electric-50 dark:bg-ink-900/80 px-1.5 py-0.5 rounded">
                                24 months
                              </span>{' '}
                              through People Operations.
                            </div>

                            {/* Source Chips Section */}
                            <div className="pt-2 border-t border-ink-100 dark:border-surface-darkBorder/80">
                              <div className="text-[11px] font-semibold uppercase tracking-wider text-ink-800/60 dark:text-ink-300/60 mb-2 flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                                3 Verified Source Documents
                              </div>

                              <div className="flex flex-wrap gap-2">
                                {SOURCE_CHIPS.map((chip) => (
                                  <button
                                    key={chip.name}
                                    type="button"
                                    onClick={() =>
                                      setSelectedSource(selectedSource === chip.name ? null : chip.name)
                                    }
                                    className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${selectedSource === chip.name
                                        ? 'bg-brain-600 text-white shadow-soft'
                                        : 'bg-white dark:bg-ink-800 text-ink-800 dark:text-ink-200 border border-ink-200/80 dark:border-surface-darkBorder hover:border-brain-300 hover:text-brain-600'
                                      }`}
                                  >
                                    <FileText className="w-3.5 h-3.5 text-brain-500 shrink-0" />
                                    <span className="font-semibold">{chip.name}</span>
                                    <span className="opacity-70 text-[10px] bg-black/10 dark:bg-white/10 px-1 py-0.2 rounded">
                                      {chip.page}
                                    </span>
                                    <ExternalLink className="w-3 h-3 opacity-60" />
                                  </button>
                                ))}
                              </div>

                              {/* Clickable Source Tooltip preview */}
                              {selectedSource && (
                                <motion.div
                                  initial={{ opacity: 0, height: 0 }}
                                  animate={{ opacity: 1, height: 'auto' }}
                                  className="mt-3 p-2.5 bg-brain-50/80 dark:bg-brain-950/60 rounded-xl border border-brain-200/80 dark:border-brain-800/80 text-xs text-brain-900 dark:text-brain-200 flex items-center justify-between"
                                >
                                  <span>
                                    <strong>Verified snippet from {selectedSource}:</strong> "Eligible hardware allowance resets January 1st annually."
                                  </span>
                                </motion.div>
                              )}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Input Placeholder Mock */}
                  <div className="pt-2">
                    <div className="relative flex items-center gap-2 rounded-xl bg-ink-50 dark:bg-ink-900 border border-ink-200/60 dark:border-surface-darkBorder px-3.5 sm:px-4 py-3 text-xs text-ink-400">
                      <span className="flex-1 truncate">Ask anything about company policies, client proposals, or team updates...</span>
                      <span className="px-2 py-0.5 rounded bg-ink-200/60 dark:bg-ink-800 text-ink-500 text-[10px] font-mono shrink-0">
                        ⌘K
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};
