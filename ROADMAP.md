# Abdullah Bhai & Sons (ABS) — 5-Version Delivery Roadmap

This project is structured into **5 clear, incremental versions** so the client and team can review wireframes and visual direction first, verify every interactive shopping flow in the prototype, and only touch the back-office inventory software (`abdullah-inventory-software`) once the storefront is approved.

---

## Version 1 — Wireframes, Design System & Visual Direction *(Current Deliverable)*

**Goal:** Lock the information architecture, bespoke visual language, and cross-device wireframes before writing application scaffolding.

**Deliverables:**
- `PRODUCT.md` — Complete storefront scope, 9-department taxonomy mapped from ABS's 537 live SKUs, no-gateway checkout rules, WhatsApp touchpoints, review moderation policy, and client-confirmation checklist.
- `DESIGN.md` — Custom **"Precision Workshop Catalogue"** visual system built around the real ABS logo (`#1E2226` / `#D91419` / `#960101` + `#F5F4F0` drafting ground), WCAG contrast verification, typography scale, and Emil Kowalski motion tokens.
- `ROADMAP.md` — Full 5-version build plan.
- `v1-design-board/` — Interactive browser review board with 3 tabs:
  1. **Interactive Wireframes (6 Screens, Desktop + Mobile 390px toggle):** Homepage, Shop & Sidebar Filters, Dual-Mode PDP (Standard Retail vs. B2B Quote-Only + Zero-Overlap Sticky Bar), Cart & Contractor Shortlist Drawers, No-Gateway Checkout + Confirmation, Order Lookup & Serai Road Showroom.
  2. **Visual Design System:** Live ABS logo lockups, color & contrast tokens, typography & `tabular-nums` specimens, interactive buttons, Department-scoped search bar, Rs. 4,999 Free-Shipping progress meter, all 4 Spec-Sheet Product Card states, honest Review widget spec, and Serai Road pickup card.
  3. **High-Fidelity Visual Preview:** Working interactive storefront homepage preview populated with real ABS SKUs, real ABS logo, local stand-in tool photography, working brand filter pills, Quick View modal, live Cart Drawer, live Shortlist Drawer, and real `wa.me/923242805289` links.

---

## Version 2 — Core Next.js Storefront & Filterable Catalog

**Goal:** Stand up the production-ready Next.js App Router + TypeScript + Tailwind CSS v4 codebase and complete catalog browsing/filtering.

**Planned Scope:**
- Next.js 16 + TypeScript + Tailwind CSS v4 project structured to mirror `abdullah-inventory-software` conventions.
- Representative prototype dataset of **36–40 real stocked SKUs** exported safely from ABS (covering `INGCO`, `WADFOW`, `TOTAL`, `FIXTEC` across all 9 departments — zero `latestCostPaisa` included, clearly marked demo PKR pricing).
- **Homepage:** Utility bar, sticky Command Header with department-scoped live predictive search (`Products + Brands + Departments`), Asymmetric Split Hero, 9-Department Bento Matrix, 4-Brand Authority Strip, Featured Tools grid, Dark B2B Wholesale Desk band, Serai Road Showroom band, Architectural Footer.
- **Catalog (`/shop`), Department (`/departments/[slug]`), and Brand (`/brands/[slug]`) pages:** Left filter rail (Department, Brand, Availability counts, PKR Price Range slider), active filter chips, 9-option sort, Grid/List view toggle, Quick View modal, and clean numbered pagination.

---

## Version 3 — Dual-Mode Product Detail Pages, Contractor Shortlist & Moderated Reviews

**Goal:** Deliver deep product inspection, both B2C retail and B2B quote journeys, honest moderated reviews, and contractor shortlisting.

**Planned Scope:**
- **Dual-Mode PDP (`/products/[slug]`):**
  - **Standard Retail PDP:** Vertical multi-image gallery + hover zoom, brand/model/SKU strip, stock badge (`In Stock` / `Low Stock`), quantity stepper, `Add to Cart`, `Order on WhatsApp` (prefilled with Brand + Model + SKU + Qty), `Save to Shortlist`, Shop Pickup drawer trigger (`Shop # 37-38, Bank Arcade, Serai Road`), technical specifications table, and Related Tools.
  - **B2B Quote-Only & Out-of-Stock PDP:** Replaces cart controls with structured `Request Bulk / Trade Quote on WhatsApp` or `Inquire Restock on WhatsApp` flow.
  - **Zero-Overlap Sticky Bottom Bar:** Appears when scrolling past the buy box and automatically offsets the floating WhatsApp FAB above it.
- **Customer Reviews System:** Star distribution histogram, filter/sort controls, `Write a Review` modal/drawer with optional photo upload preview, `Verified Buyer` badge support, and `Pending Owner Approval` moderation status (no fabricated reviews).
- **Contractor Shortlist Drawer:** Persistent multi-SKU quote list with quantity adjustments and one-click `Send Shortlist on WhatsApp`.

---

## Version 4 — Slide-Out Cart, No-Gateway Checkout, WhatsApp Orders & Order Lookup

**Goal:** Complete the end-to-end no-gateway ordering experience, WhatsApp order export, and post-order lookup.

**Planned Scope:**
- **Slide-Out Cart Drawer + `/cart` Page:** Live Rs. 4,999 free-shipping progress bar, item quantity steppers, order instructions note, `Order Entire Cart on WhatsApp` export, and `Proceed to Checkout`.
- **Guest Checkout (`/checkout`):** Zero-login form (Name, Phone/WhatsApp, City, Full Address, Delivery Note), `Delivery vs. Serai Road Shop Pickup` toggle, and 3 no-gateway payment modes:
  1. `Cash on Delivery (COD)`
  2. `Bank Transfer / IBFT` (manual bank details + WhatsApp receipt handoff)
  3. `Pay at Shop Pickup`
- **Order Confirmation & Lookup (`/orders/lookup`):** Generates readable order number (`ABS-2026-XXXX`), provides instant **`Confirm Order on WhatsApp`** button, and lets customers track status (`Pending Confirmation` → `Confirmed` → `Ready for Pickup / Dispatched`) by Order # + Phone.
- **Showroom & Policy Pages:** Serai Road Storefront info, Contact/Bulk Inquiry page, Warranty & Returns info.

---

## Version 5 — Polish, Full QA Finish Pass & Software Integration Spec

**Goal:** Bring the storefront to production craft standards and prepare the exact blueprint to connect it to `abdullah-inventory-software` after client sign-off.

**Planned Scope:**
- **Responsive & Visual Gate:** Full verification at `1440×900`, `1024×768`, `820×1180`, `768×1024`, `390×844`, and `320px` (zero horizontal overflow, zero colliding controls, `44px+` mobile tap targets, zero broken images).
- **Accessibility & Motion Audit:** Full keyboard navigation, focus-visible rings, ARIA labels, `prefers-reduced-motion` verification, Emil Kowalski animation review (`transform`/`opacity` only, 60fps).
- **Quality & Performance Audit:** `impeccable` critique & polish pass, `web-quality-audit`, Core Web Vitals optimization (`next/image`, font preloading, zero layout shift).
- **`INTEGRATION-SPEC.md` (Software Sync Blueprint):** Exact Prisma schema additions (`retailPricePaisa`, `compareAtPricePaisa`, `isQuoteOnly`, `storefrontDeptId`, `OnlineOrder`, `ProductReview`), secure API contract (strictly excluding `latestCostPaisa`), and workflow mapping `OnlineOrder` → Owner/Staff confirmation → `Invoice` & `StockMovement` inside `abdullah-inventory-software`.
