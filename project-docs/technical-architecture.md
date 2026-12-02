# Technical Architecture & Technology Stack Reference

This document serves as the authoritative technical architecture reference for the **S.S.D.P.C. Girls P.G. College** website redevelopment project. It defines the complete technology stack, component responsibilities, integration flows, build and runtime behaviors, rendering strategies, folder architecture, and engineering constraints.

---

## 1. Technical Overview

The website is architected as a **content-centric, static-first web application** utilizing Astro's modern **Islands Architecture** (`Astro + React + TypeScript + Tailwind CSS + GSAP`).

### Core Architectural Decisions
- **Static Site Generation (SSG) by Default:** All content, academic pages, faculty directories, and institutional information are pre-rendered into pure, static HTML at build time.
- **Zero Client JavaScript Baseline:** Standard institutional pages ship zero bytes of framework JavaScript to the browser, maximizing load speed, SEO visibility, and accessibility.
- **Selective React Islands:** React is integrated solely for complex, stateful, client-side interactive components (e.g., dynamic search/filter interfaces, interactive forms, dynamic drawers).
- **Decoupled Animation Engine:** Motion is driven by GSAP and ScrollTrigger, completely decoupled from DOM-heavy runtime frameworks to guarantee high performance (60fps) without blocking content access.
- **Frontend-First Scope:** Phase 1 delivers a production-grade frontend without an active backend server, database, or authentication system. The content layer is structured to be integration-ready for a future Headless CMS or backend service.

---

## 2. Confirmed Technology Stack

| Technology | Role | Classification | Version / Tier |
| :--- | :--- | :--- | :--- |
| **Astro** | Primary Web Framework & SSG Engine | **Mandatory / Confirmed** | Latest Stable (v4.x / v5.x) |
| **TypeScript** | Type-Safe Language & Data Schema Typing | **Mandatory / Confirmed** | Strict Mode |
| **React** | Selective Interactive UI Islands | **Selective / Confirmed** | Latest Stable (v18.x / v19.x) |
| **Tailwind CSS** | Utility-First Styling System & Design Tokens | **Mandatory / Confirmed** | Latest Stable |
| **GSAP** | Core High-Performance Motion Engine | **Mandatory / Confirmed** | Standard Web NPM |
| **GSAP ScrollTrigger** | Viewport-Driven Scroll Interaction Engine | **Mandatory / Confirmed** | Official Plugin |
| **Lucide Icons** | SVG Interface & Action Iconography | **Mandatory / Confirmed** | `lucide-astro` / `lucide-react` |
| **Lenis** | Smooth Scrolling Engine | **Optional / Pending Decision** | Awaiting evaluation |

---

## 3. Individual Technology Responsibilities

### A. Astro — Primary Web Framework
- **What it is:** A modern web framework engineered specifically for content-focused websites, pioneering the Islands Architecture and static-first delivery.
- **Why we are using it:** Traditional single-page application (SPA) frameworks force users to download large JavaScript bundles before displaying plain text. Astro solves this by generating static HTML pages at build time, resulting in near-instant load speeds, superior Core Web Vitals, and effortless search engine crawling.
- **What problem it solves in this project:** Prevents bloated client-side JavaScript bundles on an educational website that is $90\%$ static information (curricula, institutional history, notices, faculty rosters).
- **Where and how it will be used:**
  - Serves as the backbone of the entire project.
  - Controls file-based routing (`src/pages/`).
  - Manages shared layouts (`src/layouts/`), base HTML headers, and metadata injection.
  - Renders all static content components (`.astro` files) for headers, footers, course grids, and information sections.
  - Orchestrates image optimization and asset bundling.
- **Integration with other technologies:** Hosts Tailwind CSS utilities, compiles TypeScript natively, wraps and hydrates selective React components via client directives, and injects GSAP script tags.
- **Classification:** **Mandatory / Confirmed.**
- **Important limitations & considerations:** Astro components render strictly on the server/build time. They cannot listen to browser state or DOM events directly without client-side `<script>` tags or hydrated framework islands.

### B. TypeScript — Programming Language
- **What it is:** A strongly typed superset of JavaScript that compiles down to clean, standardized JavaScript.
- **Why we are using it:** Eliminates runtime type errors, provides compile-time verification of data models, and enforces strict contracts across components and content files.
- **What problem it solves in this project:** Prevents undefined property crashes, broken links, and malformed faculty/course records when managing extensive structured institutional data.
- **Where and how it will be used:**
  - Props definitions for all Astro and React components (`interface Props { ... }`).
  - Schema definitions for structured content collections (`zod` schemas).
  - Utility functions, animation helper libraries, and navigation models.
