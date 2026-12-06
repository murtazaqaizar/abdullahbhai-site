# Abdullah Bhai & Sons (ABS) — Design System (`DESIGN.md`)

**Aesthetic Direction:** **Precision Workshop Catalogue** — *Industrial Editorial × Serai Road Authority*
**Mode:** Persuade & Operate (E-Commerce Storefront)

---

## 1. Why This Looks Distinct (Not a Shopify Clone)

Both reference sites (`toolsmart.pk` and `marvisons.com`) run standard Shopify themes with predictable structural clichés: full-width promotional slider carousels, generic 4-column category circles, fake `"247 people viewing"` urgency counters, countdown timers, and overlapping floating widgets.

**ABS takes a deliberate architectural hardware-catalogue approach:**
- **Editorial-Industrial Split Hero:** Replaces generic hero image sliders with an asymmetric 12-column technical showcase — live `Space Grotesk` typography, real 4-brand SKU authority strip, and a flagship tool plate.
- **Spec-Sheet Product Cards:** Every card reads like a clean German/Japanese industrial catalog plate — `JetBrains Mono` model code (`CIWLI2055`) and `PRD` SKU at the top, crisp `1px` architectural hairlines (`#E2E0D8`), tabular PKR figures, and clear action hierarchy (`Add to Cart`, `WhatsApp`, `Shortlist`).
- **Drafting-Paper Canvas (`#F5F4F0`) + Crisp White Cards (`#FFFFFF`):** Warm off-white drafting surface gives white product plates natural elevation without heavy drop shadows.
- **Honest Signal Policy:** Zero fake live-viewer numbers, zero fake countdown clocks, zero negative-stock leaks, zero invented customer testimonials.

---

## 2. Color Tokens

Derived directly from the real **ABS logo** (`#1E2226` charcoal, `#FC1419` / `#960101` crimson), calibrated for WCAG AA/AAA text contrast and zero violet/lavender anywhere.

| Token | Hex | Role & Rules | Contrast Note |
|---|---|---|---|
| `--bg-canvas` | `#F5F4F0` | Primary page ground (warm workshop paper) | Base canvas |
| `--bg-surface` | `#FFFFFF` | Product plates, modals, drawers, inputs | Crisp card lift vs `#F5F4F0` |
| `--bg-surface-alt` | `#ECEAE3` | Sunken spec tables, filter pills, hover fills | Subtle structural step |
| `--ink-primary` | `#1E2226` | Headings, primary copy, dark charcoal CTAs, B2B dark band, footer | `15.1:1` on `#FFFFFF` |
| `--ink-secondary` | `#4B5056` | Body paragraphs, descriptions, secondary metadata | `7.9:1` on `#FFFFFF` |
| `--ink-muted` | `#686D73` | Captions, SKU labels, inactive hints (never `< 13px`) | `5.0:1` on `#FFFFFF` |
| `--border-hairline` | `#E2E0D8` | Card borders, grid dividers, drawer separators | Architectural `1px` line |
| `--border-strong` | `#C7C3B8` | Input borders, secondary button strokes, active table rules | Clear boundary |
| `--accent-red` | `#D91419` | Primary brand CTA (`Add to Cart`, active indicators, focus accent) — tuned from `#FC1419` for AA button legibility | `5.1:1` with `#FFFFFF` text |
| `--accent-red-hover` | `#B00E12` | Primary button hover & active underline | `6.7:1` with `#FFFFFF` text |
| `--accent-deep` | `#960101` | Deep crimson gradient stop / logo-echo accent rule | `8.0:1` with `#FFFFFF` text |
| `--accent-red-soft` | `#FDECEC` | Sale badge tint, subtle error wash | Soft highlight |
| `--wa-green` | `#128C4A` | Dedicated strictly to WhatsApp CTAs & FAB | `4.6:1` with `#FFFFFF` text |
| `--wa-green-hover` | `#0E713B` | WhatsApp hover state | `5.9:1` with `#FFFFFF` text |
| `--status-in` | `#157A42` | `In Stock` / `Free Shipping Unlocked` | `5.3:1` on `#FFFFFF` |
| `--status-in-soft` | `#E6F5EC` | In-stock pill fill | Semantic badge |
| `--status-low` | `#A85808` | `Low Stock` / `Pending Moderation` | `5.2:1` on `#FFFFFF` |
| `--status-low-soft` | `#FDF2E4` | Low-stock pill fill | Semantic badge |
| `--status-out` | `#686D73` | `Out of Stock` badge | `5.0:1` on `#FFFFFF` |
| `--star-gold` | `#E59F00` | Review rating stars (filled) | High-visibility amber |

**Strict Ban:** Never use violet, purple, or lavender (`hue 270–330deg`) anywhere in tokens, badges, gradients, or effects.

---

## 3. Typography System

