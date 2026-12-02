# SEO, Performance & Accessibility Guidelines

## 1. Technical SEO Standards

To ensure maximum discoverability and institutional authority on search engines, every page will follow strict technical SEO protocols:

- **Semantic HTML5:** Use appropriate structural elements (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<aside>`, `<footer>`) to provide clear machine-readable context.
- **Strict Heading Hierarchy:** Exactly one `<h1>` per page reflecting the primary topic; nested logically with `<h2>`, `<h3>`, and `<h4>` without skipping levels.
- **Metadata Management:**
  - Unique, descriptive `<title>` tag on every route following an agreed template (e.g., `Page Title | S.S.D.P.C. Girls P.G. College, Roorkee`).
  - Unique `<meta name="description">` accurately summarizing page content within recommended character limits (140–160 characters).
  - Explicit canonical link tags (`<link rel="canonical" href="...">`) to prevent duplicate indexing.
  - Open Graph (`og:title`, `og:description`, `og:image`, `og:url`) and Twitter Card metadata for social sharing.
- **Crawling & Indexing Infrastructure:**
  - Automated XML sitemap generation (`sitemap-index.xml`).
  - Clean `robots.txt` configuration guiding crawler behavior.
  - Meaningful, clean URL slugs without trailing anomalies or parameter bloat.

> [!NOTE]
> Specific target keyword strategies and content-marketing phrases will be established during the content migration phase and are not fabricated here.

---

## 2. Performance Engineering & Core Web Vitals

The architecture will target top-tier performance metrics across mobile and desktop devices:

- **Core Web Vitals Targets:**
  - **Largest Contentful Paint (LCP):** Target $\le 2.5\text{s}$ on standard mobile 4G.
  - **Interaction to Next Paint (INP):** Target $\le 200\text{ms}$.
  - **Cumulative Layout Shift (CLS):** Target $\le 0.1$.
- **Asset Optimization:**
  - **Images:** Modern formats (WebP/AVIF), responsive `srcset` and `sizes` attributes, explicit `width` and `height` dimensions to prevent layout shifts, and native `loading="lazy"` for off-screen images.
  - **Fonts:** Modern font formats (WOFF2), local hosting to eliminate external DNS lookups, `font-display: swap` to prevent invisible text during font load (FOIT), and character subsetting where appropriate.
  - **CSS & JavaScript:** Tailwind CSS purging to eliminate unused styles; zero client JavaScript on static content pages via Astro’s island model; code-splitting for dynamic islands.

> [!NOTE]
> Actual performance scores (such as Lighthouse audit scores) will only be recorded after live build verification. No hypothetical scores are claimed.

---

## 3. Accessibility (WCAG 2.1 AA Compliance)

Accessibility is treated as a foundational engineering requirement, not an afterthought:

- **Color Contrast:** Text and interactive elements must satisfy WCAG AA minimum contrast ratios ($4.5:1$ for normal text, $3:1$ for large text and UI components).
- **Keyboard Navigation:** All interactive controls (links, buttons, dialogs, drawers) must be fully navigable via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Escape`).
- **Focus Indicators:** Unambiguous, high-contrast visible focus rings on interactive elements. Focus styles must never be suppressed without an accessible alternative.
- **Descriptive Alt Text:** All informative imagery must feature concise, contextually accurate `alt` attributes. Purely decorative elements must carry `aria-hidden="true"` or empty `alt=""`.
- **Form Accessibility:** Explicit `<label>` elements tied to input `id`s, clear field requirements, accessible error announcements (`aria-live`, `aria-describedby`), and clear helper text.
- **Motion Sensitivity:** Mandatory support for `prefers-reduced-motion: reduce`, ensuring users with vestibular disorders experience zero unexpected or disorienting movement.
- **Responsive Adaptability:** Clean, unbroken layouts up to $200\%$ browser zoom without loss of functionality or horizontal scrollbar clipping.
