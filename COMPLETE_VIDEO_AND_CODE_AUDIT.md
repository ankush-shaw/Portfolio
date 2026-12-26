# Complete Frame-by-Frame Video + DevTools Forensic Report (Top 4 Favorites)

> **Sources Combined:**
> - **Live Chrome DevTools Audits:** Exact `:root` CSS tokens, font variables, easing curves, DOM structures, network scripts, mobile `390×844` checks, and QA bugs.
> - **Frame-by-Frame Video Analysis (344 total frames inspected):**
>   1. `ashishtewari website.mp4` (`51s`, `102 frames` @ 2.0 fps)
>   2. `guiferreira website.mp4` (`59s`, `89 frames` @ 1.5 fps)
>   3. `josecodegourmet website.mp4` (`86s`, `87 frames` @ 1.0 fps)
>   4. `portfon framer website.mp4` (`22s`, `66 frames` @ 3.0 fps)

This is the **single definitive blueprint** for building your integrated Full-Stack Developer portfolio — capturing **every visual token, every micro-interaction, every hidden hover effect, and every exact frame-by-frame motion sequence** from all 4 websites.

---

## Table of Contents
1. [Master Discovery Matrix — Hidden Video Findings vs Static Audit](#1-master-discovery-matrix)
2. [Site 1 — `ashishtewari.in` (Frame-by-Frame + DevTools)](#2-site-1--ashishtewariin)
3. [Site 2 — `guiferreira.com/en/` (Frame-by-Frame + DevTools)](#3-site-2--guiferreiracomen)
4. [Site 3 — `joseadrianbuctuanon.dev` / `jab.dev` (Frame-by-Frame + DevTools)](#4-site-3--joseadrianbuctuanondev-jabdev)
5. [Site 4 — `portfon.framer.website` (Frame-by-Frame + DevTools)](#5-site-4--portfonframerwebsite)
6. [Complete Unified Motion & Interaction Library](#6-complete-unified-motion--interaction-library)
7. [Definitive Bugs & Pitfalls to Avoid](#7-definitive-bugs--pitfalls-to-avoid)
8. [The Ultimate Integrated Portfolio Blueprint (Combining All 4)](#8-the-ultimate-integrated-portfolio-blueprint)

---

## 1. Master Discovery Matrix

Major animations **ONLY revealed by frame-by-frame video inspection** (missed in static audits):

| Website | Newly Discovered Frame-by-Frame Showstoppers |
|---|---|
| **`ashishtewari.in`** | 1. **Footer variable-weight wave** on giant `"Ashish"` wordmark (`00:44.0`–`00:47.5`) — moving cursor horizontally sweeps each letter's `font-weight` (`wght`) like a piano wave!<br>2. **Magnetic `"View case"` orange pill cursor** (`00:21.0`–`00:25.5`) tracking over every project mockup.<br>3. **Bursting cursor image trail** (`00:13.0`–`00:18.5`) spraying tilted framed portfolio cards across the value statement.<br>4. **Sliding matte-black row highlight bar** (`00:27.0`–`00:29.5`) inverting text white while swapping sticky mockup (`02/05`–`06/05`).<br>5. **Full orange-flash + slide-in hero preloader** (`00:01.0`–`00:02.5`). |
| **`guiferreira.com/en/`** | 1. **Live X-Ray Cyborg Cursor Lens right inside Hero** (`00:02.7`–`00:08.0`) — hovering the hero portrait shines a circular spotlight revealing the AI cyborg + glowing server racks underneath!<br>2. **Dynamic dark → light Testimonial Background Morph** (`00:28.0`–`00:32.7`): `#0e0d12` (`Google`) → taupe (`Amazon`) → warm grey (`Microsoft`) → cream (`Samsung`) → `#f2ede4` paper (`Stanford`).<br>3. **Live animated cycling diorama in Footer** (`00:54.0`–`00:58.7`): Gui literally pedals in place while `IKEA → IBM → Stanford → amazon → Meta → Microsoft` scroll past!<br>4. **Curved coral wave wipe** entering footer (`00:53.3`). |
| **`josecodegourmet` (`jab.dev`)** | 1. **Animated acid-lime preloader** (`00:00.0`–`00:02.0`): 3D Jose chases Johnny the dachshund across a solid `#c7ff3e` screen.<br>2. **Johnny the dachshund hover speech bubble** (`00:07.0`): `"Arf arf ✦"`.<br>3. **Alphanumeric year scramble** (`00:45.0`, `00:53.0`–`00:54.0`): `2077`, `21MM`, `202V`, `202R` snap into real years.<br>4. **Iris circle wipe (`01:17.0`) + Diagonal shutter slash wipe (`01:21.0`)** during kinetic Dark ↔ Acid-Lime statement!<br>5. **Floating tilted thumbnail preview w/ lime pill** on project row hover (`00:49.0`–`00:50.0`).<br>6. **Full Rive quip sequences** for both header modal & waving footer (`"Tara, build tayo!"`, `"Wassup bro"`, `"Kamusta! ✦"`, `"Vibe check: passed ✦"`, `"Lowkey ready to ship ✦"`). |
| **`portfon.framer.website`** | 1. **Hero load-in sequence** (`00:01.3`–`00:02.0`): Blue arch + portrait springs upward while `0+ → 3+ → 5+` counts up live.<br>2. **Exact scroll-docking trajectory** (`00:02.6`–`00:04.3`): `5+` & `20+` detach from hero, cross over `"About Me"`, and lock into the About Bento.<br>3. **Floating cursor eye circle** (`00:08.3`–`00:09.6`) gliding over portfolio cards.<br>4. **Blog hover `"View Details →"` pill + zoom** (`00:17.6`).<br>5. **Frosted white hover wash** sweeping across the 4 outlined footer nav cards (`00:19.6`–`00:20.6`). |

---

## 2. Site 1 — `ashishtewari.in`

### 2.1 Stack & Exact Design Tokens
- **Architecture:** Hybrid Astro compiled into custom WordPress theme + **Lenis** + **GSAP & ScrollTrigger**.
- **Fonts:** Hero (`Big Shoulders`, `Mona Sans`, `Martian Mono`), Body (`Inter Variable`, `Spline Sans Mono Variable`), non-blocking secondary Google Fonts (`Newsreader`, `Italiana`, `Bricolage Grotesque`).
- **Exact Hero Tokens (`.ahw`):**
  ```css
  --ah-ember: #2a0c02;
  --ah-orange: #f4730f;
  --ah-cream: #fffaf5;
  --ah-card: #f6ece3;
  --ah-white: #fff;
  --ah-ink: #1d0902;
  --ah-muted: #7d5a47;
  /* Hero radial gradient: */
  background: radial-gradient(70% 90% at 50% 38%, #ffa043 0%, #ff8420 22%, #f56c12 48%, #e0560b 72%, #b8420a 100%);
  --ah-ease: cubic-bezier(.3, .72, .12, 1);
  ```
- **Exact Global Tokens (`:root`):**
  ```css
  --paper: #f4f2ee; --paper-2: #ece9e3; --white: #fff;
  --ink: #0e0e0e; --ink-2: #2a2927; --mute: #6e6a63;
  --line: #0e0e0e1c; --line-2: #0e0e0e38;
  --acc: #ff4d1f; --acc-2: #ff6a3d;
  --sky: #cfe3f2; --sand: #f1e2c9; --mint: #d3e8d6; --peach: #f6d2c2;
  --ease: cubic-bezier(.16, 1, .3, 1); --ease-io: cubic-bezier(.65, 0, .35, 1);
  --r-1: 20px; --r-2: 12px; --r-3: 8px;
  ```

### 2.2 Frame-by-Frame Video Timeline (`00:00.0` → `00:50.5`)
| Timestamp | Exact Visual / Animation Observed |
|---|---|
| `00:00.0`–`00:00.5` | Resting loaded hero: rounded `22px` orange split frame, auto-fitted `ASHISH` framed by `<h1>` (top-left) & `</h1>` (bottom-right), cursor-tracking flat-vector portrait, white inset card right (`RÉSUMÉ` + `Download CV` + `AVAILABLE FOR WORK`). |
| `00:01.0` | **Preloader / reload flash:** Pure glowing orange radial gradient fills the rounded card. |
| `00:01.5` | Giant condensed `ASHISH` slides in horizontally; portrait begins rising up from bottom edge; white right panel slides in from right edge. |
| `00:02.0`–`00:02.5` | Portrait snaps into full frame; `Hi, I'm Ashish` copy visible first, then `RÉSUMÉ` ivory card & `Download CV` pill **stagger-fade in vertically**. |
| `00:03.0`–`00:09.5` | **70-frame cursor head-turn** (`turn-ps/00.webp`–`69.webp`): head turns left/right with horizontal lerp (`h += (m-h)*.06`). At **`00:08.0`**, hovering `Download CV` expands the custom cursor into a **translucent solid orange circle**. |
| `00:10.0`–`00:12.0` | Scrolling past hero triggers **dual-header swap** (`#hd` glides down frosted `#f4f2eedb` + `blur(18px)` + `Start a project` orange pill). Masked word-by-word reveal animates `"A website is the first meeting with most of your customers. I make sure it goes well."` (`00:11.5`–`00:12.5`). |
| `00:13.0`–`00:18.5` | **Cursor Image Trail Burst:** Moving cursor around the platform pills (`Framer 14 live` … `Next.js 1 live`) spawns tilted framed portfolio shots every `110px` of travel (`scale .6→1`, then drifts down/fades). *(Note: heavy overlap temporarily covers headline text if scrubbed aggressively.)* |
| `00:19.5`–`00:25.5` | **Selected Work Stacked Scaling Deck (`01/07 Samay` white → `02/07 Orvel` matte black → alternating):** ScrollTrigger scales covered cards down to **`0.93`** with dark `.wkc-dim` scrim (`opacity: 0.55`). **Hovering project images** (`00:21.0`, `00:22.0`, `00:22.5`, `00:23.0`, `00:25.0`) morphs cursor into a **solid orange `#ff4d1f` circular `"View case"` badge**! |
| `00:26.5`–`00:30.0` | **"Five things I do well" Sliding Highlight Bar + Sticky Dock:** Hovering across `Development` (`00:28.5`), `E-commerce` (`00:27.0`, `00:29.0`), and `Care & support` (`00:27.5`) **slides a solid matte-black bar (`#0e0e0e`)** across the active row (inverting text white) while cross-fading the right sticky mockup card (`02/05`, `04/05`, `05/05`, `06/05`). |
| `00:31.0`–`00:34.5` | **Six-Week Process Asymmetric 2×2 Bento:** `01 Discover` (wide photo) + `02 Design` (matte black card) → `03 Build` (pure white card) + `04 Launch & grow` (wide photo). |
| `00:35.0`–`00:38.5` | **About Studio Split** (portrait + masked line reveal) → **My Résumé** (matte black left CV download card + right hairline `<dl>` timeline: `Now`, `Before`, `Education`, `Tools`). |
| `00:38.5`–`00:39.5` | **Questions, Answered (FAQ):** Sticky left mini-card (`Write to me`) + right single-open accordion (active toggle circle turns solid orange `#ff4d1f` with white `−`). |
| `00:40.0`–`00:41.0` | **Closing CTA + Grin Easter Egg:** Matte black left card (`Write to me` orange pill) beside orange-backdrop portrait (`[data-grin]`). Hovering `"Write to me"` flips the portrait into a **big joyful grin** (confirmed in live DevTools pass). |
| `00:41.5`–`00:50.5` | **Footer Variable-Weight Wave Showstopper:** Rounded matte-black slab with `asho98375@gmail.com` + 3 link cols + massive edge-to-edge white **`Ashish`** wordmark. From **`00:44.0`–`00:47.5`**, sweeping the cursor across `"Ashish"` **smoothly rolls each letter's variable font-weight (`wght`) from hairline thin to ultra-bold** in a magnetic piano-key wave! |

---

## 3. Site 2 — `guiferreira.com/en/`

### 3.1 Stack & Exact Design Tokens
- **Architecture:** Astro + **Lenis v1.3.27** + custom vanilla JS CSS-var scroll engine (`--v`, `--gs`, `--gy`, `--i`).
- **Fonts:** Self-hosted `Fraunces Variable` (`100–900`, `opsz`) × `Bricolage Grotesque Variable` (`200–800`, width `75%–100%`).
- **Exact Tokens:**
  ```css
  --paper: #f2ede4; --ink: #16141b; --night: #0e0d12;
  --mist: #aaa49d; --accent: #ff4f2b; --accent-ink: #16141b;
  --ease: cubic-bezier(.22, 1, .36, 1);
  --pad: clamp(1rem, 3vw, 3rem);
  ```
- **Fixed Drafting Overlay (`.grade`):** `position: fixed; inset: 0; mix-blend-mode: difference; pointer-events: none;` — auto-inverts hairlines, `+` crosshairs, circles, and scroll-rotating arc (`stroke-dashoffset: calc(var(--gs,0)*-1)`) across light/dark sections.

### 3.2 Frame-by-Frame Video Timeline (`00:00.0` → `00:58.7`)
| Timestamp | Exact Visual / Animation Observed |
|---|---|
| `00:00.0`–`00:02.7` | Hero at rest: dark editorial portrait behind bold condensed sans + coral light `Fraunces` `"FOR THE AI ERA"`. Client logos (`Google`, `Microsoft`, `SAMSUNG`, `amazon`, `Mercedes-Benz`) bottom-left; 2× Apple Editor's Choice laurels + Stanford AI card bottom-right. |
| `00:02.7`–`00:08.0` | **Hero Live X-Ray Cyborg Cursor Lens:** Hovering the portrait reveals a **circular X-ray spotlight mask** tracing the cursor: hand (`00:03.3`), beard/glasses (`00:04.7`), ear/hair (`00:05.3`), jacket (`00:06.7`), and glowing **server rack background** (`00:08.0`)! |
| `00:08.7`–`00:11.3` | Header link hover states (`CONTACT` slot-machine text roll, `PROJECTS`/`TESTIMONIALS`/`ABOUT` coral hover underlines). |
| `00:12.7`–`00:15.3` | **Hero → Pinned Cyborg Spotlight + Signature Draw:** Full warm studio portrait zooms out (`00:13.3`) into a **circular `#ff4f2b`-ringed spotlight** with concentric dashed circles over **dual opposite-direction marquees** (`00:14.0`–`00:14.7`), then **draws the coral handwritten `"Gui"` SVG signature** across the cyborg portrait (`00:15.3`). |
| `00:16.0`–`00:22.0` | **Manifesto 1 Scroll-Scrubbed Reveal:** `"CONNECT THE UNLIKELY / AND SEE BEYOND THE OBVIOUS."` — words brighten from ghosted dark outline (`00:18.0`, `00:19.3`) to crisp white/coral (`00:18.7`, `00:20.0`). Note at `00:17.3` & `00:22.0`: transparent header text overlaps body content mid-scroll (known pitfall to fix in our build!). |
| `00:22.7`–`00:26.7` | **About Me (`#f2ede4`):** Portrait tilts/straightens on scroll; `Fraunces` H2 progressively fills opacity word by word (`--v` var); 4-col hairline stats (`400`, `21`, `25`, `2x`); Manifesto 2 (`"GREAT PRODUCTS ARE BORN FROM PEOPLE WHO DARED..."`). |
| `00:27.3`–`00:32.7` | **Dynamic Color-Morphing Testimonials Stage (`01/05` → `05/05`):** Background **continuously morphs dark → light** across the 5 quotes: `#0e0d12` obsidian (`01 Google`) → warm taupe (`02 Amazon`) → warm grey (`03 Microsoft`) → light beige (`04 Samsung`) → `#f2ede4` paper (`05 Stanford`), while **12 tilted campus photos** drift in layered parallax blur around each quote! |
| `00:33.3`–`00:35.3` | **Talks 3-Panel Expanding Horizontal Accordion:** `01` Ink, `02` Warm stone, `03` Coral `#ff4f2b` — expanding a panel **fans out 3 stage photos horizontally** (`00:35.3`). |
| `00:36.7`–`00:38.7` | **Stages Grid (24 Events):** Hairline 4-col typographic table; hovering highlights events in `#ff4f2b` (`General Assembly`, `TDC`, `FURB`, `Myrp Talks`). |
| `00:39.3`–`00:41.3` | Full-bleed Stanford steps transition banner with scroll-scrubbed statement + dual CTAs. |
| `00:42.0`–`00:46.0` | **Color-Morphing 12-Card 3D Horizontal Project Deck:** Giant outlined numerals (`01`–`10`) sit behind elevated cards; **entire section hue shifts dynamically** per active card — navy (`Katalys` `00:42.7`) → olive-charcoal (`IKEA` `00:43.3`) → slate (`Allfly`/`Mercedes-Benz` `00:44.0`–`00:44.7`) → burgundy-charcoal (`Stanford`/`Amazon` `00:45.3`–`00:46.0`). |
| `00:46.7`–`00:49.3` | **Book Section:** Stacked title + `BUY ON AMAZON` left; 4-photo layered parallax collage right. |
| `00:49.3`–`00:50.7` | **True 3D Cylindrical Logo Ribbon:** 34 brands rotating on a real CSS 3D cylinder with **mirrored faded back-side logos** visible behind the front arc. |
| `00:51.3`–`00:52.7` | **Social 3D Coverflow:** 7 portrait cards arranged in a curved `rotateY` fan, flanking cards dimmed and angled inward. |
| `00:53.3`–`00:58.7` | **Curved Arc Wipe + Live Looping Cyclist Footer:** Coral `#ff4f2b` curved edge separates paper from `#16141b` dark footer (`00:53.3`). Rotating circular stamp badge spins top-right. Bottom-right framed illustration **loops continuously: Gui pedals a yellow bike while `IKEA → IBM → Stanford University → amazon → Meta → Microsoft` scroll past him!** |

*(Also confirmed in DevTools: Dual-mode `CONTACT` / `SPEAKING` split modal with underline-only inputs, dynamic speaking fields, cropped coral watermark, and `Escape` dismiss.)*

---

## 4. Site 3 — `joseadrianbuctuanon.dev` (`jab.dev`)

### 4.1 Stack & Exact Design Tokens
- **Architecture:** Next.js App Router (Turbopack) + **Lenis** + **Rive Runtime** (`@rive-app/canvas@2.54.0/rive.wasm`).
- **Fonts:** `General Sans` (display `500–700`) × `Quicksand` (body `300–700`) × `IBM Plex Mono` (`400–500`).
- **Exact Tokens:**
  ```css
  --bg: #10110f; --fg: #f2f0e8;
  --tile-a: #1a1b18; --tile-b: #232420;
  --muted: #9b9d95; --line: #2e2f2b;
  --signal: #c7ff3e; --on-signal: #10110f;
  --ink-2: #b9a7ee; --ink-3: #ffc83d;
  --ease: cubic-bezier(.16, 1, .3, 1);
  ```

### 4.2 Frame-by-Frame Video Timeline (`00:00.0` → `01:26.0`)
| Timestamp | Exact Visual / Animation Observed |
|---|---|
| `00:00.0`–`00:02.0` | **Acid-Lime Animated Preloader:** Full-bleed `#c7ff3e` screen with `jab.dev` + bottom-left progress rule; at **`00:02.0`**, 3D Jose literally runs across chasing Johnny the dachshund! |
| `00:03.0`–`00:08.0` | **Hero:** Stacked uppercase H1 with **lime geometric glyphs** + **live cycling word** (`DESIGNER` → `BUILDER` → `ENGINEER` → `VISIONARY` → `DEVELOPER`). At **`00:07.0`**, hovering over **Johnny the dachshund** pops up a tiny tilted bone bubble: **`"Arf arf ✦"`**! Bottom-right spinning octagon badge (`AVAILABLE FOR THE RIGHT TEAM ✦ CEBU GMT+8`). |
| `00:09.0`–`00:11.0` | **Boopable Rive Avatar Modal:** Header avatar opens full-screen blur modal; every click swaps expression + speech bubble: `"Hey, I'm Jose!"` (`00:09.0`) → **`"Tara, build tayo!"`** (`00:10.0`) → **`"Wassup bro"`** (`00:11.0`)! |
| `00:16.0` | **Full-Screen `clip-path` Menu Drawer:** Staggered giant links (`WORK`, `CAPABILITIES`, `ABOUT`, `LABS`, `INQUIRE`) w/ geometric glyphs, peeking 3D portrait right, `jose@codegourmet.io`, `● Available`, `Cebu · GMT+8`, 4 social buttons. |
| `00:19.0` | **Sinusoidal Wave SVG Text-Path Marquee** gliding along a smooth curve beneath the hero. |
| `00:20.0`–`00:25.0` & `01:12.0`–`01:23.0` | **Kinetic Statement Masterclass (Iris + Diagonal Slash Wipes!):** Alternates `#10110f` ↔ `#c7ff3e` with 3D voxels (`code`, `computer`, `cursor`, `bolt`, `shuttle`, `sparkle`). **Exact wipes discovered:**<br>• **`01:17.0`**: **Expanding circular iris wipe** flipping `#c7ff3e` → `#10110f`!<br>• **`01:21.0`**: **Bold diagonal shutter / slash wipe** tearing across the viewport into **`IMPACT.`** (`01:22.0` — letters drop in at staggered vertical positions and slight tilts!). |
| `00:26.0`–`00:29.0` | **Origin Story (`[◉]ESIGN FIRST, THEN CODE`)** with inline lime glyphs + **`10 YEARS. 20 SHIPPED PROJECTS.`** with floating 3D badminton shuttlecock voxel. |
| `00:30.0`–`00:32.0` | **Auto-Cycling Teams Strip:** `Fitcover`, `Netcare`, `Sympl`, `TweekIT`, `CPUcoin` softly pulsing opacity/contrast across 5 columns. |
| `00:31.0`–`00:36.0` | **"What I build" (`WH[◉]T I BUILD`) 2×3 Interactive Bento:** Active dark tile flips to **`#c7ff3e`** (`PRODUCT ENGINEERING` → `DESIGN & UX`) while right bone `#f2f0e8` panel swaps unique 3D Pixar scene of Jose & Johnny + 4 skill icon buttons. |
| `00:37.0`–`00:38.0` | **Full-Bleed Acid-Lime Tools Ribbon** (`nestjs`, `postgresql`, `supabase`, `prisma`, `graphql`…) separated by `✦`. |
| `00:38.0`–`00:44.0` | **My Works (`MY [◉]ORKS`):** Dual opposite-direction oversized UI mockup carousels (`Chatsi AI`, `CPUcoin`, `Dolan Cargo`, etc.). |
| `00:45.0`–`00:55.0` | **8 Filter Pills (`All 22`, `Featured 8`, … `AI 1`) + Ruled Project Index:**<br>• **Year Alphanumeric Scramble (`00:45.0`, `00:53.0`–`00:54.0`):** Years scramble through gibberish glyphs (`2077`, `21MM`, `202V`, `202R`) before snapping to real years!<br>• **Floating Row Hover Thumbnail (`00:49.0`–`00:50.0`):** Hovering `Dolan Cargo` or `LXTeam` pops a **tilted screenshot preview card with solid lime title pill** beside the cursor! |
| `00:56.0`–`00:58.0` | **Labs (`LAB[☘]`):** 2-col dot-matrix open-source starter cards with hover action overlay (`Read the lab →`, `Live demo ↗`, `GitHub ↗`). |
| `01:00.0`–`01:07.0` | **Footer (`l[☘]t's talk`) + Waving Rive Character:** Massive `jose@` (double-outline lime `@`) / `codegourmet.io` (lime `.io`), `I'm open to` pills, `Copy email`, waving 3D Jose cycling **`"Hi there! ✦"`** (`01:03`) → **`"Kamusta! ✦"`** (`01:04`) → **`"Vibe check: passed ✦"`** (`01:05`) → **`"Lowkey ready to ship ✦"`** (`01:06`–`01:07`)! |

---

## 5. Site 4 — `portfon.framer.website`

### 5.1 Stack & Exact Design Tokens
- **Platform:** Framer + React + `framer-motion` + Framer CMS (`framercms`).
- **Font:** Single-family **`Inter Display`** (`500, 600, 700`, OpenType `"blwf", "cv03", "cv04", "cv09", "cv11"`).
- **Exact Tokens:** `#f6f7fa` (canvas), `#e9ecf3` (hairline borders), `#101010` (ink/CTAs), `#cfd3df` (hero grey), `#365dff` (cobalt arch), `radial-gradient(..., #0a1d63, #1b46f5)` (Services/Pricing/Testimonials/Footer glow).

### 5.2 Frame-by-Frame Video Timeline (`00:00.0` → `00:21.6`)
| Timestamp | Exact Visual / Animation Observed |
|---|---|
| `00:00.0`–`00:02.3` | **Hero Entrance & Counter Roll:** Reload at `00:01.3` springs the royal-blue portrait arch + tilted `Web design` pills upward while `Years Crafting Digital Products` rolls **`0+` → `3+` → `5+`** (`00:01.3`–`00:02.0`). *(Note `"DESINGER"` typo on giant faded backdrop.)* |
| `00:02.6`–`00:04.3` | **Scroll-Docking Hero Stat Cards:** `5+` and `20+` detach from Hero bottom-right, travel downward across the seam (**briefly overlapping `"About Me"` headline at `00:03.3`** — pitfall to guard against!), and dock cleanly into the About Bento top row (`00:04.3`). |
| `00:05.3`–`00:09.6` | **My Portfolio (`01`–`04`):** 4 tall stacked white cards (`520.8px`). **Custom Floating Eye Circle (`00:08.3`–`00:09.6`)** glides with the cursor over `Virex Marketing Website` & `Nova SaaS Platform`. |
| `00:10.3`–`00:12.6` | **Core Services Cobalt Glow Bento:** `Brand Identity` (tumbled pill tags — slight overlap on `Typography`/`Color Palette`), `Web Experience` (scrolling iPad mockup ticker), `UI/UX Design` (3D iPhone), `Development` (**semi-circular orbital arc of circular tool icons**), tall reaching-hands card (`Start A Project`). *(Duplicate placeholder copy across 3 cards.)* |
| `00:13.3`–`00:14.6` | **Pricing Plans:** Frosted glass Starter (`$1,800/mo`) vs crisp solid white Growth (`$3,200/mo`). |
| `00:15.3`–`00:16.6` | **Client Feedback Carousel** (`←`/`→` split card) + **FAQ Accordion** (periwinkle left card + 4 white rounded cards). |
| `00:17.0`–`00:18.0` | **Latest Articles Hover Reveal:** Notice slow fade-in at `00:17.3`; hovering `UX Insights` (`00:17.6`) pops a crisp white **`"View Details →"` pill** over the photo with subtle zoom. |
| `00:18.3`–`00:21.6` | **Footer & Frosted Card Sweep:** Cobalt radial glow, white twin-pill `Get In Touch`, 4 outlined glass icon cards (`Home`, `Services`, `About`, `Contact`). Sweeping cursor (`00:19.6`–`00:20.6`) fills each card with a **soft translucent white frosted wash** smoothly fading behind the pointer! |

---

## 6. Complete Unified Motion & Interaction Library

The exact **highest-impact animations** extracted across all 4 videos & audits, ready to build cleanly in Next.js + Framer Motion + Lenis:

1. **Signature Hero Entry + Cursor Lens / Head-Turn:**
   - Preload/reveal wipe (`ashish` orange flash or `jab.dev` quick minimalist bar) → condensed title flanked by `<h1>`/`</h1>` tags + cycling role word (`DEVELOPER`, `ARCHITECT`, `BUILDER`).
   - **Cursor X-Ray / Spotlight Lens** (`guiferreira`) OR **layered tilt/head-turn visual** (`ashish`) with subtle ambient drift.
2. **Dual-Header Swap → Frosted Capsule Pill (`ashish` + `jab.dev`):**
   - Inline navigation inside the Hero card → glides down as a centered frosted-glass capsule (`backdrop-filter: blur(18px) saturate(1.4)`) with `Services ⌄` mega-dropdown once past the hero.
3. **Twin-Pill Slot-Machine Rolling CTA (`portfon` + `guiferreira`):**
   - `[Label][→]` capsule + circle arrow; hover rolls duplicated label upward (`cubic-bezier(.22,1,.36,1)`) and rotates the arrow `45°`.
4. **Curved Sinusoidal SVG Wave Marquee (`jab.dev`):**
   - Flowing curved ticker separating the hero from the manifesto.
5. **Kinetic Statement with Iris / Diagonal Wipe (`jab.dev` + `guiferreira`):**
   - Scroll-scrubbed word-by-word opacity reveal (`--v`) transitioning cleanly across a dramatic dark ↔ accent contrast wipe.
6. **Dynamic Dark → Light Theme Morphing (`guiferreira`):**
   - Optional smooth background tint transition across pinned testimonials or active horizontal project showcase cards.
7. **Selected Work Dual-Mode Showcase (`ashish` + `jab.dev` + `portfon`):**
   - **Filter pills w/ circular superscript counts** (`All 6`, `Full-Stack 5`, `Frontend 4`, `AI & SaaS 3`).
   - **Stacked Scaling Deck (`ashish`):** Cards underneath `scale(0.93)` + dark scrim dim as next card glides over; hovering reveals the **magnetic accent `"View case"` circle cursor**!
   - **Ruled Index Mode (`jab.dev`):** Hovering rows **scrambles the year digits** (`202V → 2026`) and pops a **tilted floating thumbnail preview** beside the cursor!
8. **Capabilities Sliding Matte-Black Highlight Bar (`ashish`) + 2×3 Tile Bento (`jab.dev`):**
   - Hovering/selecting capability rows slides a crisp dark highlight bar (`layoutId`), inverting text white while swapping the sticky live preview dock / code snippet.
9. **True 3D / Pause-on-Hover Logo Ticker (`guiferreira` + `jab.dev`):**
   - Clean 3D perspective curved logo cylinder OR pause-on-hover dual-tone tool ticker separated by `✦`.
10. **Footer Variable-Weight Wave (`ashish`) + Rotating Stamp (`guiferreira`) + Frosted Nav Tiles (`portfon`) + Copy Email & Quip (`jab.dev`):**
    - Giant edge-to-edge variable-font footer wordmark where **each letter smoothly waves its `font-weight` (`wght`) as your cursor sweeps across!**
    - Rotating circular CTA stamp badge + 4 outlined glass icon nav tiles with frosted hover wash + dual-mode `CONTACT` / `HIRE ME` underline-only modal + `Back to top ↑`.

---

## 7. Definitive Bugs & Pitfalls to Avoid

| Reference Bug | Where Observed | Our Fix |
|---|---|---|
| Transparent fixed nav overlaps body text mid-scroll | `guiferreira.com` (`00:17.3`, `00:22.0`) | Frosted blur capsule + hairline border once scrolled past hero |
| Flying stat cards overlap `"About Me"` headline | `portfon` (`00:03.3`) | Guard z-index/scroll lane or use clean fade/translate beneath heading |
| Cursor image trail obscures readable headline | `ashish` (`00:13.5`–`00:18.5`) | Trigger trail inside a dedicated open band or keep opacity/size subtle behind text |
| Giant `"DESINGER"` typo & duplicated card copy | `portfon` | Proofread typed single-source `src/data/portfolio.ts` |
| Slow scroll-in blank cards | `portfon` (`00:17.3`) | Use forgiving `viewport={{ once: true, amount: 0.1 }}` |
| Missing `/favicon.ico` & `/icon-192.png` 404s | `jab.dev`, `ashish` | Ship `src/app/icon.svg` and metadata icons |
| Expanded talk photo clips CTAs on `640px` height | `guiferreira` | Use responsive `aspect-ratio` & flex gaps instead of absolute overlap |

---

## 8. The Ultimate Integrated Portfolio Blueprint

Combining **all 4 favorites** into one cohesive, zero-slop, unforgettable **Full-Stack Developer** portfolio:

- **Base Surface:** Warm Alabaster Paper `#f4f1eb` + Deep Obsidian `#111013` contrast bands (Capabilities, Project Deck accents, Footer).
- **Primary Accent (1 Pick — easily swappable via CSS var):**
  - **Option A — Vermilion-Orange `#ff4d1f`** (`guiferreira` × `ashish` — warmest, boldest, museum-grade contrast) *(Recommended)*
  - **Option B — Acid Lime `#c7ff3e`** (`jab.dev` — most electric dev-builder vibe)
  - **Option C — Cobalt Blue `#365dff`** (`portfon` — cleanest airy studio vibe)
- **Typography:** **`Bricolage Grotesque Variable`** (display + **interactive variable-weight wave in the footer!**) × **`Fraunces Variable`** (light/italic editorial serif contrast) × **`Inter Variable`** (clean body) × **`Spline Sans Mono`** (`<h1>`/`</h1>`, indices, counts, local clock, CV meta).
- **Interactive Stack:** Next.js App Router + TypeScript + Tailwind CSS v4 + **Lenis** + **Framer Motion** + **GSAP/ScrollTrigger** (optional for stacked deck scaling) + `lucide-react` + `sonner`.
- **Single-File Customization:** Every line of copy, project, image, CV link, email, social URL, and metric lives in `src/data/portfolio.ts`.


---

## 9. High-FPS Zoom Audit — Exact Math & Implementation Recipes (155 Zoomed Frames @ 2.5–6 fps)

Every animation below was inspected frame-by-frame at `760px` width per frame so we can recreate the **exact motion feel** cleanly in React + Framer Motion / GSAP + Lenis.

### 9.1 `ashishtewari.in` — Hero Entrance Choreography (`00:01.13 → 00:02.80`, ~1.67s)
| Offset | Element | Exact Motion |
|---|---|---|
| `0.00s` | Orange radial backdrop | Full-bleed rounded `22px` frame visible immediately |
| `0.17s → 0.84s` | Giant `ASHISH` condensed H1 | Enters from bottom-left with slight tilt (`translateY(35%) rotate(-2deg)` → `translateY(0) rotate(0)`), ease-out |
| `0.50s → 0.84s` | Vector portrait + Right white card | Portrait rises from bottom baseline; right card slides in horizontally (`translateX(100%)` → `0`) |
| `0.84s` | Top-left avatar + name | Fades in (`opacity: 0 → 1`) |
| `1.00s → 1.17s` | Bottom-left CTAs + client stack | Staggered upward fade (`y: 16 → 0`) |
| `1.34s` | Card inline nav | Fades in inside top of right white card |
| `1.50s → 1.67s` | `RÉSUMÉ` ivory card + `Download CV` + `<h1>`/`</h1>` tags | Final stagger reveal |

### 9.2 `ashishtewari.in` — Sliding Matte-Black Services Bar (`00:26.40 → 00:29.65`)
- **Single shared background element** (`position: absolute; background: #0e0e0e; border-radius: 6px;`) translates vertically (`transform: translateY(rowTop)`) between hovered rows with `layoutId` or GSAP `expo.out (.55s)` — caught mid-flight halfway between `Development` and `UI/UX` at `00:28.40` with smooth opacity cross-fade.
- Active row text flips cleanly to `#ffffff`.
- Right sticky preview dock swaps image vertically + updates pill counter (`01 / 05` → `05 / 05`).
- **Cursor state morph:** `"View case"` orange pill over work cards (`00:26.40`) → solid `#ff4d1f` circular dot over service rows (`00:26.90`–`00:29.65`).

### 9.3 `ashishtewari.in` — Footer Variable-Weight Piano Wave (`00:43.60 → 00:47.20`)
- Split the giant footer wordmark into individual character `<span>`s using a variable font (`wght` `100` → `900`, e.g. `Inter Variable` or `Bricolage Grotesque Variable`).
- On `pointermove` across the wordmark container, compute distance `d = Math.abs(cursorX - letterCenterX)` for each glyph:
  ```ts
  const sigma = containerWidth * 0.14; // ~180px on 1440px desktop
  const t = Math.exp(-(d * d) / (2 * sigma * sigma));
  const targetWeight = minW + (maxW - minW) * t; // 150 -> 850/900
  ```
- Smooth each letter's current weight with `current += (target - current) * 0.16` inside `requestAnimationFrame` and apply `fontVariationSettings: \`'wght' ${weight}\``.
- Verified frame positions: cursor on `A` (`00:44.20`) → `A:900, s:600, h:200, ish:100`; cursor on `h/i` (`00:44.60`) → `A:100, s:300, h:800, i:900, s:600, h:200`; cursor on `s/h` (`00:47.20`) → `Ash:100, i:650, s:900, h:900`.

### 9.4 `guiferreira.com` — Hero X-Ray Cyborg Cursor Lens (`00:02.80 → 00:07.80`)
- Two stacked full-bleed `<img>` layers in identical pose: base studio portrait + alternate overlay layer (e.g., schematic/cyborg/architecture variant).
- Overlay layer clipped with **crisp hard-edged circle** (`clip-path: circle(125px at var(--mx) var(--my))`, zero feather blur) tracking smoothed cursor position (`lerp 0.18`).
- Works seamlessly even behind the H1 typography (`z-index` below text, above base photo).

### 9.5 `guiferreira.com` — Pinned Hero → Spotlight Circle + SVG Signature (`00:12.60 → 00:15.60`)
1. `0.0–0.4s`: Hero H1, client logos, and award badges fade cleanly out (`opacity: 1 → 0`).
2. `0.4–1.0s`: Full bright studio photo sits completely unobstructed.
3. `1.0–1.4s`: Dark `#0e0d12` mask closes inward into a **`~380px` centered circle** bordered by a `1px` `#ff4f2b` ring + outer dashed concentric circle.
4. `1.6s`: Photo inside circle cross-fades to the AI/alternate portrait while **dual opposite-direction giant marquees** glide behind the circle (row 1: accent light serif; row 2: white condensed sans).
5. `2.6–3.0s`: Handwritten accent **SVG signature path** animates `stroke-dashoffset` from `pathLength` → `0` right across the center of the circle.

### 9.6 `guiferreira.com` — Testimonials Color-Morph + Blur Dissolve (`00:27.60 → 00:32.40`)
- Simultaneously:
  1. Section background continuously interpolates across 5 stops: `#0e0d12` → `#c6c0b6` → `#d4cec4` → `#e6e0d6` → `#f2ede4`.
  2. Outgoing/incoming quote + avatar cross-fade with **Gaussian blur dissolve** (`filter: blur(0px) → blur(8px) → blur(0px)`) and slight vertical offset.
  3. Flanking tilted photos (`±3°–6°`) drift outward at staggered parallax speeds and scales.

### 9.7 `jab.dev` — Preloader, Kinetic Wipes & Row Micro-Choreography
- **Preloader (`00:00.40 → 00:03.20`):** Solid accent screen with thin bottom-left progress rule + running character animation; on completion, fades straight out (`opacity: 1 → 0`) revealing the **already-rendered hero** directly underneath (`00:03.20`).
- **Kinetic Statement Exact Transition Sequence (`01:12.50 → 01:23.34`):**
  1. `01:13.50`: **Diagonal triangular `clip-path: polygon(...)` wipe** sweeps dark → accent.
  2. `01:13.83–01:14.83`: Masked bottom-up letter reveal (`overflow: hidden`, `y: 105% → 0%`).
  3. `01:16.17–01:16.50`: Baton-pass word scaling — `"FIX"` pops centered huge, then shrinks/glides left as the next phrase slides in horizontally.
  4. `01:21.06 → 01:21.34`: **Split-circle pinwheel glyph expands → 45° diagonal Venetian-shutter bands** sweep dark → accent.
  5. `01:22.49 → 01:23.06 → 01:23.34`: `"IMPACT."` lands center huge → **crisp black circular dot expands from dead center** returning to dark with only key impact words highlighted in accent!
- **Project Row Hover (`00:48.20 → 00:50.70`):**
  1. **Alphanumeric Year Scramble** on scroll-in (`202G → 202< → 2025` over ~500ms; `204T → 2024` over ~250ms).
  2. **Right Arrow Rotation:** diagonal `↗` rotates `45°` into horizontal `→` on hover.
  3. **Floating Thumbnail Container:** dark translucent rounded card with solid accent pill label bottom-left smoothly swaps screenshots while tracking the hovered row.


---

## 10. Final Approved Specification — Ready to Build

> **Locked-In Direction:** Warm Alabaster Paper (`#f4f1eb`) + Matte Obsidian (`#111013`) + **Vermilion-Orange (`#ff4d1f`)** + Warm Ivory (`#f6ece3`). Zero fake human portraits, zero X-ray lens.

### 10.1 Approved Hero Interactive Trio (Photo-Free Showstopper)
All 3 features combine inside the **70% vermilion-orange rounded split hero panel** (`border-radius: 22px`):

1. **#1 Magnetic `+` Crosshair Grid + Liquid Spotlight:**
   - Crisp grid of subtle white `+` crosshair ticks layered across the vermilion radial gradient.
   - Each `+` smoothly rotates, scales (`1.0 → 1.35`), and brightens when the cursor passes near it (`rAF` + distance falloff), paired with a warm radial cursor spotlight gliding beneath the typography.
2. **#2 Headline Variable-Weight Piano Wave:**
   - Monumental left-side headline framed by tiny monospace `<h1>` / `</h1>` tags (`ashishtewari.in`):
     - `FULL-STACK` *(variable grotesque uppercase)*
     - `developer` *(delicate editorial italic serif — `Fraunces`)*
     - `& ARCHITECT` *(variable grotesque uppercase)*
   - Hovering across the letters applies Ashish's **Gaussian variable-weight wave** (`wght: 200 → 900`, `sigma ≈ 14%` container width, `rAF` lerp `0.16`).
3. **#3 Interactive 3D Tech Orbit / System Graph:**
   - Right side of the orange hero canvas hosts a sleek **drag-to-orbit 3D concentric ring constellation** (`NEXT`, `NODE`, `DB`, `AI`, `DOCKER`, `TS`, `API`) linked by subtle glowing hairline paths and animated data pulses.
   - Dragging rotates the entire 3D orbital plane smoothly with inertia; clicking any node illuminates it and updates the crisp frosted telemetry pill below (e.g., `API LAYER · 38ms P95 · 99.98%`).
   - Subtle monospace hint below: `DRAG TO ORBIT · CLICK NODE`.

**Hero Framing Extras:**
- **Right 30% Warm-White Inset Card (`#fffdf9`):** Inline top nav (`Work · About · Stack · Contact`), highlighted intro copy (`fast, modern` in `#ff4d1f`), warm ivory `RÉSUMÉ` card (`#f6ece3`) with dark espresso `Download CV →` pill + `PDF · 2 PAGES`, and live green-dot availability (`AVAILABLE FOR WORK · Q1 2027`).
- **Hero Bottom Ribbon:** Curved **sinusoidal SVG wave marquee** (`NEXT.JS ✦ TYPESCRIPT ✦ NODE.JS ✦ POSTGRESQL`) from `jab.dev`.
- **Hero Entrance (`1.67s`):** Solid `#ff4d1f` preloader fade-out over the mounted hero → slight-tilt headline rise → orbit spring-in → right white panel slide-in → staggered `RÉSUMÉ` card & `<h1>`/`</h1>` tags.

### 10.2 Approved Full-Site Section & Animation Map
| Order | Section | Core Visual & Interactive Mechanics |
|---|---|---|
| 01 | **Dual-Header Swap** | Hidden frosted capsule while inside hero → glides down smoothly (`transform .6s cubic-bezier(.16,1,.3,1)`) past hero with `Work`, `Capabilities ⌄` mega-dropdown, `About`, `Labs`, `Contact`, and twin-pill rolling `Let's talk` CTA. |
| 02 | **Hero Split Frame** | Approved Hero Interactive Trio (**#1 Magnetic `+` Grid + #2 Headline Weight Wave + #3 Interactive 3D Tech Orbit**) + White Inset Résumé Card + Sinusoidal SVG Wave Marquee. |
| 03 | **Kinetic Statement Band** | Full-bleed dark `#111013` ↔ `#ff4d1f` **diagonal `clip-path` wipe** + masked bottom-up letter reveal (`y: 105% → 0%`) + baton-pass highlight word + **center black dot expanding back to dark**. |
| 04 | **About & Outcomes** | Word-by-word scroll-scrubbed opacity reveal (`--v`) + 4-col hairline rolling counters (`4+`, `28+`, `98`, `100%`) + 7 platform shipped-count badges (`Next.js 14`, `React 22`, `Node.js 16`, etc.) + pause-on-hover dual-tone tool ticker. |
| 05 | **Selected Work (Dual Mode)** | Filter pills with superscript circular counts (`All 6`, `Full-Stack 5`, `Frontend 4`, `AI & SaaS 3`) + toggle:<br>• **Stacked Deck Mode:** incoming card scales covered card down to `0.93` + dark scrim; hovering swaps custom cursor to **magnetic `#ff4d1f` `"View case"` circle**.<br>• **Ruled Index Mode:** scroll-in **alphanumeric year scramble** (`202V → 2026`), arrow rotates `↗ → →`, and floating tilted thumbnail preview trails the row. |
| 06 | **Capabilities / Services** | Dark `#111013` band with **sliding highlight bar** (`layoutId` spring) across rows (`01`–`04`), inverting text while cross-fading a **sticky right preview dock** (`01/04`–`04/04`) with code snippet, deliverables, and metrics. |
| 07 | **Six-Week Process Bento** | Asymmetric 2×2 editorial grid pairing studio shots with dark/light narrow cards + scroll-linked progress rail (`scaleX: 0 → 1`). |
| 08 | **Labs & Open Source** | Dot-matrix cards (`● Open source` pill) with hover dark-scrim action overlay (`Live demo ↗`, `Code ↗`). |
| 09 | **Testimonials Stage** | **5-stop color-morphing background** (`#111013 → #c6c0b6 → #d4cec4 → #e6e0d6 → #f4f1eb`) + **Gaussian `blur(0 → 8px → 0)`** quote dissolve + drifting tilted ambient cards. |
| 10 | **FAQ & Recognition** | Sticky left mini-card + single-open hairline accordion (active circular button turns `#ff4d1f` with white `−`) + recognition ledger. |
| 11 | **Footer & Dual-Mode Modal** | Curved `#ff4d1f` wave top edge → matte obsidian `#111013` slab → **giant variable-weight piano-wave footer wordmark** → rotating circular stamp badge → **4 outlined glass icon nav cards** with frosted hover sweep → `Copy email` → `Back to top ↑` + split-panel **`PROJECT` / `HIRING` modal** (`dialog`, underline-only inputs, `Escape` dismiss). |
| 12 | **Case Studies (`/work/[slug]`)** | Sticky 2-column left project/stack sidebar + editorial visuals + architecture list + `Next project ↓` chaining. |

### 10.3 Explicitly Excluded Pitfalls
- No personal headshot / fake portrait / X-ray lens.
- No fully transparent mid-scroll header overlapping text (`guiferreira` quirk fixed with frosted capsule).
- No flying stat cards colliding with `"About Me"` (`portfon` quirk avoided).
- No full-screen image trail obscuring headlines (`ashish` quirk avoided).
- Include `src/app/icon.svg` so there are zero favicon 404 errors.
- Keep **all** personal details, projects, metrics, and links editable in one file: `src/data/portfolio.ts`.