| Role | Family | Size | Weight | Line-Height | Tracking | Usage |
|---|---|---|---|---|---|---|
| **Display Hero (H1)** | `Space Grotesk` | `clamp(2.25rem, 4vw, 3.5rem)` (`36–56px`) | `700` | `1.06` | `-0.03em` | Hero headline (`text-wrap: balance`) |
| **Section Heading (H2)** | `Space Grotesk` | `clamp(1.625rem, 2.2vw, 2.25rem)` (`26–36px`) | `600` | `1.15` | `-0.02em` | Major page bands |
| **Card / Panel Title (H3)** | `Space Grotesk` | `1.125rem–1.25rem` (`18–20px`) | `600` | `1.25` | `-0.01em` | Product titles, drawers |
| **Body Copy** | `Plus Jakarta Sans` | `1rem` (`16px`) | `400` | `1.55` | `0` | Descriptions, policy copy (`max-width: 65ch`, `text-wrap: pretty`) |
| **UI / Nav / Buttons** | `Plus Jakarta Sans` | `0.875rem–0.9375rem` (`14–15px`) | `500–600` | `1.3` | `0` | Nav links, filter labels, CTAs |
| **Mobile Inputs** | `Plus Jakarta Sans` | `1rem` (`16px` min) | `400` | `1.4` | `0` | Prevents iOS Safari auto-zoom on focus |
| **Model / SKU / Price** | `JetBrains Mono` | `0.8125rem–1.25rem` (`13–20px`) | `500–600` | `1.2` | `0` | `font-variant-numeric: tabular-nums` on all PKR amounts, model codes, stock counts, and section indices (`01–09`) |

- **No weight `< 400` below `18px`** (avoids thin washed-out UI copy).
- **No uppercase body paragraphs:** Uppercase is restricted to short `12–13px` eyebrow/model labels with `0.05em` tracking.

---

## 4. Layout, Grid & Spacing

- **Container:** `max-width: 1320px`, horizontal gutter `32px` desktop / `20px` tablet / `16px` mobile (`390px` & `320px` overflow-free).
- **Grid:** 12-column CSS Grid on desktop (`gap: 24px`), 2-up product grid on tablet/mobile (`gap: 12px`–`16px`).
- **Spacing Scale:** `4, 8, 12, 16, 24, 32, 48, 64, 96px` (`--s-1` to `--s-9`).
- **Radius Scale (Engineered Sharp-Soft):**
  - `--r-sm: 4px` (buttons, inputs, badges, chips)
  - `--r-md: 6px` (product plates, filter panels)
  - `--r-lg: 8px` (modals, hero showcase plate)
  - `--r-pill: 999px` (only for FAB & status pills)
- **Elevation:** Flat architectural `1px solid var(--border-hairline)` borders by default; subtle elevation shadow (`0 12px 32px rgba(30, 34, 38, 0.14)`) reserved strictly for drawers, modals, and predictive search popovers.

---

## 5. Key Component Specifications

1. **Command Header (`72px` desktop + `36px` top utility bar):**
   - Utility strip (`#1E2226`): Serai Road address, Free Shipping threshold (`Rs. 4,999`), Order Lookup link, WhatsApp `0324-2805289`.
   - Main bar (`#FFFFFF`, `1px` bottom hairline): Real `abs-mark.png` + `ABDULLAH BHAI & SONS`, Departments mega-menu trigger, **Department-scoped Search Input** (`All Departments` selector + predictive dropdown), **Shortlist** icon + count badge, **Cart** pill (`Cart · N`).
2. **Spec-Sheet Product Card (4 States):**
   - Top metadata strip: Brand tag (`INGCO`) left · Mono Model Code (`CIWLI2055`) right.
   - `1:1` image frame (`overflow: hidden`) with subtle `1.03` hover zoom (pointer devices only) + corner status pill (`SAVE 12%`, `QUOTE ONLY`, `OUT OF STOCK`).
   - Title (`Plus Jakarta Sans` 600, 2-line clamp with full title on hover/PDP) + `SKU PRD-XXXX` + Stock status dot (`In Stock` / `Low Stock` / `Out of Stock`).
   - Bottom zone: Tabular PKR price (or `Bulk / Trade Quote`), primary action (`Add to Cart` or `Request Quote` / `Inquire on WhatsApp`), and compact Shortlist bookmark toggle.
3. **Zero-Overlap Sticky Bottom Bar + WhatsApp FAB:**
   - On PDPs, when the Sticky Bottom Add-to-Cart bar (`height: 64px`) is active, the bottom-right Floating WhatsApp FAB automatically shifts upward (`bottom: 84px`) so it **never** covers the `Add to Cart` button (fixing the layout bug observed on Marvisons).

---

## 6. Motion Tokens (Emil Kowalski Rules)

- **Curves:**
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` (entrances, popovers, card feedback)
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` (slide-out Cart, Shortlist, Pickup, Mobile Menu drawers)
- **Durations:**
  - Button press (`scale(0.98)`): `120ms`
  - Hover color / card micro-lift (`translateY(-2px)`): `180ms`
  - Popovers / dropdowns: `200ms`
  - Drawers / modals: `300ms` (`translateX(100%)` / `scale(0.96)` + `opacity: 0`, **never `scale(0)`**)
- **Hard Rules:**
  - Animate **`transform` and `opacity` only** — never `transition: all`, never `width`/`height`/`top`/`left`.
  - Gate all hover transforms inside `@media (hover: hover) and (pointer: fine)`.
  - Ship `@media (prefers-reduced-motion: reduce)` converting transforms to gentle opacity fades.
