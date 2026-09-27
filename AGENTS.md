# Manora Design System & UI Framework Guidelines

This document defines the strict UI framework, design system tokens, and architectural conventions for the **Manora** project. All future code additions, page additions, and component modifications MUST strictly adhere to these rules.

---

## 1. Visual Aesthetics & Tone
- **Aesthetic Direction:** Understated luxury, architectural minimalism, clean Scandinavian/Mediterranean real estate warmth.
- **Background Integrity:** The default canvas background is **`--paper: #f7f8f5`**. Never introduce contrasting blocky container backgrounds unless specifically asked. Sections must flow naturally into each other.
- **No Generic Frameworks:** Maintain the clean, dependency-free vanilla CSS/JS stack. Do not inject external utility frameworks like Tailwind or Bootstrap.

---

## 2. Design Tokens (`styles.css`)

### Color Palette
- Canvas / Paper: `#f7f8f5` (`--paper`)
- Primary Surface: `#ffffff` (`--white`)
- Ink / Primary Text: `#171b17` (`--ink`)
- Muted / Secondary Text: `#777d75` (`--muted`)
- Hairline Borders: `#e4e7e1` (`--line`)
- Forest Green Accent: `#315f28` (`--green`)
- Deep Green Hover: `#254b20` (`--green-dark`)
- Subtle Tint: `#e9eee6` (`--soft-green`)

### Typography (Strict 2-Font System)
- **Main Font:** `"Figtree", sans-serif` (`--sans`) — dominates all body copy, UI, and standard headings.
- **Editorial Serif:** `"Instrument Serif", serif` (`--serif`) — reserved exclusively for italic emphasis accents.
- *No other fonts are permitted in the project.*
- **Heading Convention:** All major headings feature a dual-font structure:
  - Base words in Sans (`font-weight: 460 - 520`, tight negative tracking `-0.04em` to `-0.055em`).
  - Accent / emphasis words enclosed in `<em>...</em>` rendered in Instrument Serif italic (`font-weight: 400`, `letter-spacing: -0.015em`).
- **Body Copy:** Base font size `16px` (`--body-size`), line height `1.65`, and tailored variable weight `450` (`--body-weight`) for crisp, comfortable editorial readability.
- **Section Labels (Eyebrow):** Small uppercase label (`font-size: 10px - 11px`, `letter-spacing: 0.13em`, `text-transform: uppercase`, `color: #777f74`, `font-weight: 560`).

### Layout & Sizing
- **Main Container:** `.page-wrap` (`width: min(var(--page-max), calc(100% - var(--page-gutter) * 2)); max-width: 1200px; margin: 0 auto;`).
- **Edge Breakouts:** Full-bleed interactive sections (e.g. Hero, Services stage, Testimonial) break out to full viewport width using `width: 100vw; margin-left: calc(50% - 50vw); margin-right: calc(50% - 50vw);`.
- **Corner Radii:**
  - Small pills & tags: `30px - 50px` or `100px`
  - Cards: `14px - 16px` (`--radius`)
  - Curved service pills: `999px` (perfect stadium/capsule)
- **Stats Section Constraint:** `.stats-grid` is intentionally capped at `max-width: 900px; margin: 54px auto 0;` (and `70px` in `.intro-section`) to keep the 3 stat cards compact and focused, rather than stretching across the full 1200px width.

---

## 3. Component Conventions

### Buttons & Interactive Elements
- **Primary Button (`.button`):** Rounded pill (`border-radius: 100px; min-height: 42px; padding: 0 20px; background: var(--green); color: white;`). Hover: `background: var(--green-dark); transform: translateY(-1px);`.
- **Secondary Button (`.button-light`):** White background, dark text, dark green hover.
- **Outline Button (`.button-outline`):** Transparent background, hairline border (`#d8ddd4`), green hover with arrow `↗`.
- **Circle Icon Buttons:** `42px` round, subtle gray hover (`#eaede7`).

