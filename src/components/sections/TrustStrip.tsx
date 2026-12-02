import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../ui/Container';

interface LogoTileItem {
  id: string;
  label: string;
  sub: string;
  svg: React.ReactNode;
}

const ALL_LOGOS: LogoTileItem[] = [
  {
    id: 'slack',
    label: 'Slack',
    sub: 'Channels & Threads',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zM6.313 15.165a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313zM8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zM8.834 6.313a2.528 2.528 0 0 1 2.521 2.521 2.528 2.528 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312zM18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zM17.688 8.834a2.528 2.528 0 0 1-2.523 2.521 2.527 2.527 0 0 1-2.52-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.523 2.522v6.312zM15.165 18.956a2.528 2.528 0 0 1 2.523 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.52-2.522v-2.522h2.52zM15.165 17.688a2.527 2.527 0 0 1-2.52-2.523 2.526 2.526 0 0 1 2.52-2.52h6.313A2.527 2.527 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.523h-6.313z" />
      </svg>
    ),
  },
  {
    id: 'notion',
    label: 'Notion',
    sub: 'Docs & Wikis',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.093-.373L17.848 1.97c-.42-.326-.98-.7-2.054-.606L2.966 2.53c-.42.046-.513.326-.373.56zm.56 3.639v13.53c0 .84.42 1.12 1.308 1.073l13.82-.793c.887-.047.98-.606.98-1.213V7.054c0-.606-.233-.886-.84-.84l-14.427.794c-.653.046-.84.28-.84.84zm11.385 1.586c.093.42.047.886-.374.933l-.7.093v8.586c-.56.327-1.12.513-1.633.513-.84 0-1.074-.326-1.68-1.073l-4.107-6.392v6.066l1.213.28c.047.373-.233.746-.653.746l-2.613.14c-.093-.373 0-.746.373-.793l.794-.14V10.18c0-.42-.14-.606-.607-.606l-.793-.094c-.047-.42.233-.793.653-.793l2.846-.187c.794 0 1.214.28 1.634.933l4.06 6.346v-5.74l-.98-.186c-.046-.373.234-.793.654-.793z" />
      </svg>
    ),
  },
  {
    id: 'gdrive',
    label: 'Google Drive',
    sub: 'Cloud Storage',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12.01 1.995a2.5 2.5 0 0 0-2.165 1.25L.866 18.995a2.5 2.5 0 0 0 2.165 3.75h7.979l5.98-10.358-4.98-8.642zM14.02 12.387l-5.98 10.358h13.094a2.5 2.5 0 0 0 2.165-3.75L17.32 8.637zM14.99 2.015l5.98 10.358h-.02l-4.99-8.642-1.99-3.45a2.5 2.5 0 0 0-2.165-1.25H9.845l2.98 5.166 2.165-2.182z" />
      </svg>
    ),
  },
  {
    id: 'm365',
    label: 'Microsoft 365',
    sub: 'SharePoint & Docs',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M1 1h10v10H1zM13 1h10v10H13zM1 13h10v10H1zM13 13h10v10H13z" />
      </svg>
    ),
  },
  {
    id: 'github',
    label: 'GitHub',
    sub: 'Code & Runbooks',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
      </svg>
    ),
  },
  {
    id: 'linear',
    label: 'Linear',
    sub: 'Product Issues',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M3.04 13.916a9.055 9.055 0 0 1 .53-4.103L14.184 20.43a9.055 9.055 0 0 1-4.103.53 8.955 8.955 0 0 1-7.04-7.043zm.74-6.027A8.964 8.964 0 0 1 7.89 3.78l12.33 12.33a8.964 8.964 0 0 1-4.11 4.11L3.78 7.89zm6.303-4.11a9.055 9.055 0 0 1 4.103-.53 8.955 8.955 0 0 1 7.043 7.042c.07 1.38-.11 2.76-.53 4.103L10.083 3.78zM1.94 18.06A11.02 11.02 0 0 0 12 24c6.075 0 11-4.925 11-11S18.075 2 12 2a11.02 11.02 0 0 0-6.06 1.94l12.12 12.12a8.96 8.96 0 0 1-2 2L1.94 18.06z" />
      </svg>
    ),
  },
  {
    id: 'figma',
    label: 'Figma',
    sub: 'Design Specs',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M8 24c2.208 0 4-1.792 4-4v-4H8c-2.208 0-4 1.792-4 4s1.792 4 4 4zM4 12c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4zm0-8c0-2.208 1.792-4 4-4h4v8H8c-2.208 0-4-1.792-4-4zm8-4h4c2.208 0 4 1.792 4 4s-1.792 4-4 4h-4V0zm0 8h4c2.208 0 4 1.792 4 4s-1.792 4-4 4c-2.208 0-4-1.792-4-4V8z" />
      </svg>
    ),
  },
  {
    id: 'jira',
    label: 'Jira',
    sub: 'Agile & Ops',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M11.53 2c0 2.4-1.97 4.35-4.4 4.35H2.8A2.8 2.8 0 0 0 0 9.15v2.8h7.13c2.4 0 4.4-1.95 4.4-4.35V2zm.94 5.57c0 2.4-1.97 4.35-4.4 4.35H3.74A2.8 2.8 0 0 0 .94 14.72v2.8h7.13c2.4 0 4.4-1.95 4.4-4.35V7.57zm.94 5.58c0 2.4-1.97 4.35-4.4 4.35H4.68A2.8 2.8 0 0 0 1.88 20.3v2.8h7.13c2.4 0 4.4-1.95 4.4-4.35v-5.6zM24 14.85h-7.13c-2.4 0-4.4 1.95-4.4 4.35V22h4.33A7.2 7.2 0 0 0 24 14.85z" />
      </svg>
    ),
  },
  {
    id: 'confluence',
    label: 'Confluence',
    sub: 'Knowledge Base',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M1.37 17.58a4.92 4.92 0 0 1 1.76-3.83c1.78-1.42 4.33-1.6 6.35-2.07 1.83-.43 3.47-1.19 4.34-2.85.34-.65.55-1.37.62-2.1.06-.63-.03-1.27-.27-1.85-.45-1.12-1.37-1.95-2.52-2.31A6.68 6.68 0 0 0 9.4 2.2a6.83 6.83 0 0 0-4.04 1.34c-.88.66-1.55 1.54-1.96 2.55L.27 4.85A9.45 9.45 0 0 1 3.03 1.2 9.5 9.5 0 0 1 8.7 0c1.77.02 3.52.48 5.06 1.34 1.57.88 2.82 2.2 3.59 3.79.52 1.09.77 2.3.73 3.51-.06 1.59-.68 3.1-1.74 4.3-1.43 1.62-3.4 2.45-5.46 2.93-1.85.43-3.7.7-5.53 1.15a2.53 2.53 0 0 0-1.82 1.77c-.16.5-.16 1.03 0 1.53.28.84 1.05 1.41 1.94 1.44 1.25.04 2.49-.33 3.5-1.06.63-.45 1.14-1.04 1.5-1.72l2.84 1.45a8.2 8.2 0 0 1-3.32 3.25c-1.68.93-3.6 1.4-5.54 1.34-1.78-.05-3.51-.68-4.9-1.8-1.42-1.15-2.3-2.82-2.47-4.63a7.4 7.4 0 0 1 1.04-4.88z" />
      </svg>
    ),
  },
  {
    id: 'asana',
    label: 'Asana',
    sub: 'Workflows',
    svg: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
        <path d="M18.5 6a5.5 5.5 0 1 1-5.5 5.5A5.5 5.5 0 0 1 18.5 6zM5.5 12a5.5 5.5 0 1 1-5.5 5.5A5.5 5.5 0 0 1 5.5 12zm13 0a5.5 5.5 0 1 1-5.5 5.5A5.5 5.5 0 0 1 18.5 12z" />
      </svg>
    ),
  },
];

