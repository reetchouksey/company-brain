import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  CheckCircle2,
  ExternalLink,
  User,
  Sparkles,
  Search,
  Shield,
  Layers,
  Database,
  Cpu,
  Zap,
} from 'lucide-react';

interface DepartmentMemory {
  id: string;
  label: string;
  name: string;
  question: string;
  answer: string;
  highlight: string;
  sources: { name: string; page: string; match: string }[];
}

const DEPARTMENTS: DepartmentMemory[] = [
  {
    id: 'hr',
    label: 'HR Policies',
    name: 'People & Culture Knowledge Base',
    question: 'What is our company policy on remote stipends and equipment upgrades?',
    answer:
      'Full-time team members receive an annual $1,200 home office stipend for ergonomics and peripherals. Laptop hardware is refreshed automatically every 24 months through the IT portal.',
    highlight: '$1,200 home office stipend',
    sources: [
      { name: 'HR Policy 2024.pdf', page: 'p. 14', match: '99% match' },
      { name: 'Equipment Guide.docx', page: 'sec. 3.2', match: '98% match' },
      { name: 'IT Refresh Matrix.xlsx', page: 'tab 2', match: '96% match' },
    ],
  },
  {
    id: 'engineering',
    label: 'Engineering SOPs',
    name: 'Architecture & DevOps Knowledge Base',
    question: 'Where is the production incident runbook and deployment rollback SOP?',
    answer:
      'Production runbooks are maintained in the central architecture repository under /ops/runbooks. Rollback procedures require secondary approval via Slack #prod-deploy-alerts within 15 minutes of anomaly detection.',
    highlight: '/ops/runbooks & #prod-deploy-alerts',
    sources: [
      { name: 'Architecture_Runbook_v3.pdf', page: 'sec 4.1', match: '99% match' },
      { name: 'Deployment_SOP.docx', page: 'p. 8', match: '97% match' },
    ],
  },
  {
    id: 'executive',
    label: 'Executive Decks',
    name: 'Leadership & Strategy Knowledge Base',
    question: 'What were our key enterprise ARR milestones for the previous quarter?',
    answer:
      'Enterprise ARR reached $14.2M representing a 24% YoY growth. Net revenue retention was verified at 118% with customer churn remaining below 0.8%.',
    highlight: '$14.2M ARR (118% NRR)',
    sources: [
      { name: 'Q3_Board_Deck_Final.pdf', page: 'slide 12', match: '98% match' },
      { name: 'Financial_Summary.xlsx', page: 'tab 1', match: '99% match' },
    ],
  },
  {
    id: 'support',
    label: 'Customer Support',
    name: 'Product & Edge-Case Knowledge Base',
    question: 'How do we handle multi-region data residency requests for EU clients?',
    answer:
      'EU client repositories can be isolated in Frankfurt AWS VPC instances under GDPR compliance addendum v4.2. Turnaround for tenant provisioning is under 2 hours.',
    highlight: 'Frankfurt AWS VPC (GDPR v4.2)',
    sources: [
      { name: 'GDPR_Compliance_Guide.pdf', page: 'p. 22', match: '99% match' },
      { name: 'Data_Residency_SOP.docx', page: 'sec 1.4', match: '96% match' },
    ],
  },
];