### Property & Blog Cards
- **Property Cards:** White background (`background: #fff; border-radius: 15px; padding: 14px;`).
  - Image wrapper with `aspect-ratio: 1.25; border-radius: 11px; overflow: hidden;`.
  - Hover zoom: `transform: scale(1.045); transition: transform 0.5s ease;`.
  - Status pill at top-left of image (`background: rgba(255,255,255,0.94); border-radius: 30px; font-size: 9px;`).
  - Bed/Bath/Size meta badges with subtle hairline borders and SVG icons.
- **Blog Cards (Listing Page):** Clean image on top, date/read-time metadata row, concise title, and `Read article ↗` link.
- **Blog Section (Homepage):** 2-column featured layout:
  - Left column: Large vertical featured card with full-bleed cover image, dark bottom gradient, and white title/metadata.
  - Right column: Stack of 3 horizontal white cards with metadata and title on the left, and landscape image thumbnail on the right.

### Property Search & Filter Card (`.property-filter-card`)
- **Container:** Elevated white floating card (`background: #ffffff; border: 1px solid var(--line); border-radius: 20px; padding: 28px 32px 24px; width: 100%; max-width: 100%; margin: 32px 0 44px;`) spanning the full 1200px container width inside `.page-wrap`.
- **Header:** Clean and compact — heading omitted to maximize vertical efficiency and visual harmony with page headings.
- **4-Field Query Grid:**
  1. `Looking for`: text input (`placeholder="Enter type or keyword"`).
  2. `Price`: styled dropdown featuring **exactly 15 options** ranging from ₦1M to ₦10B+ Naira:
     - `Price (Any)`, `₦1M – ₦10M`, `₦10M – ₦30M`, `₦30M – ₦60M`, `₦60M – ₦100M`, `₦100M – ₦250M`, `₦250M – ₦500M`, `₦500M – ₦750M`, `₦750M – ₦1 Billion`, `₦1 Billion – ₦2 Billion`, `₦2 Billion – ₦3.5 Billion`, `₦3.5 Billion – ₦5 Billion`, `₦5 Billion – ₦7 Billion`, `₦7 Billion – ₦10 Billion`, `₦10 Billion+`.
  3. `Locations`: styled dropdown featuring core Nigerian metropolitan centers (`Location (All)`, `Lagos`, `Abuja`, `Port Harcourt`, `Ibadan`, `Enugu`, `Calabar`, `Benin City`, `Uyo`, `Kano`, `Warri`).
  4. `Number of rooms`: styled dropdown with double chevron `↕` (`Number of rooms`, 2 Bed rooms, 3 Bed rooms, 4 Bed rooms, 5+ Bed rooms, 6+ Bed rooms).
- **Control Styling:** Soft neutral background (`#f4f5f2`), `border-radius: 12px`, `height: 48px`, with forest green focus glow and stacked double-chevron `↕` SVG.
- **Bottom Filter Bar:**
  - `Reset filters` button (`.prop-filter-reset-btn`): clean pill button with circular reset arrow SVG, clearing all active inputs, keyword chips, and restoring full listing results.
  - Dynamic Active Chips (`.prop-filter-active-chips`): keyword tags generated dynamically when search terms or filter criteria are selected. Styled in sophisticated ash/grey luxury pills (`#ebeeed`, border `#d5dad1`, text `#383e35`), each featuring a 1-click removal `×` trigger.
  - Live Real-Time Filtering: client-side evaluation executes on keystroke/change, eliminating the need for a redundant search button.
- **Live Filtering & Empty State:** Live client-side evaluation matching any combination of type query, 15-tier price bracket, Nigerian city, and room count. Renders a dedicated empty state with a 1-click `Reset filters` action if no residences match.
- **Deployment:** Featured on all listing stages where properties are browsed: Properties Listing (`/properties/`), Homepage Residences Section (`/`), and Single Agent Portfolio (`/agents/:slug`).

