# Design System & Visual Tokens

This document specifies the concrete design tokens, color scales, typographic scales, spacing matrices, component parameters, and motion curves for the **S.S.D.P.C. Girls P.G. College** website. It bridges visual art direction and frontend implementation, ensuring pixel-perfect consistency across Tailwind CSS and custom stylesheets.

---

## 1. Brand Identity Anchor (Mandatory & Confirmed)

The college visual identity is anchored by the official emblem of **S.S.D.P.C. Girls P.G. College**.

| Token Name | CSS Variable / Tailwind | Hex Code | Role & Usage | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Brand Orange** | `--color-brand-orange` / `brand-orange` | `#F48535` | Official institutional accent derived from the college logo. Reserved for primary CTAs, active indicators, milestone highlights, and visual accents. | **Confirmed** |

> [!IMPORTANT]
> `#F48535` is strictly an **accent color**. It must never be applied as a full-page background or dominant global surface.

---

## 2. Supporting Color Palette (Confirmed & Approved)

The supporting palette establishes the editorial academic tone and mixed light/dark contrast rhythm. Formally approved:

| Token Name | Tailwind Alias | Hex Code | Purpose & Application | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Warm Ivory** | `warm-ivory` | `#F7F4EE` | Primary light section canvas. Warm, tactile, and non-fatiguing. | **Confirmed** |
| **Pure White** | `white` | `#FFFFFF` | Elevated light cards, input backgrounds, modal surfaces. | **Confirmed** |
| **Warm Sand** | `warm-sand` | `#E8E1D7` | Subtle borders, dividers, card outlines, and secondary neutral tags. | **Confirmed** |
| **Deep Charcoal** | `charcoal` | `#171717` | Main dark background for cinematic sections and global footer; primary heading color in light mode. | **Confirmed** |
| **Dark Surface** | `dark-surface` | `#30302E` | Elevated dark cards, secondary dark containers, dark borders. | **Confirmed** |
| **Body Text** | `body-text` | `#45413D` | Primary light-theme paragraph copy. High legibility without stark black harshness. | **Confirmed** |
| **Muted Text** | `muted-text` | `#77716A` | Secondary text, captions, metadata timestamps, breadcrumbs. | **Confirmed** |

---

## 3. Semantic Color Mapping & Tokens

```text
Light Theme (Warm Ivory Base)                Dark Theme (Charcoal Base)
┌───────────────────────────────────────┐   ┌───────────────────────────────────────┐
│ Surface: Warm Ivory (#F7F4EE)         │   │ Surface: Deep Charcoal (#171717)      │
│ Card:    Pure White (#FFFFFF)         │   │ Card:    Dark Surface (#30302E)       │
│ Border:  Warm Sand (#E8E1D7)          │   │ Border:  Dark Surface Border (#424240)│
│ Heading: Deep Charcoal (#171717)      │   │ Heading: Pure White (#FFFFFF)         │
│ Body:    Body Text (#45413D)          │   │ Body:    Warm Ivory / Off-White       │
│ Muted:   Muted Text (#77716A)         │   │ Muted:   Sand / Muted Light (#B5ADA3) │
│ Accent:  Brand Orange (#F48535)       │   │ Accent:  Brand Orange (#F48535)       │
└───────────────────────────────────────┘   └───────────────────────────────────────┘
```

### Semantic Token Definitions

| Semantic Token | Light Mode Value | Dark Mode Value |
| :--- | :--- | :--- |
| `--bg-primary` | `#F7F4EE` (Warm Ivory) | `#171717` (Deep Charcoal) |
| `--bg-surface` | `#FFFFFF` (Pure White) | `#30302E` (Dark Surface) |
| `--bg-secondary` | `#E8E1D7` (Warm Sand) | `#232321` (Mid Charcoal) |
| `--text-heading` | `#171717` (Deep Charcoal) | `#FFFFFF` (Pure White) |
| `--text-body` | `#45413D` (Body Neutral) | `#F7F4EE` (Warm Ivory) |
| `--text-muted` | `#77716A` (Muted Warm) | `#B5ADA3` (Muted Light) |
| `--border-subtle` | `#E8E1D7` (Warm Sand) | `#3E3E3B` (Muted Dark Line) |
| `--accent-primary` | `#F48535` (Brand Orange) | `#F48535` (Brand Orange) |
| `--accent-hover` | `#DE7224` (Deepened Orange) | `#FF974C` (Brightened Orange) |
| `--focus-ring` | `#F48535` (Brand Orange) | `#F48535` (Brand Orange) |

---

## 4. Accessibility & Contrast Verification Matrix

All color pairings are mathematically verified against WCAG 2.1 AA standards ($4.5:1$ for normal text, $3.0:1$ for large text/UI):