- **Integration with other technologies:** Native support in Astro, React (`.tsx`), and Tailwind configuration.
- **Classification:** **Mandatory / Confirmed.**
- **Important limitations & considerations:** Avoid overengineering type gymnastics. Types should serve clarity, safety, and maintainability without creating unnecessary abstraction layers.

### C. React — Selective Interactive Components
- **What it is:** A declarative, component-based JavaScript library for building interactive user interfaces with state management.
- **Why we are using it:** Astro is static by default. When an interface element requires complex client-side state, user feedback, or controlled form inputs, React provides a robust, ecosystem-rich solution.
- **What problem it solves in this project:** Manages dynamic client interactions such as live course search filtering, inquiry form validation and submission state, interactive modal dialogs, and dynamic lightboxes.
- **Where and how it will be used:**
  - Used **strictly within selective UI islands** inside `src/components/ui/` or `src/components/interactive/`.
  - Typical island targets: `CourseFilter.tsx`, `InquiryForm.tsx`, `GalleryLightbox.tsx`, `MobileNavDrawer.tsx` (if complex state transitions are required).
- **Astro vs React Component Rules in this Project:**
  - **Astro Components (`.astro`):** Default choice. Zero client JavaScript. Used for all pages, layouts, content cards, hero banners, headers, footers, and static text/grids.
  - **React Components (`.tsx`):** Exception choice. Hydrated only with explicit Astro client directives (`client:visible`, `client:load`, `client:idle`). Never wrap static marketing content inside React.
- **Hydration Directives Strategy:**
  - `client:load`: High-priority interactive elements immediately visible above the fold (e.g., mobile navigation toggle).
  - `client:idle`: Lower priority interactive widgets loaded after the page finishes initial render.
  - `client:visible`: Interactive islands loaded only when scrolled into the browser viewport (e.g., interactive gallery lightbox or admission inquiry form).
- **Classification:** **Selective / Confirmed.**
- **Important limitations & considerations:** Overuse of React islands defeats Astro's performance benefits. Every React island introduced must have a documented interactive justification.

### D. Tailwind CSS — Styling System
- **What it is:** A utility-first CSS framework providing low-level styling primitives directly in component markup.
- **Why we are using it:** Enables rapid, design-system-driven development with zero CSS bloat. Tailwind's build step scans source files and purges all unused classes, shipping an ultra-compact production stylesheet ($< 15\text{KB}$ gzipped).
- **What problem it solves in this project:** Eliminates the maintenance burden of massive, divergent global CSS stylesheets, prevents selector naming conflicts, and enforces consistent spacing, typography, and color tokens.
- **Where and how it will be used:**
  - All responsive layout scaffolding (Flexbox, CSS Grid).
  - Spacing, padding, margin, width, and height constraints.
  - Design token implementation (brand accent `#F48535`, background tones, typography families).
  - Breakpoint-based responsive styling (`sm:`, `md:`, `lg:`, `xl:`).
- **Custom CSS Boundary:**
  - Tailwind is the primary styling tool.
  - Modern custom CSS (`src/styles/custom.css` or scoped `<style>` blocks) is used selectively for complex multi-stage keyframe animations, specialized visual effects (custom masks, fine borders), or complex pseudo-element treatments where utility classes become illegible.
  - Prohibited: Bootstrap, conflicting CSS utility frameworks, or chaotic inline `style=""` attributes.
- **Classification:** **Mandatory / Confirmed.**
- **Important limitations & considerations:** Avoid excessively long, unreadable utility chains for recurring components. Abstract common patterns into reusable Astro components rather than relying on `@apply` antipatterns.

### E. GSAP — Animation Engine
- **What it is:** GreenSock Animation Platform, the industry standard high-performance JavaScript animation library.
- **Why we are using it:** Provides sub-pixel rendering accuracy, flawless timeline sequencing, and superior performance compared to CSS animations or bulky framework animation libraries.
- **What problem it solves in this project:** Enables agency-grade editorial motion: staggered text reveals, layered hero animations, elegant section transitions, and micro-interactions without dropped frames.
- **Where and how it will be used:**
  - Managed centralized animation scripts located in `src/animations/`.
  - Timeline coordination for entrance reveals, page load sequences, and modal transitions.
