# Decisions Log

This document records all architectural, technical, design, and content decisions throughout the project lifecycle.

---

## Log Format

Each decision entry follows this structure:
- **Decision ID:** Sequential reference identifier (e.g., `DEC-001`).
- **Date:** Date of decision or proposal (`YYYY-MM-DD`).
- **Decision:** Concise summary of what was decided or proposed.
- **Status:** `Confirmed` | `Proposed` | `Rejected` | `Superseded`.
- **Context & Rationale:** The underlying justification, requirements, or trade-offs considered.

---

## Chronological Log

### 2026-11-30

#### DEC-001: Central Documentation as Single Source of Truth
- **Status:** `Confirmed`
- **Context & Rationale:** To prevent reliance on fleeting chat context and avoid unverified assumptions, a dedicated `project-docs/` repository was established before commencing development.

#### DEC-002: Project Scope & Authentic Content Preservation
- **Status:** `Confirmed`
- **Context & Rationale:** The project is a complete redesign and redevelopment of S.S.D.P.C. Girls P.G. College (Roorkee, established 1966). All institutional facts must be authentically preserved from [ssdpcroorkee.org](https://ssdpcroorkee.org/) with zero fabrication of statistics, faculty, or achievements.

#### DEC-003: Core Frontend Technology Stack Selection
- **Status:** `Confirmed`
- **Context & Rationale:** Selected Astro as the primary web framework for performance and static-first architecture, React for selective interactive islands, TypeScript for type safety, Tailwind CSS for styling, and GSAP/ScrollTrigger for high-performance animation.

#### DEC-004: Frontend-First Scope for Initial Phase
- **Status:** `Confirmed`
- **Context & Rationale:** Initial phase will focus strictly on frontend presentation, performance, and accessibility. Custom backend servers, databases, and user authentication are out of scope for Phase 1, though the frontend architecture must remain integration-ready.

#### DEC-005: Brand Accent Color
- **Status:** `Confirmed`
- **Context & Rationale:** Hex `#F48535` confirmed as the mandatory brand accent color, derived directly from the institutional logo. It must be used strategically as an accent rather than a dominant global background.

#### DEC-006: Supporting Color Palette
- **Status:** `Confirmed` (Approved 2026-11-30)
- **Context & Rationale:** Formally approved supporting palette: Warm Ivory (`#F7F4EE`), Pure White (`#FFFFFF`), Deep Charcoal (`#171717`), Dark Surface (`#30302E`), Warm Sand (`#E8E1D7`), Body Text (`#45413D`), and Muted Text (`#77716A`). Used alongside mandatory Brand Accent (`#F48535`) under strict WCAG AA contrast rules.

#### DEC-007: Typography Pairing Selection
- **Status:** `Confirmed` (Approved 2026-11-30)
- **Context & Rationale:** Formally approved typography pairing: DM Serif Display for headlines and editorial titles, paired with Manrope for body text, navigation, buttons, labels, and UI elements.

#### DEC-008: Motion Standards & Zero Scroll-Jacking
- **Status:** `Confirmed`
- **Context & Rationale:** Animations must be purposeful, mobile-friendly, respect `prefers-reduced-motion`, and strictly avoid scroll-jacking or overriding natural browser scrolling.

#### DEC-009: Lenis Smooth Scrolling Adoption
- **Status:** `Proposed`
- **Context & Rationale:** Proposed as an optional smooth scroll enhancement, strictly subject to multi-device testing and explicit approval to ensure no performance degradation or scroll-jacking behavior.

#### DEC-010: Static Hosting Platform Selection
- **Status:** `Proposed`
- **Context & Rationale:** Vercel and Netlify identified as prospective hosting solutions for static edge delivery and CI/CD. Final vendor selection remains pending approval.

#### DEC-011: Component Framework Partitioning (Astro vs React)
- **Status:** `Confirmed`
- **Context & Rationale:** Astro components (`.astro`) are mandatory default for all layouts, pages, static content, and typography. React (`.tsx`) is reserved strictly for stateful interactive islands (search/filtering, modals, complex forms) using explicit client directives (`client:load`, `client:visible`, `client:idle`). Full-page React conversions are prohibited.

#### DEC-012: Styling Boundary & Utility Discipline
- **Status:** `Confirmed`
- **Context & Rationale:** Tailwind CSS confirmed as primary styling utility. Custom CSS is strictly permitted for complex keyframes, editorial visual masks, or specialized effects where utilities are impractical. Bootstrap and competing utility frameworks are prohibited.

#### DEC-013: Iconography Standard
- **Status:** `Confirmed`
- **Context & Rationale:** Lucide (`lucide-astro` / `lucide-react`) confirmed as the project-wide SVG icon standard for clean, consistent interface indicators. Emojis for UI actions and duplicate icon packs are prohibited.

#### DEC-014: Structured Content & Schema Validation
- **Status:** `Confirmed`
- **Context & Rationale:** Repeatable institutional content (programs, faculty profiles, notices) will be managed via Astro Content Collections with TypeScript/Zod schemas, ensuring build-time data validation and future CMS integration readiness.

#### DEC-015: URL Preservation & 301 Permanent Redirect Policy
- **Status:** `Confirmed`
- **Context & Rationale:** Existing URLs from ssdpcroorkee.org will be preserved wherever possible. Any modernized routes will have explicit 301 permanent redirects mapped to protect search rankings and bookmarks.

#### DEC-016: Overall Design Philosophy Definition
- **Status:** `Confirmed`
- **Context & Rationale:** Adopted hybrid triadic direction: Academic Editorial × Modern Institutional × Selective Cinematic Design to establish scholarly prestige, trust, and engaging visual moments.

#### DEC-017: Mixed Light + Dark Theme Architecture
- **Status:** `Confirmed`
- **Context & Rationale:** Mixed canvas confirmed: Warm Ivory (`#F7F4EE`) and Pure White (`#FFFFFF`) for primary reading surfaces ($70\text{--}80\%$ of content) paired with Deep Charcoal (`#171717`) for cinematic heroes, milestone statements, and footer.

#### DEC-018: Accessible Contrast Mandate for Brand Orange
- **Status:** `Confirmed`
- **Context & Rationale:** White text on `#F48535` fails WCAG AA ($2.8:1$). Dark Charcoal (`#171717`) bold text is mandatory for solid orange button fills ($6.4:1$, passing AAA/AA).

#### DEC-019: Authentic Institutional Photography Mandate
- **Status:** `Confirmed`
- **Context & Rationale:** Strictly genuine campus and institutional photography; zero fabricated AI or stock images depicting fake college facilities or faculty.

#### DEC-020: Rejection of Generic AI & Visual Cliché Antipatterns
- **Status:** `Confirmed`
- **Context & Rationale:** Prohibited neon edges, glowing glassmorphism, multi-color rainbow gradients, repetitive card grids, and oversized pill buttons across the website.

#### DEC-021: Institutional Emblem Asset Inspection & Status
- **Status:** `Superseded by DEC-022`
- **Context & Rationale:** Existing website assets were verified as low-resolution raster files. Project leadership confirmed that all original, high-resolution source assets will be provided directly.

#### DEC-022: Official Direct Asset Provision Protocol
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** To guarantee pristine visual quality, sharp Retina rendering, and avoid compression degradation, no media assets (logos, emblems, preheaders, photos) will be extracted from the live website. All original source assets will be provided directly by project leadership.

#### DEC-023: Project Architecture Initialization & Dependency Installation
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Initialized Astro with strict TypeScript configuration. Installed confirmed packages: `@astrojs/react` with React 19, `@tailwindcss/vite` and `tailwindcss` v4 with approved design tokens (`#F48535`, `#F7F4EE`, `#171717`, `#30302E`, `#E8E1D7`, `#45413D`, `#77716A`), `gsap` for animations, and `@lucide/astro` + `lucide-react` for iconography. Verified via `astro check` (0 errors, 0 warnings) and production static compilation via `astro build`.

#### DEC-024: Top Bar & Institutional Preheader Implementation
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Implemented `TopBar.astro` featuring institutional email (`ssd.degree@gmail.com`), accessible social links (Facebook, Instagram), and the "Online Samarth Admissions" external CTA link (`https://ukadmission.samarth.ac.in/`) using approved brand orange `#F48535` and `#171717` bold text for WCAG AA contrast. Implemented `Preheader.astro` utilizing Astro's `<Image />` component with the client-provided $1280 \times 120\text{px}$ header banner to achieve automated WebP optimization and zero Cumulative Layout Shift (CLS). Composed in `Header.astro`.

#### DEC-025: Primary Navigation Bar Implementation
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Implemented `Navbar.astro` with the mandatory brand orange background (`#F48535` matching `RGB(244, 133, 53)` from the user-provided reference image) and accessible dark charcoal (`#171717`) bold text. All 10 navigation buttons were created in exact visual order: `Home`, `About Us ⌵`, `NAAC | IQAC ⌵`, `Administration ⌵`, `People ⌵`, `Academics ⌵`, `Facilities ⌵`, `Activities ⌵`, `Photo Gallery ⌵`, and `Publications ⌵`. Includes accessible desktop dropdown panels, keyboard focus trap/escape handling, and an expandable mobile navigation drawer. Data modeled centrally in `src/data/navigation.ts`.

#### DEC-026: Full-Bleed Panoramic Hero Slider Implementation (Option 3)
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Implemented `HeroSlider.astro` directly beneath the navigation bar showcasing the 5 authentic campus photographs (`DSC_0313.JPG`, `DSC_0385.JPG`, `DSC_0429.JPG`, `DSC_0509.JPG`, `DSC_0543.JPG`). Adopted Option 3 (Full-Bleed Panoramic Showcase) ensuring 95%+ of the image area remains natural, bright, and unobstructed without heavy darkening tints. Features hover-revealed circular navigation arrows, expanding dash indicators, 5-second auto-rotation with hover/focus pause, mobile touch swipe support, keyboard arrow controls, and `prefers-reduced-motion` safety.

#### DEC-027: About College Editorial Section Implementation
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Implemented `AboutOverview.astro` directly beneath the panoramic hero slider with all 3 interconnected stages: (1) Landmark milestone strip (1940, 1966, UGC 2(f) & 12(B), Arts/Sci/PG expansion), (2) Asymmetrical editorial split stage featuring authentic institutional copy, UGC statutory highlight box, and a dual-image composition (`DSC_0313.JPG` and `DSC_0509.JPG`) powered by GSAP ScrollTrigger slow-down parallax, (3) Three interactive "Pillars of Excellence" bento cards with hover elevation and brand accent transitions. Complete factual authenticity preserved.

#### DEC-028: Top Bar Palette Alignment & Animation Rendering Safeguard
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Updated `TopBar.astro` background color to `#F48535` (Mandatory Brand Orange) to harmonize with the primary navigation bar. To ensure high legibility and full compliance with WCAG AA/AAA standards ($6.4:1$ contrast ratio), the email address text and icons are rendered in Deep Charcoal (`#171717`), social icons (Facebook, Instagram) are housed in high-contrast solid charcoal circular badges with white glyphs, and the "Online Samarth Admissions" link is styled as a distinctive charcoal pill button with an active orange pulsing beacon. Furthermore, eliminated initial `opacity: 0` hiding on `milestone-card` and `pillar-card` components to guarantee that all cards remain 100% visible immediately on load, preventing any blank viewport gaps.

#### DEC-029: Milestone Strip Animation - Option 1: Golden Heritage Thread
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Implemented Option 1 ("The Golden Heritage Thread") on the 4 milestone cards in `AboutOverview.astro`. Features: (1) A horizontal glowing Brand Orange timeline thread that expands across behind the cards as the user scrolls into view, (2) A 3D lift entrance for the cards (`translateY: 32px` with a 6-degree rotational tilt settling to 0) with default `opacity: 1` preserving immediate visibility, (3) A rolling digital counter ticker that smoothly counts up to target years (`1940`, `1966`), (4) Radiant beacon pulse dots on each milestone, (5) Shimmer light sweep and expanding bottom accent line on hover. Full static fallback and `prefers-reduced-motion` compliance.

#### DEC-030: Top-to-Bottom Directional Timeline Motion
- **Status:** `Confirmed` (2026-11-30)
- **Context & Rationale:** Updated the milestone timeline drawing motion from horizontal (left-to-right) to vertical (top-to-bottom) based on user preference to match the downward user scrolling direction. Implemented: (1) A central vertical heritage spine descending directly from the hero slider above, drawing downward from top to bottom (`height: 0% -> 100%`) with an illuminated beacon node, (2) Dedicated vertical timeline beams along the left boundary of each milestone card drawing smoothly from top to bottom (`origin-top`), (3) Cascading downward settling motion for the cards (`y: -18 -> 0`), (4) Rolling digital counter ticker preserved for milestone years (`1940`, `1966`).

#### DEC-031: Institutional Footer Architecture & Visitor Counter Integration
- **Status:** `Confirmed` (2026-12-01)
- **Context & Rationale:** Implemented `src/components/layout/Footer.astro` backed by structured data in `src/data/footer.ts`. Includes: (1) NAAC Accreditation highlight badge (`NAAC - Grade B++ (2.77)`) with hover sheen, (2) Full Roorkee campus postal address, clickable `tel:` landlines (`+91-1332 – 262705`, `263149`, `+91-1332 – 269434`), and clickable `mailto:ssd.degree@gmail.com`, (3) All 8 statutory Quick Links (`DHE UTTARAKHAND`, `UGC`, `HNBGU`, `NAAC`, `UKGOV`, `SCHOLARSHIP`, `RTI UTTARAKHAND`, `AADHAR CARD`) with `rel="noopener noreferrer"` and hover slide indicators, (4) Modernized 6-digit mechanical odometer visitor counter honoring the verified legacy baseline (`042726` / `Total Users : 42726`) with session persistence and GSAP scroll roll-up animation, (5) Responsive embedded Google Map with lazy loading, (6) Exact Hindi copyright notice rendered with `Noto Sans Devanagari` font support and external attribution link to `FSIR Roorkee` (`https://fsir.in`), plus a smooth back-to-top button.

#### DEC-032: Admin-Ready Spotlight & Announcements Hub Placement & Dual-State Design
- **Status:** `Confirmed` (2026-12-01)
- **Context & Rationale:** Placed `src/components/sections/NoticeHub.astro` directly beneath `HeroSlider` (above `AboutOverview`) as the top homepage priority so students, parents, and staff see urgent departmental updates immediately. Backed by a strongly typed Admin-ready schema in `src/data/announcements.ts` (`NoticeItem`, `spotlightItems`, `newsItems`), rendering a zero-fabrication empty state during Phase 1 (`No spotlight items available.` / `No news or announcements available.`) while automatically switching to a live chronological feed (date pills, department tags, `NEW` badges, `Pin` markers, and PDF/link actions) as soon as the future Admin Panel populates items. Includes safe GSAP scroll entrance (`opacity: 1` preserved) and breathing icon float with `prefers-reduced-motion` support.

#### DEC-033: Top Bar Institutional Phone Numbers Added
- **Status:** `Confirmed` (2026-12-01)
- **Context & Rationale:** Added clickable `tel:` phone links (`+91-1332 – 262705` and `+91-1332 – 269434`) to `TopBar.astro` alongside `ssd.degree@gmail.com` in bold Deep Charcoal (`#171717`) for WCAG AA/AAA legibility on the `#F48535` top bar background.

#### DEC-034: Authentic Original Navbar Dropdowns Restored
- **Status:** `Confirmed` (2026-12-01)
- **Context & Rationale:** Replaced all placeholder dropdown items in `src/data/navigation.ts` with the exact verified sub-items extracted from the official college website screenshots across all 9 dropdown menus (`About Us`, `NAAC | IQAC`, `Administration`, `People`, `Academics`, `Facilities`, `Activities`, `Photo Gallery`, `Publications`).