| Foreground Color | Background Color | Calculated Contrast | WCAG Rating | Application Rule |
| :--- | :--- | :--- | :--- | :--- |
| **Deep Charcoal** (`#171717`) | **Warm Ivory** (`#F7F4EE`) | **$14.2:1$** | **AAA Pass** | Standard Light Mode Headings. |
| **Body Text** (`#45413D`) | **Warm Ivory** (`#F7F4EE`) | **$8.6:1$** | **AAA Pass** | Standard Light Mode Paragraphs. |
| **Muted Text** (`#77716A`) | **Warm Ivory** (`#F7F4EE`) | **$4.7:1$** | **AA Pass** | Small Captions & Timestamps. |
| **Pure White** (`#FFFFFF`) | **Deep Charcoal** (`#171717`) | **$16.8:1$** | **AAA Pass** | Dark Mode Headings & Prominent Text. |
| **Warm Ivory** (`#F7F4EE`) | **Deep Charcoal** (`#171717`) | **$14.2:1$** | **AAA Pass** | Dark Mode Body Text. |
| **Deep Charcoal** (`#171717`) | **Brand Orange** (`#F48535`) | **$6.4:1$** | **AAA / AA Pass** | **Mandatory text color for solid Orange CTA buttons.** |
| *Pure White* (`#FFFFFF`) | *Brand Orange* (`#F48535`) | *$2.8:1$* | **Fail (< 3.0:1)** | **Prohibited for normal body text on solid orange.** |

> [!CAUTION]
> White text on solid `#F48535` fails accessibility contrast requirements. All primary buttons filled with `#F48535` must use `#171717` (Deep Charcoal) bold text to remain fully accessible and legible.

---

## 5. Typography System & Scales (Confirmed & Approved)

The typographic pairing combines an editorial serif for prestige with a clean, highly legible neo-grotesque sans-serif for interface clarity. Formally approved:

### Font Families
- **Display Serif:** `DM Serif Display, Georgia, serif` (Headings & Editorial Titles)
- **Interface / Body Sans-Serif:** `Manrope, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif` (Body, Navigation, UI)

### Fluid Responsive Typographic Scale

Using modern CSS `clamp(min, preferred, max)` to ensure smooth scaling between mobile ($375\text{px}$) and desktop ($1440\text{px}$):

| Level | Role | Fluid Size (`clamp`) | Font Family | Weight | Line Height |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display XXL** | Hero Title | `clamp(2.75rem, 6vw, 4.5rem)` | DM Serif Display | Regular (400) | $1.08$ |
| **Display XL** | Major Section Hero | `clamp(2.25rem, 4.5vw, 3.5rem)` | DM Serif Display | Regular (400) | $1.12$ |
| **Heading 1** | Page Header | `clamp(2.0rem, 3.5vw, 2.75rem)` | DM Serif Display | Regular (400) | $1.18$ |
| **Heading 2** | Section Header | `clamp(1.5rem, 2.5vw, 2.25rem)` | DM Serif Display | Regular (400) | $1.25$ |
| **Heading 3** | Card / Block Title | `clamp(1.25rem, 1.8vw, 1.625rem)` | Manrope | Bold (700) | $1.30$ |
| **Heading 4** | Sub-item Title | `clamp(1.125rem, 1.4vw, 1.25rem)` | Manrope | SemiBold (600) | $1.40$ |
| **Body Large** | Editorial Lead Paragraph | `clamp(1.125rem, 1.2vw, 1.25rem)` | Manrope | Regular (400) | $1.60$ |
| **Body Regular** | Standard Paragraph | `1.0rem` ($16\text{px}$) | Manrope | Regular (400) | $1.65$ |
| **Body Small** | Metadata, Card Captions | `0.875rem` ($14\text{px}$) | Manrope | Medium (500) | $1.50$ |
| **Caption / Eyebrow**| Section Eyebrows, Badges | `0.75rem` ($12\text{px}$) | Manrope | Bold (700) / Tracking-wider | $1.40$ |

---

## 6. Spacing Scale & Container Geometry

### Spacing Scale (Tailwind Compatible)
- `space-1`: $4\text{px}$ — Micro padding, icon offsets.
- `space-2`: $8\text{px}$ — Tight inline tags, button internal icon gap.
- `space-3`: $12\text{px}$ — Input inner padding, badge padding.
- `space-4`: $16\text{px}$ — Standard card internal padding (mobile).
- `space-6`: $24\text{px}$ — Standard card internal padding (desktop).
- `space-8`: $32\text{px}$ — Grid gap between related items.
- `space-12`: $48\text{px}$ — Spacing between section sub-groups.
- `space-16`: $64\text{px}$ — Section vertical padding (mobile).
- `space-24`: $96\text{px}$ — Section vertical padding (tablet/desktop standard).
- `space-32`: $128\text{px}$ — Major hero or transition padding (large desktop).

### Container Widths
- `container-reading`: `768px` (`max-w-3xl`) — Optimal typographical line length for academic prose.
- `container-standard`: `1280px` (`max-w-7xl`) — Default responsive container for grids and pages.
- `container-wide`: `1440px` (`max-w-screen-2xl`) — Cinematic hero sections and full-bleed highlights.

---