const LOGO_TILES_ROW_1 = ALL_LOGOS;
const LOGO_TILES_ROW_2 = [...ALL_LOGOS.slice(5), ...ALL_LOGOS.slice(0, 5)];

const render3DTile = (tile: LogoTileItem, keyPrefix: string, index: number) => (
  <motion.div
    key={`${keyPrefix}-${tile.id}`}
    whileHover={{
      y: -8,
      rotateX: -10,
      rotateY: 12,
      scale: 1.06,
    }}
    transition={{ type: 'spring', stiffness: 320, damping: 18 }}
    style={{ transformPerspective: 900, transformStyle: 'preserve-3d' }}
    className="relative flex items-center gap-3.5 px-5 py-3.5 rounded-2xl bg-gradient-to-b from-white to-ink-50/90 dark:from-surface-darkCard dark:to-ink-950/95 border border-ink-200/90 dark:border-surface-darkBorder shadow-[0_14px_26px_-10px_rgba(22,54,93,0.18),0_4px_0_0_rgba(22,54,93,0.10),inset_0_1px_0_0_rgba(255,255,255,0.9)] dark:shadow-[0_14px_26px_-10px_rgba(0,0,0,0.55),0_4px_0_0_rgba(15,30,51,0.9)] shrink-0 select-none group cursor-pointer overflow-hidden"
  >
    {/* Hover Shimmer Sweep */}
    <span className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 ease-out bg-gradient-to-r from-transparent via-white/50 dark:via-white/10 to-transparent" />

    {/* Floating 3D Extruded Icon Cube — visibly spins & bounces on hover */}
    <motion.div
      animate={{ y: [0, -3, 0], rotateZ: [0, 2, 0] }}
      transition={{
        duration: 3.4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: (index % 5) * 0.4,
      }}
      className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-brain-600 via-brain-500 to-electric-600 text-white flex items-center justify-center shadow-[0_8px_16px_-4px_rgba(22,54,93,0.45),0_3px_0_0_rgba(17,43,75,0.85),inset_0_1px_1px_rgba(255,255,255,0.45)] border border-white/20 shrink-0 transition-transform duration-500 ease-out group-hover:rotate-[360deg] group-hover:scale-110"
    >
      {tile.svg}
    </motion.div>

    <div className="flex flex-col relative z-10">
      <span className="text-sm font-bold text-ink dark:text-white tracking-tight leading-tight group-hover:text-brain-600 dark:group-hover:text-brain-300 transition-colors">
        {tile.label}
      </span>
      <span className="text-[10.5px] text-ink-500 dark:text-ink-400 font-medium leading-tight mt-0.5">
        {tile.sub}
      </span>
    </div>
  </motion.div>
);

