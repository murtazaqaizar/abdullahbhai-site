# Abdullah Bhai & Sons (ABS) — Storefront Product Specification

**Client:** Abdullah Bhai & Sons (`ABS`)
**Location:** Shop # 37-38, Bank Arcade, Serai Road, Karachi, Pakistan
**Phone / WhatsApp:** `0324-2805289` (`https://wa.me/923242805289`)
**Email:** `hasnainjuzer00@gmail.com`
**Back-Office Software:** `abdullah-inventory-software` (Next.js 16 + Prisma + Supabase PostgreSQL) — *remains untouched during storefront prototyping until client approval.*

---

## 1. Purpose & Audience

Abdullah Bhai & Sons operates on Serai Road, Karachi's core industrial and hardware trading hub. The storefront serves **two complementary buyer groups** without looking like a generic Shopify template:

1. **Retail & Workshop Buyers (B2C):** Mechanics, technicians, electricians, fabricators, and DIY users ordering tools with transparent PKR pricing, clear specs, and fast Cash on Delivery (COD), IBFT Bank Transfer, or Shop Pickup.
2. **Contractors, Factories & Hardware Resellers (B2B / Bulk):** Trade buyers who need multi-line price quotes, heavy machinery inquiries, or stock checks directly on WhatsApp.

---

## 2. Live Catalog Scope (Verified from Inventory Database)

The back-office database currently holds **537 active SKUs** (**362 in stock** across `Shop` and `Warehouse` locations) across **4 brands**:

| Brand | Active SKUs | Representative Product Lines |
|---|---:|---|
| **INGCO** | 467 | 20V/42V Cordless Tools, Rotary Hammers, Demolition Breakers, Inverter Welding Machines, Pressure Washers, Vacuums, Hand Tool Sets |
| **WADFOW** | 39 | Diagonal/Long-Nose Pliers, Utility Knives, Wire Cup Brushes, Measuring Tapes, Saws, Caulking Guns |
| **TOTAL** | 23 | Cordless Tools, Angle Grinders, Impact Drills, Socket Sets, Crimping Pliers, Spirit Levels, Pipe Wrenches |
| **FIXTEC** | 8 | Variable-Speed Angle Grinders (4" & 5"), Blowers (400W & 600W), Rotary Hammer (800W), Impact Drill (600W) |

### 2.1 Storefront Department Mapping (9 Clean Departments)
Because the inventory DB uses 436 item-level categories (`Angel Grinder 1100w`, `combination pliers`, etc.), the storefront groups products into **9 clear departments** alongside **Shop by Brand**:

1. **01 · Cordless Tools** — 20V & 42V drills, impact wrenches, drivers, blowers, circular saws
2. **02 · Power Tools** — Angle grinders, rotary hammers, demolition breakers, electric planers, heat guns
3. **03 · Hand Tools** — Pliers, adjustable & pipe wrenches, screwdriver sets, hammers, knives, snips
4. **04 · Tool Sets & Kits** — 25-pc to 218-pc combination tool kits, socket sets, insulated sets
5. **05 · Welding & Heavy Workshop** — Inverter MMA welders, plastic tube welders, drill presses, drywall sanders, tool carts
6. **06 · Pressure Washers & Vacuums** — 1400W–2000W washers, 12L–30L wet/dry & cordless vacuums, rotary brushes
7. **07 · Air & Pneumatic Tools** — Air impact wrenches, air ratchet wrenches, air grease lubricators, washing guns
8. **08 · Measuring & Layout** — Steel & fiberglass tapes, spirit levels, AC/DC clamp meters
9. **09 · Gardening, Storage & Accessories** — Cordless grass trimmers, lawn mowers, tool bags, drill/masonry bits, wire brushes

---

## 3. Dual Commerce Model & Security Boundary

- **Strict Cost Privacy:** `Product.latestCostPaisa` in the back-office DB is **private purchase cost** and must **never** be exposed to the storefront, API responses, or client bundles.
- **Three Product Card / PDP States:**
  1. **Standard Retail (Priced / On Sale):** Shows PKR retail price (optional strikethrough compare-at price + `Save X%` badge), `Add to Cart`, `Order on WhatsApp`, and `Save to Shortlist`. *(Prototype uses rounded illustrative PKR demo prices clearly labeled as demo prices.)*
  2. **Bulk / Heavy Quote-Only:** Hides cart purchase buttons and displays **`Request Quote on WhatsApp`** (e.g., high-ticket Inverter MMA Welding Machines, industrial air lubricators, or bulk orders).
  3. **Out of Stock (`0` stock):** Keeps product discoverable in catalog with an `Out of Stock` badge and **`Inquire on WhatsApp`** CTA for restock / alternative model checks.

