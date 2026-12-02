# Company Brain — Team Document & Knowledge Search Platform

An animated, responsive marketing landing page for **Company Brain**, built with React 18, TypeScript, Tailwind CSS, and Framer Motion.

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```
Production assets will be emitted to `dist/`.

### 4. Preview the Production Build
```bash
npm run preview
```

---

## 🎨 Tech Stack & Features

- **React 18 + Vite + TypeScript**: Fast development and type safety.
- **Tailwind CSS**: Custom design tokens in `tailwind.config.js` (ink navy `#0B1020`, brain violet `#7C3AED`, electric blue `#3B82F6`, accent pink `#EC4899`, soft surfaces `#F6F7FB`, success green `#22C55E`).
- **Framer Motion**: Smooth scroll reveals (`whileInView`), animated typing mockup, mega-menu transitions, tab switches, and FAQ accordion.
- **Lucide React**: Clean SVG icons with a tree-shaken registry.
- **Theme Support**: Default Light mode with seamless Dark mode toggle stored in React state.
- **Typography**: Google Fonts ("Plus Jakarta Sans" for confident headings + "Inter" for clean body copy).
- **Responsive & Accessible**: Optimized for mobile (360px) to ultra-wide (1920px), ARIA landmarks, keyboard navigable tabs, and `prefers-reduced-motion` compliance.

---

## 📁 File Structure

```text
Company Brain/
├── index.html                           # HTML template with Google Fonts & brain favicon
├── package.json                         # Project scripts and dependencies
├── postcss.config.js                    # PostCSS configuration
├── tailwind.config.js                   # Tailwind theme tokens, colors, keyframes
├── tsconfig.json                        # TypeScript compiler options
├── vite.config.ts                       # Vite bundler configuration
├── src/
│   ├── main.tsx                         # React entrypoint
│   ├── App.tsx                          # App container organizing 15 sections in order
│   ├── index.css                        # Tailwind base styles and smooth scrolling
│   ├── context/
│   │   └── ThemeContext.tsx             # Light/Dark mode state management
│   ├── data/
│   │   ├── config.ts                    # Global links (DEMO_URL, LOGIN_URL, TOUR_URL)
│   │   ├── navigation.ts                # Mega-menus and mobile drawer links
│   │   └── content.ts                   # All page copy, benefits, FAQs, stats, testimonials
│   ├── components/
│   │   ├── ScrollProgress.tsx           # Top scroll-progress gradient bar
│   │   ├── ui/
│   │   │   ├── Badge.tsx                # Pill badges with color variants
│   │   │   ├── BrainLogo.tsx            # SVG brain mark & Company Brain wordmark
│   │   │   ├── Button.tsx               # Primary, secondary, and ghost buttons with motion
│   │   │   ├── Container.tsx            # Responsive layout wrapper
│   │   │   ├── DynamicIcon.tsx          # Lucide icon mapper
│   │   │   └── SectionHeading.tsx       # Standardized section headings with highlights
│   │   └── sections/
│   │       ├── AnnouncementBar.tsx      # 1. Dismissible top news banner
│   │       ├── Navbar.tsx               # 2. Sticky glass bar with mega-menus & drawer
│   │       ├── Hero.tsx                 # 3. Hero with self-typing interactive chat mockup
│   │       ├── TrustStrip.tsx           # 4. Infinite marquee of placeholder logos
│   │       ├── WhyBrain.tsx             # 5. 4 benefit cards (2x2) with illustrated SVGs
│   │       ├── FeatureTabs.tsx          # 6. 6 tabs with unique visual mockups
│   │       ├── AISection.tsx            # 7. Answers, Acts & Anticipates cards with hover glow
│   │       ├── Integrations.tsx         # 8. 12 generic ecosystem integration cards
│   │       ├── StatsAndProof.tsx        # 9. 4 animated counters triggered on view
│   │       ├── Testimonials.tsx         # 10. Customer quote carousel with controls
│   │       ├── UseCases.tsx             # 11. 4 persona cards (HR, Support, Ops, Leaders)
│   │       ├── Pricing.tsx              # 12. Transparent 3-tier pricing table (#pricing)
│   │       ├── FAQ.tsx                  # 13. 6-item animated accordion
│   │       ├── BookDemo.tsx             # 14. Interactive 15-min demo booking scheduler (#book-demo)
│   │       ├── FinalCTA.tsx             # 15. High-impact gradient conversion banner
│   │       ├── Footer.tsx               # 16. 5-column footer with newsletter & credits
│   │       └── CookieBanner.tsx         # 17. Dismissible privacy & cookie banner
```

---

## 🛠️ Placeholder Items To Replace for Production

When preparing this project for production deployment, review and replace these placeholder items:

1. **CTA Links (`src/data/config.ts`)**:
   - `DEMO_URL`: Replace with your calendar or booking flow (e.g. Calendly / HubSpot link).
   - `LOGIN_URL`: Replace with your application authentication endpoint.
   - `TOUR_URL`: Replace with your interactive product demo or video link.
2. **Logo and Wordmark (`src/components/ui/BrainLogo.tsx` / `src/data/config.ts`)**:
   - Update `PRODUCT_NAME` or replace the SVG brain mark with your company's official SVG vector brand assets.
3. **Customer Testimonials (`src/data/content.ts` -> `TESTIMONIALS_LIST`)**:
   - Currently includes generic role placeholders (e.g., "Operations Director, Global Logistics Organization").
   - Replace with verified customer names, company logos, photos, and quotes.
4. **Benchmark Numbers & Stats (`src/data/content.ts` -> `STATS_LIST`)**:
   - Adjust latency, citation accuracy, and integration numbers according to your verified product metrics.
5. **Integration Names & Badges (`src/data/content.ts` -> `INTEGRATIONS_LIST`)**:
   - Generic category labels are used ("Documents", "Chat Systems", "Cloud Drive").
   - Replace with specific partner brand names and official logos once partner agreements are established.
6. **Footer Legal Links (`src/data/content.ts` -> `FOOTER_COLUMNS`)**:
   - Point `Privacy Policy`, `Terms of Service`, and `Security Whitepaper` to your live legal documents.