- **Classification:** **Mandatory / Confirmed.**
- **Important limitations & considerations:** Animate only GPU-accelerated CSS properties (`transform: translate3d/scale/rotate`, `opacity`). Never animate layout properties (`top`, `left`, `margin`, `width`, `height`).

### F. GSAP ScrollTrigger — Scroll-Based Animation
- **What it is:** The official GSAP plugin for binding animation timelines to browser viewport scroll positions.
- **Why we are using it:** Delivers smooth, controlled scroll-driven reveals, milestone number counters, and subtle parallax effects without lag or layout recalculations.
- **What problem it solves in this project:** Replaces fragile `window.onscroll` event listeners and heavy intersection observers with a unified, performant, mobile-aware scroll trigger system.
- **Where and how it will be used:**
  - Section entrance reveals as users scroll down institutional pages.
  - Counter animations for institutional milestones (e.g., "Established 1966").
  - Subtle, restrained image parallax in editorial highlight sections.
- **Implementation & Safety Rules:**
  - **No Scroll-Jacking:** Natural browser scroll physics must remain 100% untouched.
  - **Cleanup Lifecycle:** All ScrollTrigger instances must be killed and refreshed on client page transitions or component unmounts to prevent memory leaks and coordinate drift.
  - **Mobile Degradation:** Disable or simplify complex pinned scroll animations on viewports $< 768px$ to preserve mobile battery and prevent jitter.
  - **Accessibility:** Must listen to `window.matchMedia('(prefers-reduced-motion: reduce)')`. When active, bypass all motion and immediately set properties to their final rendered state.
- **Classification:** **Mandatory / Confirmed.**

### G. Lenis — Optional Smooth Scrolling Engine
- **What it is:** A lightweight, modern smooth scrolling library designed to normalize scroll behavior across different operating systems and input devices.
- **Why it is considered:** Can provide a luxurious, continuous fluid scroll feel that complements high-end editorial and cinematic websites when synchronized with GSAP ScrollTrigger.
- **Why it remains Optional / Pending:**
  - Smooth scroll libraries can easily introduce input lag, interfere with assistive technologies, or conflict with trackpad/mobile momentum gestures if improperly configured.
  - Must undergo empirical testing on Windows, macOS, Android, and iOS before any adoption decision.
- **Integration with GSAP ScrollTrigger:** If approved, Lenis must be bound directly to GSAP's ticker via `gsap.ticker.add((time) => { lenis.raf(time * 1000); })` and ScrollTrigger proxy methods to ensure perfect frame synchronization.
- **Classification:** **Optional / Pending Final Testing & Approval.**
- **Rule:** Do not install or initialize Lenis automatically. It will only be added if formal testing proves zero adverse effects on accessibility, performance, and mobile usability.

---

## 4. Supporting Technologies & Tools

### A. HTML5
- **Semantic Structure:** Native use of `<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`, `<figure>`, and `<figcaption>`.
- **Accessibility & SEO:** Strict logical heading levels (`h1` through `h4`), descriptive `aria-` labels for interactive widgets, landmark regions for screen readers, and structured meta containers.

### B. Modern CSS
- **Custom Capabilities:** Scoped CSS within Astro components (`<style>`), CSS custom properties (variables) for theme tokens, complex CSS grid templates, and CSS transitions for lightweight hover states where GSAP is unnecessary.
- **Standards:** Enforces `box-sizing: border-box`, modern color spaces, and zero vendor-prefix duplication.

### C. Client-Side JavaScript
- **Role:** Minimal, strictly targeted browser scripts for event handling, attaching GSAP timelines, and toggling accessible attributes (`aria-expanded`).
- **Best Practice:** Author all client-side logic in modular TypeScript files inside `src/utils/` or `src/animations/` rather than inlining large unstructured scripts in HTML.

### D. Lucide Icons
- **Role:** Modern, crisp, unified SVG icon set covering navigation arrows, contact indicators (phone, mail, map pin), social icons, and interface badges.
- **Implementation:** Imported directly as lightweight SVG components (`lucide-astro` for static pages, `lucide-react` within React islands).
- **Standard:** Zero raster icon images; zero emoji used as interface icons; no duplicate icon libraries (e.g., FontAwesome or Material Icons).