---

## 4. No-Gateway Checkout, Delivery & WhatsApp Flows

### 4.1 Checkout & Payment Methods (Zero Payment Gateway)
- **Guest Checkout (Zero Login Friction):** Name, Phone / WhatsApp, City, Full Delivery Address, Order Notes.
- **Fulfillment Toggle:**
  - **Nationwide / Karachi Delivery:** Flat shipping fee below threshold; **Free Shipping on orders over Rs. 4,999**.
  - **Shop Pickup:** Free pickup at **Shop # 37-38, Bank Arcade, Serai Road, Karachi** (with interactive Shop Pickup info drawer).
- **Payment Options:**
  1. **Cash on Delivery (COD)** — Pay cash when parcel arrives.
  2. **Bank Transfer / IBFT** — Displays shop bank/IBFT instructions; customer shares transfer receipt on WhatsApp to confirm dispatch.
  3. **Pay at Shop Pickup** — Reserve order online and pay at Bank Arcade counter on collection.
- **Order Confirmation & Lookup:** Generates a readable reference (`ABS-2026-XXXX`) with a one-click **`Confirm Order on WhatsApp`** summary button, plus a dedicated **Order Status Lookup** page (Order # + Phone).

### 4.2 WhatsApp Integration Touchpoints
Every WhatsApp action links to `https://wa.me/923242805289?text=...` with structured, readable context:
1. **Floating WhatsApp FAB:** Context-aware prefill containing current page title and URL.
2. **Product Detail Page (`Order on WhatsApp` / `Request Quote`):** Brand, product name, model code, SKU (`PRD-XXXX`), selected quantity, and page link.
3. **Slide-Out Cart Drawer (`Order Entire Cart on WhatsApp`):** Itemized list (`Qty × Brand Model — Price`), subtotal, shipping status, and customer note.
4. **Contractor Shortlist Drawer (`Send Shortlist for Wholesale Quote`):** Multi-SKU inquiry list with quantities for contractor/reseller pricing.
5. **Order Confirmation (`Confirm Order on WhatsApp`):** Order reference, fulfillment mode, payment method, and total.

---

## 5. Contractor Shortlist & Moderated Reviews

- **Contractor Shortlist:** Lightweight saved-items drawer (persisted in `localStorage` in prototype) allowing technicians and procurement teams to bookmark tools, adjust quantities, and export an instant WhatsApp bulk quote request.
- **Customer Reviews (Honest & Moderated):**
  - Rating breakdown histogram (1–5 stars), `Verified Buyer` badge, optional photo upload, sort controls (`Most Recent`, `Highest Rating`, `With Photos`).
  - Submitted reviews enter a **Pending Owner Moderation** state before publishing publicly.
  - **Zero fabricated reviews:** Where no real reviews exist yet, the UI displays an honest empty state inviting the first verified customer review.

---

## 6. Future Back-Office Software Connection (Post-Approval)

`abdullah-inventory-software` will **only** be modified after the client approves the storefront design and prototype:
- Online orders will land in a dedicated **Online Orders (Pending Confirmation)** queue (or `OPEN` Quotation) so counter staff/owner confirm availability and payment via phone/WhatsApp **before** converting to an `Invoice` and deducting `StockMovement`.
- A public retail price (`retailPricePaisa`, `compareAtPricePaisa`, `isQuoteOnly`, `storefrontDescription`, `storefrontImages`) layer will be added cleanly alongside `Product` without altering accounting or `latestCostPaisa` logic.

---

## 7. Assumed / Unconfirmed Items (Marked for Client Confirmation)

The following placeholders are used cleanly in V1 and tracked for confirmation before V5 launch:
- **Opening Hours:** Assumed `Mon–Sat · 10:00 AM – 8:00 PM` (Serai Road standard; marked as placeholder).
- **PKR Retail Prices:** Rounded illustrative demo prices in V1–V4; clearly labeled as prototype demo prices.
- **Product Imagery:** Real stand-in Wikimedia Commons tool/workshop photography until ABS supplies manufacturer/studio product photos.
- **Warranty & Return Policy Copy:** Standard checking/manufacturer warranty wording pending owner sign-off.
- **Domain & Social Links:** Canonical domain and Facebook/Instagram handles pending client input.