export const Brain3DCore: React.FC = () => {
  const [activeDeptId, setActiveDeptId] = useState<string>('hr');
  const [selectedSource, setSelectedSource] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse 3D tilt interaction
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 16; // -8 to +8 deg
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -16; // -8 to +8 deg
    setMousePos({ x, y });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  const activeDept = DEPARTMENTS.find((d) => d.id === activeDeptId) || DEPARTMENTS[0];

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full rounded-3xl md:rounded-[2.5rem] bg-white/95 dark:bg-ink-900/95 border border-ink-100 dark:border-surface-darkBorder shadow-2xl overflow-hidden backdrop-blur-xl transition-transform duration-300 ease-out"
      style={{
        transform: `perspective(1000px) rotateX(${mousePos.y * 0.4}deg) rotateY(${mousePos.x * 0.4}deg)`,
      }}
    >
      {/* Ambient 3D Neon Gradient Backdrop Glow */}
      <div className="absolute -inset-1 bg-gradient-to-r from-brain-600/30 via-electric-500/25 to-accentPink-500/20 rounded-[2.5rem] blur-2xl opacity-70 pointer-events-none -z-10" />

      {/* Top HUD Status Bar */}
      <div className="px-6 py-4 border-b border-ink-100/80 dark:border-surface-darkBorder/80 bg-ink-50/70 dark:bg-ink-950/60 backdrop-blur-md flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-brain-600 via-purple-600 to-electric-600 flex items-center justify-center text-white shadow-soft">
            <Cpu className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="text-xs font-heading font-extrabold text-ink dark:text-white flex items-center gap-1.5">
              <span>Company Brain Core</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            </div>
            <div className="text-[10px] text-ink-400 font-mono">
              NEURAL KNOWLEDGE GRAPH • 3D INTERFACE
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100/80 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 text-[11px] font-semibold border border-emerald-300/60 dark:border-emerald-800">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            Real-Time Sync Active
          </span>
        </div>
      </div>

      {/* 3D Holographic Brain Viewport */}
      <div className="relative w-full aspect-[16/10] min-h-[340px] sm:min-h-[400px] bg-gradient-to-b from-brain-950/5 via-electric-950/5 to-brain-900/10 dark:from-ink-950 dark:via-ink-900 dark:to-ink-950 p-6 flex items-center justify-center overflow-hidden">
        {/* Holographic Concentric Orbital Gyro Rings */}
        <div
          className="absolute w-[440px] h-[440px] rounded-full border border-brain-400/25 dark:border-brain-500/25 pointer-events-none animate-spin-slow"
          style={{ transform: 'rotateX(70deg) rotateZ(20deg)' }}
        />
        <div
          className="absolute w-[360px] h-[360px] rounded-full border border-dashed border-electric-400/35 dark:border-electric-500/35 pointer-events-none animate-spin-slow"
          style={{ animationDirection: 'reverse', animationDuration: '30s', transform: 'rotateX(70deg) rotateZ(-30deg)' }}
        />
        <div
          className="absolute w-[280px] h-[280px] rounded-full border border-accentPink-400/25 dark:border-accentPink-500/25 pointer-events-none"
          style={{ transform: 'rotateX(70deg) rotateZ(45deg)' }}
        />

        {/* Central 3D High-Tech Brain Model (Isometric Neural Hemisphere Mesh) */}
        <div className="relative w-full max-w-[420px] h-full flex items-center justify-center">
          <svg
            viewBox="0 0 600 480"
            className="w-full h-auto drop-shadow-[0_20px_40px_rgba(124,58,237,0.4)] select-none"
          >
            <defs>
              <linearGradient id="brainGradLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#C084FC" />
                <stop offset="50%" stopColor="#7C3AED" />
                <stop offset="100%" stopColor="#4C1D95" />
              </linearGradient>
              <linearGradient id="brainGradRight" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="synapseGlow" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#EC4899" />
                <stop offset="50%" stopColor="#8B5CF6" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="8" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Neural Ambient Energy Orb Behind Brain */}
            <circle cx="300" cy="240" r="140" fill="url(#synapseGlow)" opacity="0.22" filter="url(#glowFilter)" />

            {/* 3D Brain Stem & Base Data Conduits */}
            <g opacity="0.75">
              <path d="M 285 360 L 285 430 Q 300 445 315 430 L 315 360 Z" fill="#6D28D9" opacity="0.6" />
              <line x1="290" y1="365" x2="290" y2="425" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />
              <line x1="300" y1="365" x2="300" y2="435" stroke="#EC4899" strokeWidth="2" strokeDasharray="3 3" />
              <line x1="310" y1="365" x2="310" y2="425" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 4" />
            </g>

            {/* LEFT HEMISPHERE (Analytical & Structured Logic) */}
            <g id="left-hemisphere" className="cursor-pointer transition-transform hover:scale-[1.02]">
              {/* Main Outer Contour */}
              <path
                d="M 285 110 
                   C 230 105, 160 130, 140 180 
                   C 120 230, 125 285, 155 330 
                   C 185 370, 240 380, 285 365 
                   C 290 310, 280 200, 285 110 Z"
                fill="url(#brainGradLeft)"
                stroke="#E9D5FF"
                strokeWidth="2.5"
                opacity="0.95"
              />

              {/* Frontal Lobe Convolutional Ridges */}
              <path
                d="M 180 150 Q 210 130 250 145 T 285 170"
                fill="none"
                stroke="#F3E8FF"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d="M 145 200 Q 185 180 230 205 T 285 220"
                fill="none"
                stroke="#E9D5FF"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Temporal & Parietal Lobe Ridges */}
              <path
                d="M 135 255 Q 180 240 220 265 T 285 280"
                fill="none"
                stroke="#D8B4FE"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 150 310 Q 195 290 240 325 T 285 335"
                fill="none"
                stroke="#C084FC"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Neural Synapse Nodes (Left) */}
              <circle cx="195" cy="140" r="5" fill="#38BDF8" filter="url(#glowFilter)" />
              <circle cx="150" cy="225" r="5.5" fill="#EC4899" filter="url(#glowFilter)" />
              <circle cx="215" cy="265" r="5" fill="#38BDF8" filter="url(#glowFilter)" />
              <circle cx="170" cy="320" r="4.5" fill="#A855F7" filter="url(#glowFilter)" />
              <circle cx="255" cy="330" r="5" fill="#EC4899" filter="url(#glowFilter)" />

              {/* Inter-node Synapse Lines */}
              <line x1="195" y1="140" x2="150" y2="225" stroke="#E9D5FF" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.65" />
              <line x1="150" y1="225" x2="215" y2="265" stroke="#E9D5FF" strokeWidth="1.5" opacity="0.65" />
              <line x1="215" y1="265" x2="255" y2="330" stroke="#E9D5FF" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
            </g>

            {/* RIGHT HEMISPHERE (Semantic & Generative Creative Synthesis) */}
            <g id="right-hemisphere" className="cursor-pointer transition-transform hover:scale-[1.02]">
              {/* Main Outer Contour */}
              <path
                d="M 315 110 
                   C 370 105, 440 130, 460 180 
                   C 480 230, 475 285, 445 330 
                   C 415 370, 360 380, 315 365 
                   C 310 310, 320 200, 315 110 Z"
                fill="url(#brainGradRight)"
                stroke="#BFDBFE"
                strokeWidth="2.5"
                opacity="0.95"
              />

              {/* Frontal Lobe Convolutional Ridges */}
              <path
                d="M 420 150 Q 390 130 350 145 T 315 170"
                fill="none"
                stroke="#EFF6FF"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.85"
              />
              <path
                d="M 455 200 Q 415 180 370 205 T 315 220"
                fill="none"
                stroke="#DBEAFE"
                strokeWidth="3.5"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Temporal & Parietal Lobe Ridges */}
              <path
                d="M 465 255 Q 420 240 380 265 T 315 280"
                fill="none"
                stroke="#93C5FD"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M 450 310 Q 405 290 360 325 T 315 335"
                fill="none"
                stroke="#60A5FA"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />

              {/* Neural Synapse Nodes (Right) */}
              <circle cx="405" cy="140" r="5" fill="#38BDF8" filter="url(#glowFilter)" />
              <circle cx="450" cy="225" r="5.5" fill="#A855F7" filter="url(#glowFilter)" />
              <circle cx="385" cy="265" r="5" fill="#38BDF8" filter="url(#glowFilter)" />
              <circle cx="430" cy="320" r="4.5" fill="#EC4899" filter="url(#glowFilter)" />
              <circle cx="345" cy="330" r="5" fill="#38BDF8" filter="url(#glowFilter)" />

              {/* Inter-node Synapse Lines */}
              <line x1="405" y1="140" x2="450" y2="225" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.65" />
              <line x1="450" y1="225" x2="385" y2="265" stroke="#DBEAFE" strokeWidth="1.5" opacity="0.65" />
              <line x1="385" y1="265" x2="345" y2="330" stroke="#DBEAFE" strokeWidth="1.5" strokeDasharray="4 4" opacity="0.65" />
            </g>

            {/* Corpus Callosum Central Neural Bridge */}
            <g id="corpus-callosum">
              <path
                d="M 285 170 Q 300 160 315 170 Q 315 320 300 335 Q 285 320 285 170 Z"
                fill="url(#synapseGlow)"
                opacity="0.85"
                filter="url(#glowFilter)"
              />
              <line x1="300" y1="175" x2="300" y2="325" stroke="#FFFFFF" strokeWidth="2" strokeDasharray="3 3" />
            </g>
          </svg>
        </div>

        {/* Orbiting 3D Floating Chip 1: Top Left */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-6 left-6 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-ink-900/95 border border-ink-100 dark:border-surface-darkBorder shadow-soft-lg backdrop-blur-md"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-400 font-semibold">
              INDEXING STATUS
            </div>
            <div className="text-xs font-heading font-extrabold text-ink dark:text-white">
              Self-Updating Graph
            </div>
          </div>
        </motion.div>

        {/* Orbiting 3D Floating Chip 2: Bottom Right */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute bottom-6 right-6 hidden sm:flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-white/95 dark:bg-ink-900/95 border border-ink-100 dark:border-surface-darkBorder shadow-soft-lg backdrop-blur-md"
        >
          <div className="w-7 h-7 rounded-lg bg-brain-100 dark:bg-brain-950/80 text-brain-600 dark:text-brain-400 flex items-center justify-center shrink-0">
            <Shield className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-ink-400 font-semibold">
              SECURITY PROTOCOL
            </div>
            <div className="text-xs font-heading font-extrabold text-ink dark:text-white">
              Zero-Trust ACL Active
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Department Neural Tabs */}
      <div className="px-4 py-3 bg-ink-50/80 dark:bg-ink-950/80 border-t border-ink-100 dark:border-surface-darkBorder flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar">
        {DEPARTMENTS.map((dept) => {
          const isActive = dept.id === activeDeptId;
          return (
            <button
              key={dept.id}
              onClick={() => {
                setActiveDeptId(dept.id);
                setSelectedSource(null);
              }}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-gradient-to-r from-brain-600 to-electric-600 text-white shadow-soft shadow-brain-600/30'
                  : 'bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-300 border border-ink-200/60 dark:border-surface-darkBorder hover:bg-brain-50 dark:hover:bg-ink-800'
              }`}
            >
              <Zap className={`w-3 h-3 ${isActive ? 'text-amber-300' : 'text-brain-500'}`} />
              <span>{dept.label}</span>
            </button>
          );
        })}
      </div>

      {/* Real-Time Neural Query & Citations Drawer */}
      <div className="p-6 bg-white dark:bg-ink-900 border-t border-ink-100 dark:border-surface-darkBorder space-y-4">
        {/* Department Name Indicator */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brain-100 dark:bg-brain-900 text-brain-600 dark:text-brain-400 flex items-center justify-center text-xs font-bold font-mono">
              §
            </div>
            <div>
              <span className="text-xs font-heading font-bold text-ink dark:text-white">
                {activeDept.name}
              </span>
              <span className="text-[10px] text-ink-400 ml-2 font-mono">
                [Verified Index]
              </span>
            </div>
          </div>
          <span className="text-[11px] font-mono text-emerald-600 dark:text-emerald-400 font-semibold bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-200 dark:border-emerald-800">
            99% Semantic Match
          </span>
        </div>

        {/* User Question */}
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-ink-100 dark:bg-ink-800 text-ink-700 dark:text-ink-300 flex items-center justify-center shrink-0 border border-ink-200 text-xs">
            <User className="w-3.5 h-3.5" />
          </div>
          <div className="bg-ink-50 dark:bg-ink-950 border border-ink-200/60 dark:border-surface-darkBorder rounded-2xl rounded-tl-sm px-4 py-2.5 text-xs sm:text-sm font-medium text-ink dark:text-white flex-1">
            {activeDept.question}
          </div>
        </div>

        {/* Verified Answer with Sourced Highlighting */}
        <div className="flex items-start gap-3">
          <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-brain-600 via-purple-600 to-electric-600 text-white flex items-center justify-center shrink-0 shadow-soft text-xs">
            <Sparkles className="w-3.5 h-3.5" />
          </div>
          <div className="bg-gradient-to-b from-white to-brain-50/20 dark:from-ink-900 dark:to-ink-950 border border-brain-100 dark:border-brain-900/60 rounded-2xl rounded-tl-sm p-4 text-xs sm:text-sm text-ink-900 dark:text-ink-100 leading-relaxed flex-1 space-y-3 shadow-soft-sm">
            <div>
              {activeDept.answer.split(activeDept.highlight).map((part, i, arr) => (
                <React.Fragment key={i}>
                  {part}
                  {i < arr.length - 1 && (
                    <span className="font-semibold text-brain-600 dark:text-brain-400 bg-brain-50 dark:bg-brain-950/60 px-1 py-0.5 rounded border border-brain-200/60">
                      {activeDept.highlight}
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Sourced Document Chips */}
            <div className="pt-2 border-t border-ink-100 dark:border-surface-darkBorder flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-ink-400 font-semibold flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                Verified Sources:
              </span>
              {activeDept.sources.map((chip) => (
                <button
                  key={chip.name}
                  type="button"
                  onClick={() =>
                    setSelectedSource(selectedSource === chip.name ? null : chip.name)
                  }
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    selectedSource === chip.name
                      ? 'bg-brain-600 text-white shadow-soft'
                      : 'bg-white dark:bg-ink-800 text-ink-800 dark:text-ink-200 border border-ink-200/80 dark:border-surface-darkBorder hover:border-brain-400 hover:text-brain-600'
                  }`}
                >
                  <FileText className="w-3 h-3 text-brain-500" />
                  <span className="font-semibold">{chip.name}</span>
                  <span className="opacity-70 text-[10px] bg-black/5 dark:bg-white/10 px-1 py-0.2 rounded">
                    {chip.page}
                  </span>
                  <ExternalLink className="w-2.5 h-2.5 opacity-60" />
                </button>
              ))}
            </div>

            {/* Source Document Excerpt Drawer */}
            <AnimatePresence>
              {selectedSource && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="p-2.5 bg-brain-50/80 dark:bg-brain-950/60 rounded-xl border border-brain-200/80 dark:border-brain-800 text-xs text-brain-900 dark:text-brain-200"
                >
                  <strong>Verified citation snippet from {selectedSource}:</strong> "Eligible hardware allowance resets January 1st annually. All queries strictly respect user access boundaries under SOC 2 Type II."
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
};