### E. Astro Image Optimization
- **Role:** Automated responsive image processing pipeline using Astro’s native `<Image />` and `<Picture />` components.
- **Capabilities:**
  - Converts source images into next-generation WebP and AVIF formats at build time.
  - Generates responsive `srcset` and `sizes` attributes for desktop, tablet, and mobile displays.
  - Enforces explicit `width` and `height` attributes to eliminate Cumulative Layout Shift (CLS).
  - Defaults to native `loading="lazy"` and `decoding="async"` for below-the-fold media.
  - Applies `loading="eager"` and high fetch priority (`fetchpriority="high"`) specifically to hero visual assets to optimize Largest Contentful Paint (LCP).
  - Requires descriptive, accurate `alt` text on every informative image.

### F. Astro Content Collections / Structured Content
- **Role:** Type-safe, filesystem-based content management layer powered by Astro and `zod`.
- **Capabilities:**
  - Organizes repeatable institutional entities (e.g., academic programs, departments, faculty profiles, official notices, event archives) into structured Markdown/MDX, JSON, or YAML records.
  - Validates all frontmatter data at build time; if a faculty profile misses a required field (e.g., `designation` or `qualification`), the build fails immediately with a descriptive error.
  - Enables effortless querying, sorting, and filtering via `getCollection('programs')`.
- **Integration Readiness:** Shields page templates from direct data source dependencies. If the institution introduces a Headless CMS in the future, page templates remain unchanged while only the collection loader or API fetcher is updated.

---

## 5. Website Architecture — How Everything Works Together

```text
┌────────────────────────────────────────────────────────────────────────┐
│                          SOURCE CODE REPOSITORY                        │
│                                                                        │
│   src/content/       src/pages/         src/components/    src/styles/ │
│   - Programs         - Routing          - Astro (Static)   - Tailwind  │
│   - Faculty          - Layouts          - React (Islands)  - Tokens    │
│   - Notices          - Dynamic Slugs    - UI Primitives    - Custom CSS│
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                        BUILD TIME (ASTRO SSG)                          │
│                                                                        │
│   1. Validate Content Schemas (TypeScript + Zod)                       │
│   2. Process & Compress Images (WebP/AVIF generation)                  │
│   3. Purge Unused Tailwind CSS                                         │
│   4. Pre-render All Static Pages to Pure HTML/CSS                       │
│   5. Bundle Isolated React Island JS (Only where client:* is declared) │
│   6. Generate XML Sitemap & Robots.txt                                 │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                     OUTPUT / RUNTIME ARCHITECTURE                      │
│                                                                        │
│   Public CDN / Edge Hosting (Vercel / Netlify / Static Host)           │
│   ├── Static Assets: Compressed HTML, CSS, WebP/AVIF Images, Fonts     │
│   └── Client Bundles: Minimal JS (GSAP Animation Core + Island Bundles)│
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                           CLIENT BROWSER                               │
│                                                                        │
│   1. Near-Instant HTML Display (Zero JS blocking)                      │
│   2. Browser parses CSS & renders Layout (Zero CLS)                    │
│   3. GSAP initializes viewport-triggered entrance animations           │
│   4. React hydrates ONLY interactive islands when triggered            │
│      (e.g., InquiryForm on client:visible)                             │
└────────────────────────────────────────────────────────────────────────┘
```

### Execution Lifecycle Breakdown

1. **Build Time (Server / CI/CD):**
   - 100% of pages, markdown content, layouts, and static components are compiled into flat, static HTML, CSS, and asset files.
   - Zero database queries or dynamic server computations occur at runtime.
2. **Browser Load Time:**
   - The browser receives pre-compiled HTML instantly. Text, structure, and hero images are painted immediately.
   - The lightweight stylesheet loads without blocking layout rendering.
3. **Client-Side Hydration (Selective Islands):**
   - Standard content contains zero JavaScript runtime overhead.
   - React components hydrate independently and asynchronously only when their specific directive condition (`client:load`, `client:visible`) is satisfied.
4. **Animation Execution:**
   - GSAP and ScrollTrigger attach to DOM elements post-DOM-ready, initiating smooth entry reveals without delaying the initial HTML paint.

---

## 6. Rendering & Performance Strategy

The architectural strategy is **Static-First**:

1. **Static Pre-Rendering:** All public pages (Admissions, About Us, Courses, Faculty, Contact) are pre-rendered as static HTML.
2. **Minimal Client JavaScript:** Total initial JavaScript payload on static content pages is kept under strict limits (targeting $< 50\text{KB}$ uncompressed for baseline interactivity/GSAP).
3. **No Monolithic Hydration:** No client-side React root wraps the page. React is instantiated only at the boundary of individual island widgets.
4. **Asset Optimization:** All images are responsive, dimension-locked, and converted to modern formats; all fonts are locally hosted WOFF2 with `font-display: swap`.
5. **Core Web Vitals Alignment:**
   - **LCP:** Immediate HTML delivery + priority hero image preloading ($\le 2.5\text{s}$).
   - **INP:** Offloading static rendering from main thread; zero JS thread locking during user input ($\le 200\text{ms}$).
   - **CLS:** Explicit image aspect ratios and reserved component containers ($\le 0.1$).
6. **Non-Blocking Animations:** Animation delays on critical textual content are capped ($\le 0.4\text{s}$) so users never wait on motion to read information.

---

## 7. Routing & Page Architecture

Astro’s native **file-based routing** governs the site structure:

- `src/pages/index.astro` &rarr; Homepage (`/`)
- `src/pages/about/index.astro` &rarr; About Institution (`/about`)
- `src/pages/academics/index.astro` &rarr; Academic Programs Overview (`/academics`)
- `src/pages/academics/[program].astro` &rarr; Dynamic program detail pages (`/academics/msc-chemistry`, etc.)
- `src/pages/admissions/index.astro` &rarr; Admissions & Fee Structure (`/admissions`)
- `src/pages/faculty/index.astro` &rarr; Faculty & Departmental Directory (`/faculty`)
- `src/pages/contact/index.astro` &rarr; Contact & Location (`/contact`)

