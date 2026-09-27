# Manora Design System & UI Consistency Rule

## Critical UI Directives
1. **Background Consistency:** The site background is `--paper: #f7f8f5`. Never place contrasting rectangular block backgrounds behind sections (such as `#eef1eb`). All sections must flow continuously on `#f7f8f5`.
2. **Typography (Strict 2-Font System):**
   - **Main Font:** `Figtree` (`"Figtree", sans-serif`) — dominates all body copy, UI components, navigation, buttons, and primary headings.
   - **Editorial Serif:** `Instrument Serif` (`"Instrument Serif", serif`) — used solely for italic emphasis accents (`<em>...</em>`).
   - *No other fonts are allowed in the project.*
   - Section Eyebrow: `10px - 11px`, uppercase, `letter-spacing: 0.13em`, `color: #777f74`.
   - Body Copy: Base size `16px`, line-height `1.65`, font-weight `450` for crisp legibility.
3. **Buttons:**
   - Pill radius `100px`.
   - Primary: `#315f28` green (`#254b20` on hover).
   - Secondary: White background with green hover.
   - Outline: Transparent with hairline border and arrow `↗`.
4. **Layout:**
   - Content container: `.page-wrap` (`max-width: 1200px; margin: 0 auto;`).
   - Stats Section Constraint: `.stats-grid` is intentionally capped at `max-width: 900px; margin: 0 auto;`.
   - Breakouts: Hero and Services stage break out to `width: 100vw; margin-left: calc(50% - 50vw);`.
5. **Services Section:**
   - Must remain a 5-card curved carousel with `border-radius: 999px` stadium pills.
   - Text labels positioned underneath each card.
   - Horizontal edge fade mask on sides.
   - Full multi-input navigation (wheel scroll, touch drag, card click, arrows).
6. **How It Works (Steps):**
   - All steps (01, 02, 03) must strictly maintain the **1:1 square aspect ratio** of Step 02 (`aspect-ratio: 1 / 1; object-fit: cover;`).
   - Zero height jumping or vertical stretching between tabs.
7. **Homepage Blog Section:**
   - Must use the 2-column featured layout: left column featured card (cover image, dark bottom gradient, white typography), right column 3 horizontal white cards (metadata and title on left, thumbnail image on right).
8. **Architecture & Routing:**
   - Client-side navigation in `app.js` with `history.pushState`.
   - Maintain static fallback directories with `index.html` for all routes to prevent 404 / "Cannot GET" on Live Server and static hosts.
9. **Animations & Counter System:**
   - Scroll reveals use `.reveal` and `.reveal.is-revealed` with luxury easing `cubic-bezier(0.16, 1, 0.3, 1)` and staggered child delays.
   - Number counter effects use `data-count-target` and `data-count-suffix` with `IntersectionObserver` and tabular numerals (`font-variant-numeric: tabular-nums`) to prevent text jitter.
10. **FAQ Accordion Structure & Fluid Motion:**
   - Centered single-column layout with individual floating white pill cards (`border-radius: 14px; padding: 22px 28px;`) separated by 12px gaps.
   - Forest green circular button (`28px`, `var(--green)`) with white SVG icon that smoothly transitions from plus `+` to minus `−` when expanded.
   - First item is open by default.
   - Single-open accordion: opening a new card closes any previously opened card. Clicking the open card closes it.
   - Zero-lag expansion powered by CSS Grid (`grid-template-rows: 0fr` ↔ `1fr`) with `.faq-answer-inner { overflow: hidden; }` and luxury `cubic-bezier(0.16, 1, 0.3, 1)` easing.
11. **CTA Banner Card (Dual Flank Residences):**
   - Centered luxury card (`border-radius: 22px; min-height: 440px;`) with misty mountain background (`assets/cta-bg.png`).
   - Flanked on the left and right bottom corners by architectural villa structures (`assets/cta-building-left.png` and `assets/cta-building-right.png`) with outer balconies and inward-facing chimneys, reaching ~96% card height.
   - Balanced atmospheric grading overlay at `z-index: 2` striking the optimal balance between natural mountain mist vibrancy and high typographic readability.
   - Centered dual-font typography (`Start your <em>property</em><br>search today`) with `GET STARTED` eyebrow and dual pill action buttons (`Contact us` in forest green and `What we do` in white).
12. **Reviews / Testimonials Section (Clean Avatar Cluster & Interactive Quote):**
    - Centered single-column layout on seamless `--paper: #f7f8f5` canvas.
    - 3-Avatar cluster: active reviewer centered at `82px` diameter, flanked by `52px` interactive prev/next avatars.
    - Flanked by rounded-rect arrow buttons (`46px` square, `border-radius: 12px`, white background) on desktop, wrapping beneath author on mobile.
    - Smooth cross-fade transition upon reviewer switch, populated with brand-aligned luxury real estate client reviews.
13. **Unified Standard Section Spacing Rhythm:**
    - Standard section vertical rhythm across all pages is governed by `--section-pad-y: 60px;` and `--section-spacing: 120px;` (mobile: `--section-pad-y: 38px;`).
    - Every standard section uses `padding: var(--section-pad-y) 0;` (with intro section top padding at `96px` and CTA bottom padding at `110px`), ensuring that the gap between ANY two consecutive sections across all 7 pages is consistently and exactly **120px** on desktop and **76px** on mobile. Never introduce ad-hoc 200px+ or 230px paddings.

