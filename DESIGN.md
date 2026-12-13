# Abdullah Bhai & Sons (ABS) — Design System (`DESIGN.md`)

**Official look (client decision, 13 Dec 2026):** **Gold** — deep navy and workshop yellow, heavy condensed italic headings, real workshop photography.
**Mode:** Persuade on the home page, Operate on catalogue, cart, checkout and admin screens.

The earlier "Precision Workshop Catalogue" charcoal-and-red system and the `/pro` storefront are retired. Pro's useful patterns now live inside Gold (see section 5).

---

## 1. Character

- A Serai Road importer's counter put online: confident, loud where it sells (hero, deals), calm where people work (filters, cart, checkout).
- Navy carries structure (header strips, department bar, footer, dark bands). Yellow carries the one primary action on each view and the brand stamp ("Importers & Stockists").
- Honest signals only: no fake viewer counts, countdowns or invented reviews. Demo prices are labelled as demo prices.

## 2. Colour tokens

| Role | Hex | Use |
|---|---|---|
| Navy ink / ground | `#0b1f3a` | Headings, body ink, top strip, department bar, footer, dark bands |
| Navy hover | `#152d4e` | Hover on navy buttons |
| Yellow (primary action) | `#f5b301` | Add to cart, Search, Browse all, selection, focus ring |
| Yellow hover | `#e0a200` | Hover on yellow buttons |
| Yellow text on white | `#b47f00` | Large text or decorative only: **3.2:1 on white, never for body-size text** |
| Yellow tint | `#fffbeb` | Menu row hover |
| Surface | `#ffffff` | Page, cards, drawers |
| Surface soft | `#f8fafc` / `#f1f5f9` / `#eef2f7` | Image wells, search field, chips |
| Hairline | `#e2e8f0` | Card borders, dividers |
| Strong border | `#cbd5e1` | Inputs, secondary buttons |
| Secondary text | `#475569` | Descriptions (7.5:1 on white) |
| Muted text | `#64748b` | Captions, SKU labels (4.8:1 on white, never below 12px) |
| WhatsApp / in stock | `#15803d`, hover `#166534` | WhatsApp actions, quote requests, In stock |
| Sale | `#d91419` | Save X% badge only |
| Low stock | `#b45309` | Low stock label |

Never violet, purple or lavender anywhere.

## 3. Type

| Role | Face | Notes |
|---|---|---|
| Display (`.gold-display`) | Barlow Condensed 700–800, often italic, uppercase | Hero, section titles, logo lockup. Tracking `0.02–0.05em` on uppercase |
| Body and UI | Inter 400–800 | Product titles 15px extrabold, UI 14px semibold |
| Model codes, SKUs | JetBrains Mono 500 | Data only, never decoration |
| Prices | Inter extrabold + `.tabular` | Always tabular numerals |

Inputs are at least 16px on phones (no iOS zoom).

## 4. Layout

- Container `.gold-wrap`: `max-width: 1280px`, gutter 20px (16px under 640px).
- Product grid: 4 columns desktop, 2 tablet, 1 phone; `gap: 20px`.
- Radius: buttons and inputs 8px (`rounded-lg`), cards 16px (`rounded-2xl`), chips 4–6px.
- Elevation: cards use a hairline plus a faint navy shadow; popovers and drawers use the larger shadow.
- Header is sticky; `scroll-padding-block-start: 168px` keeps anchors clear of it.
- Tap targets 44px minimum on phones.

## 5. Components

1. **Header (from Pro, in Gold colours):** navy strip (address, free delivery threshold, WhatsApp phone) → white row (logo lockup, department-scoped search with a yellow Search button and live results with Add buttons, Shop pickup, Shortlist with count, navy Cart button with count and subtotal) → navy department bar (yellow "All departments" menu, five departments, Brands menu, Deals, Bulk quotes). `Ctrl/⌘ K` focuses search.
2. **Product card:** badge and shortlist toggle, 4:3 image with Quick view, brand and model, two-line title, stock dot and SKU, price. **Primary action is direct:** Add to cart (yellow) for priced items, Request a quote (green) for quote-only, Ask about restock (navy) for out of stock. A square arrow button opens the product page.
3. **Hero:** workshop photograph with a navy scrim, heavy italic headline, and one static flagship product plate (photo, price, Add to cart). No slider.
4. **Brand ribbon, trust strip, tabbed shelf, everyday shelf, department grid, hard-hat closing band.**
5. **Drawers:** cart, shortlist, pickup, mobile menu slide from the right; WhatsApp button lifts above any sticky bottom bar.

## 6. Motion

- Curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Button press 120ms scale 0.98; card hover lift 3px and image zoom 1.04 at 180/360ms (pointer devices only); header dropdowns enter 180ms from scale 0.97 at the trigger corner; drawers 300ms.
- `transform` and `opacity` only; no carousels, no timed tabs, no scroll-triggered fades.
- `prefers-reduced-motion`: transforms off, short opacity fades kept.