### URL Preservation & Permanent Redirects
- The existing URL structure from [ssdpcroorkee.org](https://ssdpcroorkee.org/) will be audited during information architecture planning.
- Any legacy URL that changes in the redevelopment will have an explicit HTTP 301 permanent redirect mapped in the hosting configuration to preserve existing search rankings and prevent broken bookmarks.

---

## 8. Proposed Project Folder Architecture

```text
project-root/
│
├── public/                       # Static assets served directly at root URL
│   ├── favicon/                  # Favicons and web app manifest icons
│   ├── fonts/                    # Locally hosted WOFF2 font files
│   ├── images/                   # Static fallback images and institutional badges
│   └── documents/                # Downloadable institutional PDFs (syllabi, notices)
│
├── src/                          # Application source code
│   ├── assets/                   # Optimized images and media processed by Astro
│   │   ├── images/               # Campus photos, faculty portraits, hero graphics
│   │   └── logos/                # Vector SVG logos and emblem marks
│   │
│   ├── components/               # Modular UI components
│   │   ├── common/               # Global components (Header, Footer, MetaTags)
│   │   ├── navigation/           # Desktop navbar, mobile drawer, breadcrumbs
│   │   ├── hero/                 # Editorial and cinematic hero sections
│   │   ├── sections/             # Page-specific sections (AboutStory, CourseGrid, etc.)
│   │   └── ui/                   # Reusable atomic primitives (Button, Card, Badge, Modal)
│   │
│   ├── layouts/                  # Base document shells and templates
│   │   ├── BaseLayout.astro      # Master HTML shell with SEO meta & font links
│   │   ├── PageLayout.astro      # Standard inner-page editorial layout
│   │   └── AcademicLayout.astro  # Layout with contextual side navigation for courses
│   │
│   ├── pages/                    # File-based routes and API endpoints
│   ├── content/                  # Astro Content Collections (Markdown/YAML schemas)
│   │   ├── config.ts             # Zod collection schema definitions
│   │   ├── programs/             # Individual course and curriculum records
│   │   └── notices/              # Institutional circulars and announcements
│   │
│   ├── data/                     # Static TypeScript data stores (navigation links, social links)
│   ├── animations/               # Centralized GSAP timelines, triggers, and observer scripts
│   ├── styles/                   # Global styles and design tokens
│   │   ├── global.css            # Tailwind directives and CSS variables
│   │   └── custom.css            # Specialized keyframes and editorial effects
│   │
│   └── utils/                    # Helper utilities (date formatters, DOM helpers, slugifiers)
│
├── project-docs/                 # Project documentation & Single Source of Truth
├── astro.config.mjs              # Astro configuration (integrations: React, Tailwind)
├── tailwind.config.mjs           # Tailwind configuration (tokens, fonts, breakpoints)
├── tsconfig.json                 # TypeScript strict compiler configuration
└── package.json                  # Project dependencies and operational scripts
```

> [!IMPORTANT]
> Directories will be created incrementally as features are developed. Empty scaffold folders will not be prematurely generated.

---

## 9. Development Tools & Workflow

1. **Google Antigravity:** Primary AI-assisted engineering and architectural environment utilized for disciplined planning, incremental implementation, multi-viewport auditing, and automated verification.
2. **Git:** Distributed version control tracking every atomic modification with clear, semantic commit messages.
3. **GitHub:** Remote repository host providing project backup, branch protection, and collaboration management.
4. **Browser Developer Tools:** Utilized for inspecting DOM hierarchy, monitoring network waterfalls, profiling 60fps GSAP timelines, testing touch viewports, and auditing console diagnostics.
5. **Build & Validation Scripts (Standard):**
   - `npm run dev`: Local development server with Hot Module Replacement (HMR).
   - `npm run build`: Production static site compilation and asset optimization.
   - `npm run preview`: Local preview of the production build output.
   - `npm run check`: Astro and TypeScript static type-checking validation.

---

## 10. Backend and Database — Current Scope Boundaries

The Phase 1 scope is **strictly frontend-first**:

- **No Custom Backend Server:** No Node.js/Express, Python/Django, or custom API microservices.
- **No Database:** No relational (PostgreSQL, MySQL) or document (MongoDB) databases.
- **No Backend-as-a-Service:** Supabase, Firebase, Appwrite, and similar platforms are explicitly excluded from Phase 1.
- **No User Authentication:** No student login portals, faculty logins, or administrative dashboards.
- **Content Management:** Public institutional content is managed via structured files, TypeScript data models, and Astro Content Collections.
- **Integration Readiness:** Data models and component interfaces are designed modularly so that if a Headless CMS (e.g., Strapi, Sanity, Decap) is approved in a future phase, it can be plugged into the data fetching layer without rewriting page templates.

---

## 11. Performance Considerations

To ensure the website operates at institutional excellence across urban and rural mobile networks:

1. **Critical Rendering Path:** Inline critical CSS, preload primary font subsets, and deliver initial HTML without client-side JavaScript blocking.
2. **Image Performance:** Automatic generation of modern WebP/AVIF formats; explicit dimensions to guarantee zero layout shifts (CLS $< 0.1$).
3. **Motion Performance:** All GSAP tweens are restricted to composite properties (`transform`, `opacity`). Layout thrashing is prohibited.
4. **Font Loading Strategy:** Self-hosted WOFF2 files preloaded in `<head>` with `font-display: swap` to eliminate Flash of Invisible Text (FOIT).

---

## 12. Dependency & Technology Selection Rules

To prevent dependency bloat and maintain architectural integrity, any proposed new package must pass eight strict criteria:

1. **Native First:** Can this requirement be solved cleanly using native HTML5, modern CSS, or standard JavaScript? If yes, reject the package.
2. **Existing Stack Capability:** Can Astro, Tailwind CSS, or GSAP already solve this problem? If yes, reject the package.
3. **Bundle Impact:** What is the minified and gzipped bundle size impact on client devices? Packages exceeding acceptable thresholds require exceptional justification.
4. **Maintenance & Longevity:** Is the library actively maintained, well-tested, and widely adopted in the ecosystem?
5. **Zero Overlap:** Never introduce competing libraries (e.g., mixing Tailwind with Bootstrap, or GSAP with Framer Motion).
6. **No Micro-Package Traps:** Do not install packages for trivial tasks (e.g., `is-number`, simple date formatting, or single utility functions).
7. **No Silent Additions:** Never install a package without logging the decision in `decisions-log.md`.
8. **Stakeholder Approval:** Major architectural dependencies or third-party cloud services require explicit project owner approval prior to installation.

---

## 13. Pending Technical Decisions

The following technical items remain under active review:

1. **Lenis Smooth Scroll:** Awaiting multi-device testing to evaluate potential mobile or trackpad conflicts against pure native scrolling.
2. **Static Edge Hosting Vendor:** Vercel vs. Netlify vs. Cloudflare Pages for staging and production deployment.
3. **Form Submission Architecture:** Selection of client-side handling mechanism for the Phase 1 inquiry/contact form (e.g., serverless form endpoint such as Formspree/Web3Forms vs. traditional institutional contact channels).