### Services Carousel (5-Card Curved Stage)
- 5 cards visible across the viewport with active center card (`data-offset="0"`) flanked by `±1` and `±2`.
- Elongated stadium pills (`border-radius: 999px`).
- Labels placed **underneath** each pill (`Sans <em>Serif Italic</em>`).
- Soft horizontal edge fade via `-webkit-mask-image: linear-gradient(...)`.
- Multi-input interaction: smooth wheel scroll, touch/drag swipe, card click-to-center, and center-flanking arrow buttons.
### How It Works (Steps Section)
- All steps (Step 01, 02, 03) must strictly maintain the **1:1 square aspect ratio** of Step 02 (`aspect-ratio: 1 / 1; object-fit: cover;`).
- Card height must remain stable with zero vertical stretching or layout shift when switching tabs.

### Reviews / Testimonials Section (Clean Avatar Cluster & Interactive Quote)
- **Layout:** Centered single-column reading container (`max-width: 920px; margin: 0 auto; text-align: center;`) on seamless `--paper: #f7f8f5` canvas.
- **Header:** Eyebrow `TESTIMONIALS` followed by dual-font heading (`What our <em>clients</em><br>say about Manora`).
- **3-Avatar Cluster (`.reviews-avatars-row`):**
  - Center active reviewer: circular `82px` portrait, `border: 3px solid #ffffff`, elevated shadow (`box-shadow: 0 10px 28px rgba(23, 27, 23, 0.12)`).
  - Flanking prev/next avatars: circular `52px` portraits, `opacity: 0.52`, scaled down (`scale(0.9)`), interactive on click to rotate reviewers. Hover gently brightens and enlarges (`opacity: 0.88`, `scale(0.98)`).
- **Quote & Controls Row (`.reviews-content-wrap`):**
  - Flanking rounded-rect arrow buttons (`46px` square, `border-radius: 12px`, `border: 1px solid var(--line)`, white background). Hover lifts `-2px` with forest green border and icon.
  - Quote: centered editorial paragraph (`max-width: 680px; font-size: clamp(17px, 1.85vw, 21.5px); line-height: 1.62;`).
  - Author: bold client name (`16px`, weight 600) and subtitle (`13px`, `var(--muted)`).
  - Smooth animation: cross-fades and translates (`opacity: 0` $\leftrightarrow$ `1`, `translateY(8px)` $\leftrightarrow$ `0`) on reviewer switch.
  - Mobile behavior: on small screens (`≤720px`), arrows smoothly reposition centered beneath the author info with comfortable touch targets.

### FAQ Accordion (Centered Floating Pill Cards)
- **Layout:** Centered single-column container (`max-width: 820px; margin: 0 auto;`) on seamless `--paper: #f7f8f5` canvas.
- **Header:** Centered dual-font title (`Find what <em>you’re</em><br>curious about`) with uppercase `FAQ'S` eyebrow.
- **Cards:** Individual white floating cards (`background: #ffffff; border-radius: 14px; padding: 22px 28px;`) separated by `12px` vertical gaps with soft ambient shadow.
- **Circular Green Icon:** `28px` circular badge (`background: var(--green)`) with white SVG icon:
  - Closed state: white plus sign `+`.
  - Open state: vertical line dynamically transitions (`transform: scaleY(0); opacity: 0;`), morphing smoothly into a clean horizontal minus sign `−`.
- **Accordion Behavior & Fluid Motion:**
  - The first item is open by default (`i === 0 ? "open" : ""`).
  - Single-open accordion: opening any item automatically closes any currently open item for a calm, distraction-free reading flow. Clicking an open item toggles it closed.
  - Fluid zero-delay height transition powered by CSS Grid (`grid-template-rows: 0fr` $\leftrightarrow$ `1fr`) with luxury easing `cubic-bezier(0.16, 1, 0.3, 1)` and inner content fade (`opacity: 0` $\leftrightarrow$ `1`, `translateY(-4px)` $\leftrightarrow$ `0`), eliminating fixed max-height delays or awkward snapping.
- **Page Placement Convention:** FAQ is purposefully placed only on **Home (`/`)** and **Contact Us (`/contact-us`)**. It is intentionally omitted from Detail, Profile, About, Properties, and Blog listing pages to prevent repetitive cognitive fatigue.

