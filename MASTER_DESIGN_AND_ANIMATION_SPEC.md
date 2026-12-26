# Master Forensic Report & Integrated Portfolio Specification

> **Source Sites Audited (Live Chrome DevTools Inspection):**
> 1. [`https://guiferreira.com/en/`](https://guiferreira.com/en/) — Editorial Strategist (Astro + Lenis v1.3.27 + custom CSS-var scroll engine)
> 2. [`https://www.joseadrianbuctuanon.dev/`](https://www.joseadrianbuctuanon.dev/) — Builder Portfolio (Next.js App Router + Lenis + Rive 2D runtime)
> 3. [`https://ashishtewari.in/`](https://ashishtewari.in/) — Editorial-Craft Designer (Astro-in-WordPress + Lenis + GSAP/ScrollTrigger)
> 4. [`https://portfon.framer.website/`](https://portfon.framer.website/) — Clean Framer Bento (React + Framer Motion + Framer CMS)

This document records **every exact token, font, easing curve, animation rig, hover state, modal, scroll trigger, easter egg, and layout proportion** discovered across all 4 reference websites — followed by the **Unified Build Blueprint** showing exactly how to integrate the strongest features of all 4 into your Full-Stack Developer portfolio without copying any site's bugs or template flaws.

---

## Table of Contents
1. [4-Site Master Comparison Matrix](#1-4-site-master-comparison-matrix)
2. [Site 1 — guiferreira.com/en/ (Full Forensic Report)](#2-site-1--guiferreiracomen)
3. [Site 2 — joseadrianbuctuanon.dev (Full Forensic Report)](#3-site-2--joseadrianbuctuanondev)
4. [Site 3 — ashishtewari.in (Full Forensic Report)](#4-site-3--ashishtewariin)
5. [Site 4 — portfon.framer.website (Full Forensic Report)](#5-site-4--portfonframerwebsite)
6. [Complete Interaction & Animation Catalog (Cross-Site)](#6-complete-interaction--animation-catalog)
7. [Pitfalls & QA Flaws to Avoid](#7-pitfalls--qa-flaws-to-avoid)
8. [The Integrated Master Blueprint for Your Portfolio](#8-the-integrated-master-blueprint-for-your-portfolio)
9. [Exact Implementation Stack & Code Token Sheet](#9-exact-implementation-stack--code-token-sheet)

---

## 1. 4-Site Master Comparison Matrix

| Dimension | `guiferreira.com/en/` | `joseadrianbuctuanon.dev` | `ashishtewari.in` | `portfon.framer.website` |
|---|---|---|---|---|
| **Core Aesthetic** | Editorial strategist magazine (warm paper `#f2ede4` + obsidian `#0e0d12` + coral `#ff4f2b`) | Playful Swiss-engineered builder toybox (charcoal `#10110f` + bone `#f2f0e8` + acid lime `#c7ff3e`) | Editorial-craft portfolio (alabaster `#f4f2ee` + matte black `#0e0e0e` + glowing orange `#ff4d1f`) | Clean airy Framer bento (ice-grey `#f6f7fa` + cobalt royal blue `#365dff` glow + white cards) |
| **Framework & Motion** | Astro + **Lenis v1.3.27** + vanilla CSS-var scroll engine | Next.js (Turbopack) + **Lenis** + **Rive** (`@rive-app/canvas@2.54.0`) | Astro-in-WP + **Lenis** + **GSAP & ScrollTrigger** | Framer + **Framer Motion** + Framer CMS (`framercms`) |
| **Typography** | `Bricolage Grotesque Variable` (condensed bold) × `Fraunces Variable` (light serif) | `General Sans` (display) × `Quicksand` (body) × `IBM Plex Mono` | `Big Shoulders` × `Mona Sans` × `Inter Variable` × `Spline Sans Mono` / `Martian Mono` | Single-family `Inter Display` (`cv03`, `cv04`, `cv09`, `cv11`) |
| **Primary Easing** | `cubic-bezier(.22, 1, .36, 1)` | `cubic-bezier(.16, 1, .3, 1)` | `cubic-bezier(.16, 1, .3, 1)` & `cubic-bezier(.65, 0, .35, 1)` | Framer spring / ease-out presets |
| **Header Pattern** | Fixed transparent; flips dark/light via `data-theme="dark"`; active coral underline | Sticky → morphs into centered frosted-glass capsule pill on scroll | **Dual-header:** inline hero-card nav → frosted `#hd` glides down after hero + mega-dropdown | Absolute transparent (`top: 30px`), scrolls away (non-sticky) |
| **Button Signature** | `.btn` vertical **slot-machine rolling text** + `.sq` arrow rotating `45°` | `.pill` (`40px`/`56px`, `scale(.97)` active) + lime halo CTA | Pill CTA with embedded circular contrasting arrow badge | **Twin-pill `[Label][→]`** with dual-span vertical hover roll |
| **Hero Showstopper** | Full-bleed portrait → pinned **circular cyborg spotlight mask** + SVG signature draw | Jumping 3D Pixar character + dachshund + cycling role word + **sinusoidal wave marquee** | Glowing orange split panel + **70-frame cursor head-turn portrait** + `<h1>`/`</h1>` tags + CV card | Royal-blue portrait arch + `"DESIGNER"` mist backdrop + **scroll-docking stat cards** |
| **Work Showcase** | Pinned **color-morphing 12-card horizontal 3D deck** + outlined giant index numbers | Dual opposite-direction visual carousels + **8 filter pills w/ counts** + ruled index → `/work/[slug]` | **7 stacked ScrollTrigger cards** (`scale(.93)` + dark scrim underneath, alternating light/dark) | 4 tall stacked white cards (`520.8px`) + faint `01`–`04` numerals + eye badge |
| **Signature Human Touch** | Travel photos, bespoke **tech-campus cyclist footer illustration**, dual Contact/Speaking modal | **Boopable Rive avatar modal** (`"Main character energy"`) + **waving Rive footer** (`"Kamusta! ✦"`) | **Grin Easter egg** on hovering `"Write to me"` + real 2-page PDF résumé UX | Floating pastel client avatars + reaching-hands partnership card |

---

## 2. Site 1 — `guiferreira.com/en/`

### 2.1 Tech & Animation Stack
- **Framework:** Astro (`/_astro/index.DiGuByun.css`, `/_astro/page.DGRhADao.js` prefetch on hover/viewport/tap, `LabPage.astro_astro_type_script_index_0_lang.BJzXhemZ.js`).
- **Smooth Scroll:** Lenis v1.3.27 (`window.lenis`, `ResizeObserver`, virtual wheel/touch, smooth anchor navigation).
- **Motion Engine:** Zero GSAP/Framer/WebGL — pure vanilla JS writing CSS custom properties (`--v`, `--gs`, `--gy`, `--i`) driving `opacity`, `transform`, `stroke-dashoffset`, and 3D `rotateY`.
- **Fonts:** Self-hosted variable WOFF2 (`font-display: swap`):
  - `Fraunces Variable` (`100–900`, optical size `opsz`, normal & italic)
  - `Bricolage Grotesque Variable` (`200–800`, width `75%–100%`)
- **Routes:** `/` (PT), `/en/` (EN), `/zh/` (ZH).
- **Infra:** Hostinger CDN (`hcdn`), HTTP/3, Brotli.

### 2.2 Exact Design Tokens
```css
--paper: #f2ede4;         /* warm cream paper canvas */
--ink: #16141b;           /* rich charcoal-violet ink / dark surface */
--night: #0e0d12;         /* deepest obsidian section surface */
--mist: #aaa49d;          /* muted warm grey secondary text */
--accent: #ff4f2b;        /* vibrant vermilion / coral-orange */
--accent-ink: #16141b;
--bust-a: #d8cdc0;
--bust-b: #b3a596;
--bust-c: #16141b;
--bust-d: #2b2731;
--bust-line: rgba(242, 237, 228, .35);
--serif: "Fraunces Variable", "Fraunces", Georgia, serif;
--sans: "Bricolage Grotesque Variable", "Bricolage Grotesque", system-ui, sans-serif;
--ease: cubic-bezier(.22, 1, .36, 1);
--pad: clamp(1rem, 3vw, 3rem); /* ~46px at 1520w */
```
- **Radii:** Buttons/burger `10px`, square arrow `.sq` `8px`, contact modal `1.4rem (22.4px)`, focus ring `4px`.
- **Modal Shadow:** `0 2rem 6rem rgba(0, 0, 0, 0.55)`.
- **Focus Ring:** `outline: 2px solid var(--accent); outline-offset: 3px;`.
- **Typography Scale:**
  - Base body: `clamp(.95rem, .9rem + .2vw, 1.1rem)`, `line-height: 1.45`
  - `.eyebrow`: `0.68rem`, weight `600`, tracking `0.14em`, uppercase
  - `.h-stack` display: `clamp(2.6rem, 6.2vw, 7rem)`, `line-height: .88`, uppercase
    - Bold condensed sans (`<b>`): weight `800`, `font-stretch: 78%`, tracking `-.02em`
    - Light serif (`<i>`): `var(--serif)`, normal style, weight `300`, tracking `-.03em`
  - `.about__lead` (H2): `clamp(1.9rem, 3.7vw, 4.1rem)`, weight `300`, `line-height: 1.04`, tracking `-.03em`, `text-wrap: balance`
  - `.btn`: `height: 2.75rem (44px)`, `padding: 0 1.15rem`, `0.74rem`, weight `700`, tracking `.08em`, uppercase
  - `.duo--talks .duo__title`: `clamp(1.3rem, 2.3vw, 2.7rem)`, `line-height: .96`

### 2.3 Fixed Drafting Grid Overlay (`.grade`)
- `position: fixed; inset: 0; z-index: 30; pointer-events: none; mix-blend-mode: difference;`
- Auto-inverts across `#0e0d12` dark and `#f2ede4` paper sections!
- Contains hairline gridlines, `+` crosshairs, large faint circles, diagonal drafting line, and scroll-linked elements:
  - `.grade__arc`: rotates/draws via `stroke-dashoffset: calc(var(--gs, 0) * -1)`
  - `.grade__drift`: subtle vertical/horizontal drift
  - `.grade__tilt`: rotates `±3.5°`
  - `.grade__grow`: scales `1 → 1.3`
- Entry line-draw: `@keyframes pen-draw { to { stroke-dashoffset: 0 } }` (`2s cubic-bezier(.65,0,.2,1)` staggered by `--i`). Full `prefers-reduced-motion: reduce`.

### 2.4 Header & Mobile Drawer
- `header.nav`: `position: fixed; inset: 0 0 auto; z-index: 60; height: 81.16px; padding: 1.1rem var(--pad); background: transparent; backdrop-filter: none;`.
- Wrapper has `pointer-events: none`; children have `pointer-events: auto`.
- Dynamically toggles `data-theme="dark"` → flips text color between `#f2ede4` and `#16141b` (`transition: color .4s ease`).
- Active section link receives `#ff4f2b` `1.5px` underline (`text-underline-offset: .45em`).
- Hover underline: `text-decoration-color` transitions from transparent (`0.3s`).
- Desktop items: `"Gui"` SVG logo | `ABOUT`, `TESTIMONIALS`, `TALKS`, `PROJECTS`, `BOOK` | Globe + `EN` `<details>` dropdown (`Português`, `English`, `中文` w/ `#ff4f2b` active dot), `@gui.pro`, `#ff4f2b` `CONTACT` rolling-text button.
- Mobile (`390×844`): 2-bar bordered burger (`16px` top, `10px` bottom → widens to `16px` on hover; morphs to `×`) opens full-height dark drawer with `"MENU"` eyebrow and oversized `Fraunces` numbered links (`01 About` – `06 Contact`, orange numbers).

### 2.5 Hero & All 12 Sections
1. **Hero + Pinned Cyborg Spotlight Stage** (`#0e0d12`):
   - Entry: `.hero__intro > * { animation: h1-in 1s cubic-bezier(.2,.7,.2,1) calc(.15s + var(--i,0) * .12s) backwards; }`
   - Bottom-left: Google, Microsoft, Samsung, Amazon, Mercedes-Benz monochrome logos.
   - Bottom-right: 2× Apple Editor's Choice laurel badges + Stanford AI Certified bordered card.
   - **Scroll transformation:** Pins hero, opens a **circular `#ff4f2b`-ringed spotlight mask** (with outer dashed concentric circle) revealing `hero-cyborg.webp` in identical pose over a **dual opposite-direction marquee** (`"I BUILD PRODUCTS PEOPLE LOVE ·"` orange serif; `"MORE THAN 400 PROJECTS IN 21 COUNTRIES · SINCE 1999 ·"` white sans), then **draws a coral-orange handwritten `"Gui"` SVG scribble** over the face.
2. **Manifesto 1** (`#0e0d12`): word-by-word scroll-scrubbed opacity reveal + dual CTA pair (`TALK TO GUI` + `BOOK ME TO SPEAK`).
3. **About Me (`#sobre`)** (`#f2ede4`): 2-col split — left tilted portrait straightens on scroll; right scroll-scrubbed `Fraunces` H2 (`--v` live inline CSS var `0→1`), 2 paragraphs, 4-col hairline stats (`MORE THAN 400`, `21`, `MORE THAN 25`, `2x`). Followed by Manifesto 2 + italic orange `"Let's talk."`.
4. **Photos & Testimonials Pinned Stage (`#depoimentos`)** (`#0e0d12`): cycles `01/05`–`05/05` (Google, Amazon, Microsoft, Samsung, Stanford); **12 tilted travel/campus photos** drift in layered parallax, blur, and opacity around the centered blockquote.
5. **Talks Horizontal 3-Panel Accordion (`#palestras`)** (`#f2ede4`): `01` Ink (`#16141b`), `02` Stone (`#ddd8d0`), `03` Coral (`#ff4f2b`). Active panel expands smoothly and **fans out 3 stage photos horizontally**; collapsed panels compress them into a tilted deck.
6. **Stages Grid** (`#f2ede4`): 4-col hairline typographic grid (24 global events, random/active event highlighted in `#ff4f2b`).
7. **Full-Bleed Transition Banner**: Stanford steps photo (`team.webp`) + dark scrim + scroll-scrubbed statement + dual CTAs.
8. **Projects Color-Morphing 12-Card Horizontal Showcase (`#projetos`)**: pinned horizontal deck where the **active center card lifts vertically, straightens to 100% opacity, turns its giant outlined background numeral (`01`–`12`) to `#ff4f2b`, and morphs the entire section's background hue** (e.g., navy on Microsoft → dark olive-ochre on IKEA yellow). Flanking cards dip and recede in 3D perspective. Bottom hairline progress bar (`03 [orange bar] 12`).
9. **Book Section (`#livro`)** (`#f2ede4`): left stacked heading + `BUY ON AMAZON`; right 4-photo layered parallax collage.
10. **True 3D Cylindrical Client Logo Ribbon** (`#f2ede4`): 34 brands wrapped around a **CSS 3D rotating cylinder** with faded mirrored back-side text behind the front arc, separated by orange dots.
11. **Social Media 3D Coverflow** (`#f2ede4`): 7-card `rotateY` coverflow carousel with flanking cards dimmed and angled inward + underlined `LinkedIn`, `Instagram`, `YouTube` links.
12. **Footer** (`#16141b` with `#ff4f2b` curved top edge): giant statement, dual CTAs, **rotating circular stamp badge** (`"✦ CLICK HERE TO BUILD A F$#@! GREAT PRODUCT!"` around `#ff4f2b` disc w/ `↗`), 2-col `PAGES`/`SOCIAL` links (hover `→` prefix), **bespoke tech-campus streetscape (`rodape-rua.webp`) + Gui on yellow bicycle (`rodape-ciclista.webp`)** illustration, `© 1999–2026`, `BACK TO TOP ↑`.

### 2.6 Key Interactions
- **Slot-Machine Rolling Button (`.btn`):** On hover/focus, `span:after { content: attr(data-label); top: 2.75rem }` slides upward `translateY(-2.75rem)` (`0.45s cubic-bezier(.22,1,.36,1)`).
- **Square Arrow (`.sq`):** Hover `translate(3px, -3px) rotate(45deg)`.
- **Dual-Mode Contact / Speaking Modal (`dialog.cform`):** `width: min(94vw, 64rem); border-radius: 1.4rem; animation: pwin-in .5s cubic-bezier(.2,.7,.2,1);` — dark left panel with rounded pill toggle (`CONTACT` / `SPEAKING`) + giant cropped coral `"Gui"` watermark; cream right panel with bottom-border-only underline inputs (`#ff4f2b` focus line). `SPEAKING` dynamically adds `STATE / REGION`, `CITY`, and `EVENT AND/OR COMPANY`. `Escape` dismisses.

---

## 3. Site 2 — `joseadrianbuctuanon.dev`

### 3.1 Tech & Animation Stack
- **Framework:** Next.js App Router + Turbopack (`?_rsc=` client transitions, Vercel Analytics & Speed Insights).
- **Smooth Scroll:** Lenis (`html.lenis`, `data-lenis-prevent`).
- **Character Engine:** **Rive Runtime** (`@rive-app/canvas@2.54.0/rive.wasm`, `/rive/jab.riv`, `/rive/jab-wave-poster.webp`) driving both the boopable header avatar modal and waving footer character.
- **Fonts:** Self-hosted via Next.js font optimization:
  - `--font-display`: `General Sans` (`500, 600, 700`)
  - `--font-text`: `Quicksand` (`300–700`)
  - `--font-mono`: `IBM Plex Mono` (`400, 500`)
- **Media:** Preloader video (`/loader/scene-3.mp4`), custom 3D Pixar-style renders, **8 custom 3D voxel objects** (`/vox/cursor.webp`, `sparkle`, `bolt`, `coffee`, `heart`, `shuttle`, `computer`, `code`).

### 3.2 Exact Design Tokens
```css
--bg: #10110f;            /* warm olive-charcoal near-black */
--fg: #f2f0e8;            /* warm bone off-white */
--tile-a: #1a1b18;
--tile-b: #232420;
--muted: #9b9d95;
--line: #2e2f2b;
--signal: #c7ff3e;        /* electric acid-lime */
--on-signal: #10110f;
--inv-bg: #c7ff3e;
--inv-fg: #10110f;
--inv-muted: #4c5a26;
--ink-2: #b9a7ee;         /* playful lavender accent */
--ink-3: #ffc83d;         /* playful amber accent */
--grid: color-mix(in srgb, var(--fg) 12%, transparent);
--ease: cubic-bezier(.16, 1, .3, 1);
--rail: 12px (24px ≥760px);
--pad: 28px (48px ≥760px);
```
- **Architectural Rails (`.rails`):** 2 fixed vertical 1px lines spanning viewport height; section dividers (`.x`) place exact **`11×11px` `+` crosshair ticks** on the rails.
- **Display H1 (`#hero-h`):** `clamp(2.4rem, 5.6vw, 6.6rem)`, `line-height: .92`, tracking `-.04em`, uppercase `General Sans` `600`.
- **Pills (`.pill`):** `height: 40px` (`56px` `.pill-lg`), `border-radius: 999px`, `Quicksand 600`, `:active { transform: scale(.97) }`.

### 3.3 Header & Full-Screen Menu Drawer
- `header.top`: `position: sticky; top: 0; z-index: 20; height: 99.29px;`.
- **Scroll-Morphing Capsule Pill:** At top = full-width bar; **on scroll = compresses into a centered frosted-glass capsule pill** (`backdrop-filter: blur(8px)`, auto-tints dark olive over acid-lime section, `transition: .4s var(--ease)`).
- Left: Circular **3D Rive avatar button** on acid-lime circle + bold `jab.dev`.
- Right: Acid-lime `Let's build it` pill + minimal 2-bar `Menu` button (hidden lime CTA at `≤420px`).
- **Full-Screen Menu Drawer:** `clip-path: inset(0 0 100%)` → `inset(0)` (`0.7s cubic-bezier(.16,1,.3,1)`). Oversized staggered links (`WORK`, `CAPABILITIES`, `ABOUT`, `LABS`, `INQUIRE`) with unique lime/white geometric glyphs (starburst, pinwheel, clover, atom, sparkle). Hover turns `#c7ff3e`, nudges `translate(12px)`, loosens tracking `-.04em → -.02em`. Peeking 3D portrait on right edge with green backlight. Bottom utility bar with `jose@codegourmet.io`, `● Available`, `Cebu · GMT+8`, 4 social circles.

### 3.4 Hero & All 10 Sections
1. **Hero + Sinusoidal Wave SVG Marquee**: Stacked uppercase H1 with **lime geometric glyph punctuation** + **live cycling role word** (`DEVELOPER`, `DESIGNER`, `BUILDER`, `ENGINEER`, `VISIONARY`). Jumping 3D Pixar Jose + dachshund Johnny + floating MacBook. Sub-copy sprinkled with inline lime geometric SVGs. Rotating circular octagon availability badge (`"AVAILABLE FOR THE RIGHT TEAM ✦ CEBU GMT+8"`). Bottom **curved sinusoidal SVG text-path marquee**!
2. **Pinned Kinetic Color-Strobing Statement**: `"I BUILD ✳ WHAT I NOTICE, / FIX WHAT SLOWS / PEOPLE DOWN, ✦ AND / JUDGE [pinwheel] IT BY IMPACT."` — background flips **`#10110f` ↔ `#c7ff3e`**, past words ghost to ~25%, incoming words mask/rise/tilt, **8 floating 3D voxel objects** drift across viewport.
3. **About / Origin Story**: `"[◉]ESIGN FIRST, THEN CODE"` (lime square-circle glyph replacing `"D"`) + thick lime underline + right-indented bio sprinkled with inline lime glyphs.
4. **Experience Stats Banner**: `"10 YEARS."` + triple-D glyph, `"20 SHIPPED"` + 3×3 lime dot matrix, `"PROJECTS."` + floating 3D voxel shuttlecock (Easter egg for ROTRA).
5. **Teams Strip**: 5-column auto-cycling wordmark strip rotating through 20 client names.
6. **"What I build" 2×3 Interactive Capability Bento**: Left 2×3 dark tiles (`#1a1b18`, active flips to **`#c7ff3e`**); right **warm bone `#f2f0e8` detail card** swapping heading, copy, 4 dark rounded-square skill icon buttons, and a **unique 3D Pixar scene per tab**!
7. **Full-Bleed Acid-Lime Tools Marquee**: `#c7ff3e` strip with bold `#10110f` icons + lowercase tool names separated by `✦`.
8. **My Works (`MY [◉]ORKS`)**:
   - Dual-row opposite-direction oversized mockup carousels (20 projects).
   - **8 Filter Pills with Superscript Counts:** `All 22`, `Featured 8`, `Product 7`, `Frontend 11`, `Commerce 8`, `Platforms 4`, `Full-Stack 3`, `AI 1` (active flips to solid bone `#f2f0e8` with circular lime count badge!).
   - Ruled project index rows (`●` lime live dot, tagline, year, lime `↗`) navigating via App Router to `/work/[slug]` (`R[☘]TRA`, `"CASE 01 / 22"`, `← Prev` / `Next →`, structured `01 PROBLEM`, `02 SOLUTION`, `03 TECH & TOOLS`, `04 SCREENSHOTS` lightbox).
9. **Labs (`LAB[☘]`)**: 2-col dot-matrix cards with `● Open source` pill, monospace repo chip, floating lime path callouts (`apps/web`, `/showcase`), and hover dark-scrim action overlay (`Read the lab →`, `Live demo ↗`, `GitHub ↗`, 5 tech circles).
10. **Footer (`let's t[◉]lk`)**: Massive 2-line email with double-outline lime `@` and lime `.io`; `"I'm open to"` pills; `56px` acid-lime `Copy email` pill + outlined `Send project details →`; 4 circular social buttons; **interactive Rive waving 3D character** (`"Hi there!"` → **`"Kamusta! ✦"`** wink grin on click); `© 2026`, `Cebu · GMT+8`, `Back to top ↑`.

### 3.5 Signature Interactive Touches
- **Geometric Glyph Substitution System:** Recurring lime marks replace letters in headings (`[◉]ESIGN`, `MY [◉]ORKS`, `LAB[☘]`, `let's t[◉]lk`, `R[☘]TRA`).
- **Boopable Rive Avatar Modal:** Clicking header avatar opens blurred modal with winking cursor-tracking face inside lime circle + speech bubble cycling playful quips (e.g., `"Main character energy"`).

---

## 4. Site 3 — `ashishtewari.in`

### 4.1 Tech & Animation Stack
- **Architecture:** Hybrid **Astro compiled into custom WordPress theme** (`/wp-content/themes/ashish/assets/_astro/...`), Hostinger CDN, HTTP/3 Brotli.
- **Smooth Scroll & Motion:** **Lenis** + **GSAP & ScrollTrigger** (`base.B0TSYYUl.js`).
- **Custom Cursor (Fine Pointer Only):** Hides system cursor (`cursor: none`), renders translucent burnt-orange `#ff4d1f` circular custom cursor.
- **70-Frame Cursor Head-Turn Portrait:** Preloads `turn-ps/00.webp`–`69.webp` turning Ashish's flat-vector portrait head in real time toward the cursor with lerp horizontal parallax (`h += (m - h) * .06; translateX(h * 10px)`).
- **Session Preloader:** `sessionStorage.getItem('vl')` gate (7s safety timeout, respects `prefers-reduced-motion`).
- **Fonts:** Hero (`Big Shoulders`, `Mona Sans`, `Martian Mono`), Body (`Inter Variable`, `Spline Sans Mono Variable`), non-blocking secondary Google Fonts.

### 4.2 Exact Design Tokens
```css
/* Hero Scoped (.ahw) */
--ah-ember: #2a0c02;
--ah-orange: #f4730f;
--ah-cream: #fffaf5;
--ah-card: #f6ece3;
--ah-ink: #1d0902;
--ah-muted: #7d5a47;
/* Hero radial background: */
background: radial-gradient(70% 90% at 50% 38%, #ffa043 0%, #ff8420 22%, #f56c12 48%, #e0560b 72%, #b8420a 100%);
--ah-display: "Big Shoulders", "Arial Narrow", sans-serif;
--ah-text: "Mona Sans", sans-serif;
--ah-mono: "Martian Mono", ui-monospace, monospace;
--ah-ease: cubic-bezier(.3, .72, .12, 1);

/* Global Site (:root) */
--paper: #f4f2ee;
--paper-2: #ece9e3;
--white: #fff;
--ink: #0e0e0e;
--ink-2: #2a2927;
--mute: #6e6a63;
--line: #0e0e0e1c;
--line-2: #0e0e0e38;
--acc: #ff4d1f;
--acc-2: #ff6a3d;
--sky: #cfe3f2; --sand: #f1e2c9; --mint: #d3e8d6; --peach: #f6d2c2;
--f: "Inter Variable", system-ui, sans-serif;
--fm: "Spline Sans Mono Variable", ui-monospace, monospace;
--h-2: clamp(2.4rem, 1rem + 4vw, 5.6rem);
--max: 1760px;
--sec: clamp(96px, 10vw, 176px);
--r-1: 20px; --r-2: 12px; --r-3: 8px;
--ease: cubic-bezier(.16, 1, .3, 1);
--ease-io: cubic-bezier(.65, 0, .35, 1);
```

### 4.3 Dual-Header Swap & Services Mega-Dropdown
- **Inside Hero (`!ah-past`):** Global `#hd` stays hidden offscreen (`translateY(-110%)`); inline nav sits cleanly inside the **white right-hand hero card** (`Work`, `About`, `Services`, `Contact`).
- **Past Hero (`hero.bottom < 90px`):** Frosted `#hd` (`height: 76.8px; background: #f4f2eedb; backdrop-filter: blur(18px) saturate(1.4); border-bottom: 1px solid #0e0e0e1c`) glides smoothly down (`transform .6s cubic-bezier(.16,1,.3,1)`): left `Ashish`, center white pill nav (`Works`, `Services ⌄`, `About`, `Contact`), right orange `#ff4d1f` `Start a project` pill w/ white circular `→`.
- **Services Mega-Dropdown:** White rounded mega-card showing numbered `01`–`05` rows (active `#f4f2ee` + black circular `→`) alongside a live showcase mockup on a `#f6d2c2` blush card, footer `All services` + orange CTA.

### 4.4 Hero & All 10 Sections
1. **Hero (Rounded `22px` full-viewport card)**:
   - Left ~72% orange radial gradient: JS auto-measured giant `ASHISH` flanked by literal monospace `<h1>` (top-left) and `</h1>` (bottom-right), **70-frame cursor head-turn portrait**, `View my work` white pill (orange arrow circle), underlined `Get in touch`, 4-avatar client cluster + `+12` badge.
   - Right ~28% white inset card: inline nav, intro copy (orange bold highlights), warm ivory **`RÉSUMÉ` card** (`#f6ece3`) with dark espresso `Download CV` pill + `VIEW PDF · 2 PAGES`, bottom green-dot availability.
2. **Value Statement & Platform Strip (`#f4f2ee`)**: Masked word-by-word reveal headline → **7 white platform pills w/ italic mono shipped counts** (`Framer 14 live`, `Wix Studio 13 live`, `Astro 6 live`, `WordPress 5 live`, `Shopify 3 live`, `Custom code 3 live`, `Next.js 1 live`) → 3-col hairline summary (`What I do`, `Who it's for`, `What you get`).
3. **Selected Work `(46)` — Stacked Scaling Deck**: 7 full-width rounded cards (`01/07 Samay` white → `02/07 Orvel` **matte black `#0e0e0e`** → alternating). **ScrollTrigger stacking (`≥1001px`):** card underneath smoothly **`scale(0.93)` + darkens `.wkc-dim` scrim (`opacity: 0.55`, `scrub: true`)**. Each card pairs giant `#ff4d1f` stat numeral + 4 tags + pill CTA + full mockup visual.
4. **Five Things I Do Well (`[data-ix]` + `.dock`)**: Hairline rows `01`–`05`; hovering slides a GSAP highlight bar (`.ix-hl`, `expo.out .55s`), cross-fades the sticky pastel preview dock (`01/05`), and floats a **cursor-following tilted preview image** (`lerp .14`, `rotate clamp(-8, 8, deltaX * .05)`).
5. **Six Weeks Process — Asymmetric 2×2 Bento**: Alternates wide editorial studio photos (`01 Discover`, `04 Launch & grow`) with stark matte black (`02 Design`) and pure white (`03 Build`) narrow cards.
6. **About Studio Split (`#about`)**: Warm portrait left + masked line-reveal H2 right.
7. **My Résumé**: Dark charcoal left summary card (`Download CV` orange pill + `View in browser` + `PDF · 2 pages`) + right hairline `<dl>` timeline (`Now`, `Before`, `Education`, `Tools`).
8. **Questions, Answered (FAQ)**: Sticky left mini-card w/ photo + `"Write to me"`; right single-open hairline accordion (active button flips solid `#ff4d1f` orange w/ white `−`).
9. **Closing CTA Split + Grin Easter Egg**: Matte black left card (`"Write to me"` orange pill); **hovering `"Write to me"` flips the right-hand orange-backdrop portrait (`.is-grin`) into a joyful open-mouthed grin!**
10. **Footer**: Full-width rounded matte black `#0e0e0e` slab — `"Say hello"` + email, 3 link columns (`Site`, `Services`, `Follow`), **massive edge-to-edge white `"Ashish"` wordmark**, legal + `Back to top ↑`.

### 4.5 Extra GSAP Interactions Found in `HomeBody.astro`
- **Cursor Image Trail (`[data-trail]`):** Spawns rotated images every `110px` of travel (`scale .6→1`, `y+=40` fade out).
- **Animated Counters (`[data-count]`):** `1.6s expo.out` ScrollTrigger roll-up.
- **Inertia Drag Testimonials (`[data-trk]`):** Pointer drag + momentum (`lerp .1`) + progress bar `scaleX`.
- **12-Week Scroll-Scrubbed Timeline (`.tl-play`)**, **Auto-Cycling Panels (`4200ms`)**, and **Sliding Plan Toggle (`.tog`)**.

---

## 5. Site 4 — `portfon.framer.website`

### 5.1 Tech & Animation Stack
- **Platform:** Framer template (Pixcut Studio LLC) + `framer-motion` + Framer CMS (`framercms`). No Lenis.
- **Font:** Single-family **`Inter Display`** (`500, 600, 700`) with OpenType stylistic sets `"blwf", "cv03", "cv04", "cv09", "cv11"`.

### 5.2 Exact Design Tokens
```css
--bg: #f6f7fa;            /* soft ice-grey canvas */
--border: #e9ecf3;        /* hairline card border */
--ink: #101010;           /* charcoal-black ink & buttons */
--hero-surface: #cfd3df;  /* cool periwinkle-silver hero */
--hero-arch: #365dff;     /* vibrant cobalt blue arch */
--dark-glow: radial-gradient(..., #0a1d63, #1b46f5); /* Services, Pricing, Testimonials, Footer */
```
- **Hero H1:** `72px`, weight `600`, `line-height: 1.05em`, tracking `-0.04em`.
- **Section H2:** `48px`, weight `500`, `line-height: 1.1em`, tracking `-0.06em`.
- **Container:** `1140px` (`1200px` padded `30px`); card radius `20px` (`superellipse(1)`); pills `999px`.

### 5.3 Header & Sections
- **Header (`header.framer-5322wl`):** `position: absolute; top: 30px; height: 50px; background: transparent;` (non-sticky — scrolls away). Signature **twin-pill CTA (`Get In Touch`, `height: 50px`)** joining capsule + `50×50px` arrow circle with dual-span vertical rolling hover.
- **Hero:** Giant faded `"DESIGNER"` *(spelled `"DESINGER"` on live template!)*, centered royal-blue portrait arch misting at bottom, symmetrical tilted `Web design` pills (`-20°` / `+15°`), **`5+` and `20+` floating stat cards that physically scroll-dock downward into the About Bento grid!**
- **About Me Bento:** Star eyebrow, portrait left, 2×2 right grid receiving docked `5+`/`20+` cards, `120+` satisfaction card (`★ 4.8` + 5 avatars), and `Strategic Thinking, Clean Execution.` card with tilted pill tags.
- **My Portfolio:** 4 tall (`520.8px`) stacked white cards with faint top-right numerals (`01`–`04`), twin-pill `Explore Project`, and floating white circle eye-icon badge.
- **Core Services (Cobalt Radial Glow Band):** 3-col bento — `Brand Identity` (tumbled pill tags), `Web Experience` (scrolling iPad marquee), `UI/UX Design` (3D iPhone mockup), `Development` (**semi-circular orbital arc of circular tool icons** over concentric glow rings), and tall right card with **Michelangelo-style reaching hands** (`Start A Project`).
- **Pricing Plans:** Asymmetric frosted glass Starter (`$1,800/mo`) vs solid white Growth (`$3,200/mo`).
- **Client Feedback Carousel:** Split white card (`Customer Stories` pill, quote, `←`/`→` arrows left; portrait right).
- **FAQ Questions:** Periwinkle left card + 4 individual white rounded accordion cards (`+`/`−`).
- **Latest Articles:** 3-col CMS grid (`Featured`, `Trending`, `New`) with hover `"View Details →"`.
- **Footer:** Deep cobalt radial glow, `"Ready To Start Something Great?"`, white twin-pill `Get In Touch`, **4 outlined glass icon nav cards** (`190×123.6px`: `Home`, `Services`, `About`, `Contact`), 4 crisp white circular social buttons.

---

## 6. Complete Interaction & Animation Catalog

| Category | Best Reference Implementation | Exact Technique / Curve |
|---|---|---|
| **Smooth Scroll** | `guiferreira` + `joseadrian` + `ashish` | **Lenis** (`lerp` / `duration: 1.15`, `smoothWheel: true`) |
| **Header Morph** | `ashish` (dual swap) + `joseadrian` (glass capsule) | Inline nav inside hero → frosted pill bar glides down (`transform .6s cubic-bezier(.16,1,.3,1)`) once past hero |
| **Primary CTA Hover** | `guiferreira` (slot roll) + `portfon` (twin pill) | Twin-pill `[Label][→]` with `span:after` vertical slot-machine text roll (`cubic-bezier(.22,1,.36,1)`) + `45°` arrow rotate |
| **Hero Portrait Interaction** | `ashish` (70-frame cursor head-turn) + `joseadrian` (Rive boopable avatar) | Cursor-tracking portrait/avatar with lerp parallax & click quip bubble |
| **Kinetic Statement** | `guiferreira` (`--v` word scrub) + `joseadrian` (dark↔accent flip) | Scroll-scrubbed word opacity/lift reveal + optional contrast band flip |
| **Hero-to-About Transition** | `portfon` (docking stats) + `guiferreira` (spotlight mask) | Shared-element/scroll-linked stat transition *(guarded with `z-index` so it never collides with text!)* |
| **Projects Showcase** | `ashish` (stacked scaling deck) + `joseadrian` (filter pills w/ counts + ruled index) | Filter pills (`All`, `Full-Stack`, `Frontend`, `AI & SaaS`) with superscript count badges + ScrollTrigger `scale(.93)` & dim scrim on stacked cards |
| **Services / Capabilities** | `joseadrian` (2×3 tiles + light panel) + `ashish` (hover highlight bar + sticky dock) | Interactive capability tabs/rows with sliding highlight bar (`layoutId`), live code/UI preview dock, and 4 deliverable tiles |
| **Marquee / Logo Ribbon** | `joseadrian` (sinusoidal wave + lime tool ribbon) + `guiferreira` (3D cylinder) | Slow curved wave SVG text-path marquee OR pause-on-hover dual-row ticker with `✦` separators |
| **Custom Cursor & Trail** | `ashish` | Soft translucent accent circle cursor (desktop fine-pointer only) + optional subtle hover preview image tilt (`rotate clamp(-8,8,dx*.05)`) |
| **Contact Modal** | `guiferreira` (`dialog.cform` dual-mode) | Split dark/light modal with `CONTACT` / `HIRE ME` pill switch, underline-only inputs, dynamic fields, `Escape` close |
| **Easter Egg** | `ashish` (closing grin) + `joseadrian` (waving footer character) | Hovering `"Write to me"` / footer avatar triggers playful visual response + greeting quip |
| **Footer** | `guiferreira` (rotating stamp) + `portfon` (4 outlined nav cards) + `ashish` (giant wordmark) | Matte dark slab, rotating circular CTA stamp, 4 outlined icon nav tiles, `Copy email`, massive edge-to-edge wordmark, `Back to top ↑` |

---

## 7. Pitfalls & QA Flaws to Avoid

Forensic inspection revealed real production bugs on the reference sites that we will **explicitly prevent** on your portfolio:
1. **`guiferreira.com` transparent header overlap:** Zero background tint/blur makes fixed nav text collide with body copy mid-scroll → **Fix:** Always use a subtle frosted backdrop (`backdrop-filter: blur(18px) saturate(1.4)`) + bottom hairline once scrolled past the hero.
2. **`guiferreira.com` short-viewport accordion overlap:** Fanned photos in expanded talk panels can overlap CTAs at `640px` height → **Fix:** Use explicit flex/grid spacing + responsive `min-height` and `aspect-ratio` containers.
3. **`portfon.framer.website` flying stat card collision:** Hero `5+`/`20+` cards pass right over the About H2 on mid-scroll → **Fix:** Animate stat cards inside dedicated scroll-track lanes or fade/scale cleanly beneath the heading.
4. **`portfon.framer.website` typo & duplicate copy:** `"DESINGER"` typo, identical service descriptions, identical testimonial titles → **Fix:** Clean proofread copy, unique per-item descriptions, single typed data file (`src/data/portfolio.ts`).
5. **`portfon.framer.website` delayed reveal opacity:** Blog cards stayed invisible when jumping straight to the section → **Fix:** Use forgiving `viewport={{ once: true, amount: 0.1 }}` and fast `0.4s` entrances.
6. **Missing favicon / icon 404s:** `joseadrian` logged `/favicon.ico` 404; `ashish` logged `/icon-192.png` 404 → **Fix:** Include clean `src/app/icon.svg` + metadata icons from day one.

---

## 8. The Integrated Master Blueprint for Your Portfolio

Here is how we fuse the **exact best DNA** from all 4 sites into one cohesive, unmistakable **Full-Stack Developer** portfolio — **zero AI slop, zero card soup, zero clashes**:

### 8.1 Unified Palette & Dual-Surface Rhythm
Pulls the warmth of `guiferreira` + `ashish` with optional high-contrast dark obsidian bands (`guiferreira` + `joseadrian`):
- **Light Surface (Main Canvas):** Warm Alabaster Paper `#f4f1eb` (`--paper`) with `#eae5db` secondary surface, `#141311` rich ink (`--ink`), `#666057` muted text, and `#1413111c` crisp hairlines.
- **Dark Surface (Hero Spotlight, Capabilities Band, Footer):** Deep Charcoal-Obsidian `#111013` (`--night`) with `#f4f1eb` bone ink and subtle `rgba(244,241,235,0.12)` rules.
- **Signature Accent (Pick 1 — Configurable in `globals.css`):**
  - **Recommended:** Vermilion-Orange **`#ff4d1f`** (`guiferreira` `#ff4f2b` × `ashish` `#ff4d1f`) — warm, editorial, electric on both `#f4f1eb` paper and `#111013` dark!
  - *Alternative Swap:* Acid Lime `#c7ff3e` (more playful `joseadrian` dev vibe) or Cobalt `#365dff` (crisper `portfon` studio vibe).
- **Fixed Drafting Rails + `+` Crosshairs:** Subtle `1px` vertical rails (`joseadrian`) + difference-blended hairline crosshair ticks (`guiferreira`) — ultra clean, never busy.

### 8.2 Exact Typography Pairing
- **Display Condensed/Geometric:** `Bricolage Grotesque Variable` (width `78%–100%`, weight `700–800`, tight tracking `-.035em`)
- **Editorial Serif Accent:** `Fraunces Variable` (light `300`, normal/italic for emphasis contrast like `guiferreira`)
- **Body UI:** `Inter Variable` (`400–600`, clean readability)
- **Monospace Metadata / Code Tags:** `Spline Sans Mono` (`<h1>`/`</h1>` tags, `01 / 06` indices, counts, local clock, résumé meta)

### 8.3 Full Section Flow (Integrating All 4 Sites)
1. **Dual-Header Swap (`ashish` + `joseadrian` + `guiferreira`):**
   - Hidden global frosted pill bar inside hero → smooth drop-in frosted capsule navbar once past the hero (`Works`, `Capabilities ⌄` mega-dropdown, `About`, `Labs`, `Contact`, plus pulsing `Available` dot, clickable avatar modal, and twin-pill slot-roll `Let's build it` CTA).
   - Mobile: clean 2-bar burger → full-screen dark numbered `Fraunces` drawer (`01`–`05`).
2. **Hero Split-Arch (`ashish` + `portfon` + `guiferreira` + `joseadrian`):**
   - Full-viewport rounded outer frame (`border-radius: 22px`):
     - **Left (~70%):** Glowing warm editorial canvas with giant auto-scaled condensed name/role (`<h1>`/`</h1>` monospace tags from `ashish`), cycling role word (`DEVELOPER` / `ARCHITECT` / `BUILDER` from `joseadrian`), high-craft cursor-reactive portrait/visual, client trust logos + avatar cluster (`+12`), and twin-pill slot-roll CTAs.
     - **Right (~30%):** Clean white/ivory inset panel with inline hero nav (`Work`, `About`, `Capabilities`, `Contact`), punchy intro, **`RÉSUMÉ` card** (`Download CV` twin-pill + `VIEW PDF · 2 PAGES`), and live availability + local clock.
   - **Hero Exit:** Smooth **curved sinusoidal SVG text-path marquee** (`joseadrian`) carrying core engineering specialties!
3. **Word-by-Word Scroll-Scrubbed Manifesto (`guiferreira` + `joseadrian`):**
   - Full-width open paper canvas with scroll-linked `--v` word opacity/lift reveal + hairline 4-col stats (`Years`, `Shipped Projects`, `Lighthouse Avg`, `On-Time Delivery`).
4. **Platforms w/ Shipped Counts & Tool Ribbon (`ashish` + `joseadrian`):**
   - 7 crisp platform badges with mono shipped counts (`Next.js 14`, `React 22`, `Node.js 16`, `TypeScript 26`, `PostgreSQL 12`, `Docker & AWS 9`, `AI / LLM 7`) + pause-on-hover dual-tone rolling tool marquee with `✦` separators.
5. **Selected Work — Filterable Archive + Stacked Scaling Deck (`ashish` + `joseadrian` + `guiferreira` + `portfon`):**
   - Filter pills with superscript circular counts (`All 6`, `Full-Stack 5`, `Frontend 4`, `AI & SaaS 3`) + **View toggle** (Stacked Scaling Deck vs Ruled Index w/ sticky hover preview).
   - **Stacked Deck mode:** Alternating paper/matte-black full-width rounded cards with ScrollTrigger `scale(0.93)` + dark scrim dimming behind incoming card, giant accent stat numerals, tags, twin-pill `Explore Case →`, and links to `/work/[slug]`.
6. **Capabilities — Dark Band 2×2/2×3 Interactive Switcher (`joseadrian` + `ashish`):**
   - Deep `#111013` obsidian band with interactive capability tiles (`Full-Stack Engineering`, `Frontend & Motion`, `Cloud & DevOps`, `AI & Automation`), active tile flips to accent color, right panel displays deliverables, live code snippet/architecture visual, highlight metric, and tools.
7. **Six-Week Process Bento (`ashish`):**
   - Asymmetric 2×2 editorial grid pairing studio photos with crisp dark/light narrow cards (`Week 01 Discover` → `Week 06 Launch`).
8. **Labs / Open-Source Dot-Matrix Showcase (`joseadrian`):**
   - Subtle dot-matrix cards with `● Open source` status, repo path chip, tech circles, and hover dark-scrim CTA overlay (`Live demo ↗`, `GitHub ↗`).
9. **About, Client Testimonials Carousel & FAQ (`portfon` + `ashish` + `guiferreira`):**
   - Studio split About + Résumé `<dl>` timeline (`Now`, `Before`, `Education`, `Tools`)
   - Client Testimonial Carousel (`←`/`→` + quote + portrait)
   - Sticky mini-card + single-open hairline FAQ accordion (active circular button turns `#ff4d1f` with white `−`)
   - Recognition / Awards accordion (`guiferreira`)
10. **Monolithic Footer & Dual-Mode Modal (`guiferreira` + `ashish` + `joseadrian` + `portfon`):**
    - Closing `"Write to me"` split CTA with **playful hover expression/easter egg** (`ashish`/`joseadrian`).
    - Rounded matte-dark `#111013` footer slab: giant **rotating circular stamp badge** (`guiferreira`), oversized email + one-click **`Copy email`**, `"I'm open to"` role pills, **4 outlined glass icon nav tiles** (`portfon`: `Home`, `Work`, `Capabilities`, `Contact`), **giant edge-to-edge display wordmark** (`ashish`), `© 2026`, live local timezone, and `Back to top ↑`.
    - **Dual-Mode Contact Modal (`dialog`):** Triggered by any `Let's talk` / `Contact` / `Start a project` CTA — switches between **`PROJECT INQUIRY`** and **`HIRING / ROLE`** with bottom-border-only underline inputs and `Escape` close.

---

## 9. Exact Implementation Stack & Token Sheet

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js (App Router) + TypeScript** | Instant `/work/[slug]` routing, `next/font`, `next/image`, SEO |
| Styling | **Tailwind CSS v4 + CSS Custom Properties** | Exact design tokens + fast iteration |
| Smooth Scroll | **`lenis`** | Matches `guiferreira`, `joseadrian`, and `ashish` |
| Motion | **`framer-motion`** (+ optional `gsap`/`ScrollTrigger` for stacked deck) | Scroll-linked scaling deck, `layoutId` pills, modal reveals, word scrub, dock transitions |
| Icons & Feedback | **`lucide-react` + `sonner`** | Crisp icons + clean toast on `Copy email` / CV actions |
| Interactive Extras | Custom circle cursor (fine pointer only), `dialog` dual-mode modal, sinusoidal SVG marquee, optional **Rive** avatar | Signature delight with near-zero bundle bloat |
| Content | Single typed file **`src/data/portfolio.ts`** | Swap name, links, images, projects, résumé PDF in minutes |