export const TrustStrip: React.FC = () => {
  return (
    <section className="py-12 sm:py-14 border-y border-ink-100 dark:border-surface-darkBorder/80 bg-ink-50/50 dark:bg-ink-950/40 overflow-hidden">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <p className="text-xs sm:text-sm font-semibold tracking-wider text-ink-800/60 dark:text-ink-400 uppercase">
            Built for teams that run on knowledge
          </p>
        </motion.div>
      </Container>

      {/* Dual Opposing 3D Perspective Marquee Stage (Full-width seamless across 320px to 4K) */}
      <div
        className="relative w-full space-y-4 overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_48px,_black_calc(100%-48px),transparent_100%)] sm:[mask-image:_linear-gradient(to_right,transparent_0,_black_96px,_black_calc(100%-96px),transparent_100%)]"
        style={{ perspective: '1200px' }}
      >
        {/* Row 1: Moving Left */}
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused] gap-4 sm:gap-5 py-2">
          {LOGO_TILES_ROW_1.map((tile, i) => render3DTile(tile, 'r1-a', i))}
          {LOGO_TILES_ROW_1.map((tile, i) => render3DTile(tile, 'r1-b', i))}
        </div>

        {/* Row 2: Moving Right */}
        <div className="flex w-max animate-marquee-reverse hover:[animation-play-state:paused] gap-4 sm:gap-5 py-2">
          {LOGO_TILES_ROW_2.map((tile, i) => render3DTile(tile, 'r2-a', i))}
          {LOGO_TILES_ROW_2.map((tile, i) => render3DTile(tile, 'r2-b', i))}
        </div>
      </div>
    </section>
  );
};