### CTA Banner Card (Dual Flank Residences)
- **Container:** Rounded luxury card (`border-radius: 22px; min-height: 450px;`) with misty mountain background (`assets/cta-bg.png`).
- **Flank Residences:** Two modern villa structures positioned on the bottom corners (`bottom: 0`), reaching ~96% card height (`max-height: 465px`):
  - Left villa (`assets/cta-building-left.png`) with balconies aligning against the outer left edge and architectural chimney facing inward toward the center at `left: 0`.
  - Right villa (`assets/cta-building-right.png`) with architectural chimney facing inward toward the center and balconies aligning against the outer right edge at `right: 0`.
- **Atmospheric Grading:** Balanced atmospheric radial and linear gradient overlay on `z-index: 2` over the buildings (`filter: brightness(0.92) contrast(0.97)`), striking the optimal balance between natural mountain mist vibrancy and high typographic readability.
- **Centered Typography (`z-index: 3`):**
  - Eyebrow: `GET STARTED` (uppercase, tracked `0.14em`, semi-transparent white).
  - Heading: Dual-font `Start your <em>property</em><br>search today` (`font-size: clamp(34px, 4.4vw, 52px)`).
  - Subtitle: `Connect with our expert agents today and take the first step toward owning your dream property.`
  - Button Row: Dual pill buttons without arrows:
    - Primary Green Pill: `Contact us` (`var(--green)`).
    - Secondary White Pill: `What we do` (`#ffffff`, dark text).
- **Page Placement Convention:** CTA banner is featured on primary discovery pages (**Home, About Us, Properties, Agents, Blogs, 404**). It is intentionally excluded from **Contact Us** (where the inquiry form is already the primary action) and **Single Detail/Profile pages** (Property Detail, Agent Profile, Blog Detail) to maintain immersive, page-specific focus.

---

## 4. Application Architecture & Routing
- **Vanilla SPA Architecture:** Single entry point `index.html` with dynamic client-side rendering via `app.js`.
- **Navigation Interception:** All internal links starting with `/` are intercepted with `history.pushState` and `render()`, preventing full page reloads.
- **Static Fallback Directories:** Every route (`/properties/`, `/about-us/`, etc.) must have its own directory containing an `index.html` fallback to ensure compatibility with static file servers (like VS Code Live Server on port 5500) and static hosting without 404 errors.

---

## 5. Animations & Dynamic Motion System

### Scroll-Triggered Reveal Animations
- **Standard Class:** `.reveal` transitioning to `.reveal.is-revealed`.
- **Easing Curve:** `cubic-bezier(0.16, 1, 0.3, 1)` (luxury deceleration curve).
- **Subtle Elevation:** `translateY(26px)` to `translateY(0)` with opacity fade. Avoid large, jarring translations.
- **Staggered Orchestration:** Grids (`.properties-grid`, `.stats-grid`, `.agents-grid`, `.blogs-grid`, `.faq-list`) employ staggered delays (`0.04s`, `0.12s`, `0.20s`) to create a cascading reveal without causing cumulative layout shift.
- **Hero Entrance:** The hero typographic elements (eyebrow, title, copy, button row, tags) animate on mount via `@keyframes heroFadeUp`.

### Animated Number Counters (Count-Up Effect)
- **Markup Convention:** Elements contain `data-count-target="<number>"` and `data-count-suffix="<suffix>"`.
- **Viewport Observer:** Triggered once the container crosses the viewport threshold via `IntersectionObserver`.
- **Interpolation:** 1600ms duration driven by `requestAnimationFrame` with quintic ease-out deceleration (`1 - Math.pow(1 - progress, 4)`).
- **Numeral Stability:** `.stat-number` must maintain `font-variant-numeric: tabular-nums;` to guarantee fixed character width during counting and avoid horizontal text wobble.
- **Accessibility:** Must strictly respect `@media (prefers-reduced-motion: reduce)` by immediately displaying target values without transitions.