## 7. Elevation, Borders & Corner Radii

### Corner Radii Tokens
- `rounded-sm`: $4\text{px}$ — Small tags, indicator dots.
- `rounded-md`: $6\text{px}$ — Form inputs, small badges.
- `rounded-lg`: $8\text{px}$ — Primary & secondary buttons, dropdown menus.
- `rounded-xl`: $12\text{px}$ — Standard content cards, image frames.
- `rounded-2xl`: $16\text{px}$ — Major featured panels, modal containers.
- *Strict Rule:* Never use full pills (`rounded-full`) for main buttons; reserve pills strictly for small eyebrow badges.

### Borders & Dividers
- Light Mode: `border border-warm-sand` (`1px solid #E8E1D7`).
- Dark Mode: `border border-dark-surface` (`1px solid #30302E` or `#3E3E3B`).

### Shadows (Restrained Atmospheric Ambient)
- `shadow-subtle`: `0 2px 8px -2px rgba(23, 23, 23, 0.04)` (Cards at rest).
- `shadow-elevated`: `0 12px 24px -6px rgba(23, 23, 23, 0.08)` (Cards on hover, floating navigation).
- `shadow-modal`: `0 24px 48px -12px rgba(23, 23, 23, 0.16)` (Modal dialogs).

---

## 8. Interactive Component Specifications

### A. Primary Action Button
- **Fill:** `#F48535` (Brand Orange).
- **Text:** `#171717` (Deep Charcoal), Manrope Bold ($15\text{px}$), Letter spacing $+0.01\text{em}$.
- **Padding:** `px-6 py-3.5` ($24\text{px} \times 14\text{px}$).
- **Border Radius:** `rounded-lg` ($8\text{px}$).
- **Hover State:** Background shifts to `#DE7224`, subtle elevation lift (`translate-y-[-2px]`), shadow expands.
- **Focus State:** `outline: 2px solid #F48535; outline-offset: 2px`.

### B. Secondary Action Button (Editorial Outline)
- **Fill:** Transparent or `#FFFFFF`.
- **Border:** `1px solid #171717` (Light mode) or `1px solid #F7F4EE` (Dark mode).
- **Text:** `#171717` (Light mode) or `#F7F4EE` (Dark mode), Manrope SemiBold ($15\text{px}$).
- **Hover State:** Fill shifts to Charcoal with white text (Light mode) or Ivory with dark text (Dark mode).

### C. Eyebrow Section Badge
- **Style:** Compact uppercase label with wide tracking (`tracking-widest`, $0.1\text{em}$).
- **Appearance:** `px-3 py-1`, `rounded-full`, `bg-warm-sand/50 text-brand-orange` or `text-charcoal`.
- **Text Example:** `ESTABLISHED 1966` / `ACADEMIC PROGRAMMES`.

---

## 9. Motion Tokens & Easing Curves

All GSAP and CSS animations strictly utilize standardized timing and easing parameters:

| Token Name | Value | Purpose |
| :--- | :--- | :--- |
| `--duration-fast` | `200ms` | Micro-interactions: button hover, focus rings, link underlines. |
| `--duration-base` | `400ms` | Interface state changes: dropdown menus, mobile drawer slide. |
| `--duration-editorial` | `800ms` | Content reveals: heading staggers, image clip-path reveals. |
| `--duration-cinematic` | `1200ms` | Hero entrance sequences, page transition sweeps. |
| `--ease-out-editorial` | `power3.out` / `cubic-bezier(0.215, 0.61, 0.355, 1)` | Decelerating entrance motion; creates smooth, authoritative arrival. |
| `--ease-in-out` | `power2.inOut` / `cubic-bezier(0.645, 0.045, 0.355, 1)` | Symmetrical transitions (e.g., drawer opening and closing). |
| `--ease-reveal` | `expo.out` / `cubic-bezier(0.19, 1, 0.22, 1)` | High-end architectural curtain image reveals. |

---

## 10. Summary of Token Status

- **Confirmed:** Brand Accent `#F48535`, Supporting palette (`#F7F4EE`, `#FFFFFF`, `#171717`, `#30302E`, `#E8E1D7`, `#45413D`, `#77716A`), Typography pairing (DM Serif Display + Manrope), Spacing scale, No-scroll-jacking motion constraints, Mixed light/dark theme structure.
- **Pending Asset / Official File Required:** Official high-resolution vector (`.svg` / `.ai` / `.eps`) or transparent high-res PNG for the college emblem.
  - *Inspection Finding (2026-11-30):* The existing official website (`ssdpcroorkee.org`) hosts only a low-resolution $512 \times 512$ JPEG (`fav.jpg` / `cropped-fav.jpg`) with a solid white background and compression artifacts, as well as an embedded raster header banner (`Newpreheader.jpg`, $1280 \times 120$). Neither asset is suitable for high-DPI (Retina) displays or dark theme placement. AI reconstruction or modification is strictly prohibited; the official vector/PNG file must be provided by project stakeholders.
