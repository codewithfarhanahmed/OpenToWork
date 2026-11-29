---
name: Farhan Ahmed · Full-Stack Developer
description: A graphite developer portfolio with one acid-green accent, built in front of the visitor by five acid worker cursors.
colors:
  bg: "#07080a"
  surface: "#0d0f12"
  surface-2: "#13161b"
  surface-3: "#1a1e25"
  line: "rgba(255,255,255,.08)"
  line-2: "rgba(255,255,255,.14)"
  text: "#ededef"
  muted: "#a0a3ab"
  dim: "#8a8e98"
  glow: "#ffffff"
  glow-soft: "rgba(255,255,255,.14)"
  acid: "#c6ff3d"
  acid-2: "#8dff5c"
  acid-3: "#2ef0a6"
  acid-soft: "rgba(198,255,61,.16)"
  live: "#c6ff3d"
  mark-ink: "#0a0a0b"
  chrome-well: "#0b0d10"
  chrome-bar: "#121419"
  chrome-light: "#2b2f37"
  scrollbar: "#2a2f38"
typography:
  display:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(39px, 4.875vw, 72px)"
    fontWeight: 600
    lineHeight: 0.96
    letterSpacing: "-0.04em"
  display-close:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(30px, 4.8vw, 66px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(25.5px, 3.45vw, 45px)"
    fontWeight: 600
    lineHeight: 1.04
    letterSpacing: "-0.035em"
  case-title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(21px, 2.25vw, 30px)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.035em"
  tagline:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(15px, 1.575vw, 21px)"
    fontWeight: 500
    letterSpacing: "-0.02em"
  index-name:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(18px, 1.7vw, 22px)"
    fontWeight: 600
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(15px, 1.35vw, 18px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "\"ss01\", \"cv11\""
  body-sm:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Geist, ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.005em"
  mono-label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.4
  mono-tag:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Menlo, monospace"
    fontSize: "13px"
    fontWeight: 500
    lineHeight: 1.35
  hand:
    fontFamily: "Kalam, cursive"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.15
rounded:
  tag: "3px"
  chip: "4.5px"
  sm: "6px"
  inner: "7.5px"
  peek: "8px"
  frame: "9px"
  r: "12px"
  xl: "18px"
  pill: "749.25px"
spacing:
  gutter: "clamp(13.5px, 3vw, 42px)"
  tight: "9px"
  gap: "12px"
  card-pad: "clamp(16.5px, 1.95vw, 27px)"
  section: "clamp(60px, 7.5vw, 105px)"
  wrap: "900px"
  nav-wrap: "990px"
components:
  button-primary:
    backgroundColor: "{colors.acid}"
    textColor: "{colors.bg}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "34.5px"
  button-primary-sm:
    backgroundColor: "{colors.acid}"
    textColor: "{colors.bg}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 10.5px"
    height: "27px"
  button-ghost:
    backgroundColor: "rgba(255,255,255,.04)"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "34.5px"
  button-primary-on-acid:
    backgroundColor: "{colors.bg}"
    textColor: "{colors.acid}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "34.5px"
  button-ghost-on-acid:
    backgroundColor: "transparent"
    textColor: "{colors.bg}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 15px"
    height: "34.5px"
  link:
    textColor: "{colors.text}"
    typography: "{typography.body-sm}"
    padding: "0 0 2px"
  card:
    backgroundColor: "{colors.surface-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.r}"
    padding: "{spacing.card-pad}"
  close-panel:
    backgroundColor: "{colors.acid}"
    textColor: "{colors.bg}"
    rounded: "{rounded.xl}"
    padding: "clamp(36px, 5.25vw, 72px) clamp(16.5px, 3vw, 48px)"
  browser-frame:
    backgroundColor: "{colors.chrome-well}"
    rounded: "{rounded.frame}"
  browser-bar:
    backgroundColor: "{colors.chrome-bar}"
    textColor: "{colors.muted}"
    typography: "{typography.mono-label}"
    height: "27px"
    padding: "0 9px"
  nav-link:
    textColor: "{colors.muted}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.sm}"
    padding: "5.25px 9px"
  index-row:
    textColor: "{colors.text}"
    typography: "{typography.index-name}"
    padding: "20px 4px"
  index-peek:
    rounded: "{rounded.peek}"
    width: "240px"
  stack-term:
    textColor: "{colors.acid}"
    typography: "{typography.mono-label}"
    width: "110px"
  margin-note:
    textColor: "{colors.acid}"
    typography: "{typography.hand}"
    width: "190px"
  cursor-tag:
    backgroundColor: "{colors.acid}"
    textColor: "{colors.bg}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.tag}"
    padding: "2.25px 5.25px"
  ship-chip:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    typography: "{typography.mono-tag}"
    rounded: "{rounded.chip}"
    padding: "3px 7.5px 3px 6px"
  hud:
    backgroundColor: "rgba(13,15,18,.86)"
    textColor: "{colors.muted}"
    rounded: "{rounded.pill}"
    padding: "6px 6px 6px 9px"
  boot-terminal:
    backgroundColor: "#0b0c0f"
    textColor: "{colors.muted}"
    typography: "{typography.mono-label}"
    rounded: "{rounded.inner}"
    padding: "12px 15px"
---

# Design System: Farhan Ahmed · Full-Stack Developer

## Overview

**Creative North Star: "The Live Build"**

A near-black graphite workspace where five acid-green worker cursors (frame.tsx, copy.md, fill.css, media.png, ship.sh) build the portfolio in front of the visitor. Each section arrives unbuilt. Frame draws its outline bright, Copy types its words behind an acid caret, Fill spreads its surface from the click point, Media develops its images out of a greyscale blur, and Ship stamps a mono "deployed" chip. Then the crew parks off-screen. The page is set in Geist, and Geist Mono carries the developer voice.

The register is a premium product page at the Apple / Linear / Vercel bar, pulled toward a developer terminal. The interface is greyscale with one accent: an acid-green family (lime through mint) that marks what acts, what is alive, and the two set-piece glows. In the user's revision the page was also de-templated so it reads as written by a person. Headings are plain first-person statements. About is prose with a stack list. The smaller projects form an editorial index. Kalam handwritten notes sit in the margins. The layout is drawn at 75% scale (every measurement is the full-size value times 0.75, which is why values like 34.5px and 749.25px appear), with a hard readable floor of 13px and 14px body text.

The user rejected the earlier Truck-Art Workshop world, and nothing from it carries forward. The user also retired the earlier monochrome "white is the only light" rule in favour of the single acid accent.

**Key Characteristics:**
- Graphite ground with an acid radial light bleeding in from the top-left and a slow point-and-line globe (grey points, faint acid lines) at 50% opacity. No dot grid.
- One accent family, acid green. Hue elsewhere exists only inside real project screenshots.
- Geist 600 display set tight (never tighter than -0.04em). Geist Mono handles nav, tags, dates, URLs, logs and data labels, and Kalam handles the margin notes.
- 75% scale with a 13px text floor and 14px body.
- Five acid cursors build every major block live in about 2 s, once. Reduced motion or Skip shows the finished page.

## Colors

A graphite-to-bone greyscale carries the page. A single acid-green family carries action, life and light.

### Primary
- **Acid** (`acid`): the accent and its anchor. Used for the cursor arrows and the ring pulse, the typing caret, live dots (`live`), stack-list terms, feature checks, margin notes and their arrows, the timeline rail head, HUD avatar letters, the text-selection fill, the link-hover underline, and the hot centre of the pointer spotlight.
- **Acid Gradient** (`--acid-grad`: 115deg from #e6ff57 through `acid` at 38% and `acid-2` at 68% to `acid-3`): the fill of every primary pill, the cursor tags, the brand mark and the drenched closing panel. Ink on it is always `bg`.
- **Acid Lime** (`acid-2`) and **Acid Mint** (`acid-3`): gradient stops only. Mint also tints the outer ring of the hero light bleed (7%).
- **Acid Wash** (`acid-soft`, 16%): the pressed Sound button in the HUD. A 7% acid wash also fades across index rows on hover.

### Neutral
- **Graphite Night** (`bg`): page ground, theme color, and the ink on every acid surface.
- **Graphite Surface ramp** (`surface`, `surface-2`, `surface-3`): cards fill with a vertical gradient from `surface-2` to `surface` at 70%. `surface` also backs the deployed chip.
- **Hairline** (`line`, 8% white): resting card outlines, nav underline, and the rules of the domains strip, stack list, index rows, timeline and case notes.
- **Hairline Strong** (`line-2`, 14% white): ghost-button ring, browser and peek frame rings, HUD and terminal rings, and link underlines.
- **Bone** (`text`) and **Emitted White** (`glow`): reading text, and light that is emitted (the focus ring, the current timeline node and the outline while Frame draws it).
- **Ash** (`muted`): secondary copy, ledes, nav links, URLs and the grey second line of the hero name.
- **Smoke** (`dim`): mono metadata such as dates, facts, data labels and figcaptions.
- **Chrome** (`chrome-well`, `chrome-bar`, `chrome-light`): the browser-frame image well, its title bar and its three greyscale traffic lights.

### Named Rules
**The One Acid Rule.** The interface has exactly one hue family, acid lime to mint. It marks what acts (primary pills), what works (the crew, caret and checks), what is live (dots), the margin voice (notes) and two lights (the hero bleed and the flagship under-glow). Everything else stays on the greyscale ramp.

**The Drenched Close Rule.** The closing panel is the one surface drenched in the acid gradient. On it the ink inverts. Text is `bg` (body at 78%), the primary pill becomes `bg` with acid text, the ghost becomes a 1.5px ink ring, and links turn ink.

**The Screenshot Exception Rule.** Any color outside the acid family appears only inside real project screenshots and design-work photographs, and it arrives through Media's develop step (from a `saturate(0)` blur to full color). The portrait is kept greyscale (`grayscale(1) contrast(1.08)` with a 2.25px scan-line overlay).

## Typography

**Display Font:** Geist (with ui-sans-serif, system-ui)
**Body Font:** Geist, with stylistic sets `ss01` and `cv11` on
**Label/Mono Font:** Geist Mono (with ui-monospace, SFMono-Regular, Menlo)
**Hand Font:** Kalam 400 (with cursive), for margin notes only

**Character:** Geist is the product voice: tight, confident and quiet. Geist Mono is the machine voice, used by the crew and the terminal. Kalam is the author scribbling in the margin. The split is semantic. A string that would appear in a terminal, URL bar, log or data table is set in mono. A personal aside is set in hand.

### Hierarchy
- **Display** (600, clamp(39px, 4.875vw, 72px), 0.96, -0.04em): the hero name on two lines, the second line in `muted`. The close heading and the start-screen title use the same -0.04em at their own sizes.
- **Headline** (600, clamp(25.5px, 3.45vw, 45px), 1.04, -0.035em, balanced): section titles, written as one plain first-person statement in a single color.
- **Case Title** (600, clamp(21px, 2.25vw, 30px), 1.05, -0.035em): flagship names. The wide flagship steps up to clamp(25.5px, 3vw, 39px).
- **Tagline** (500, clamp(15px, 1.575vw, 21px), -0.02em): the one-line role statement under the name.
- **Index Name** (600, clamp(18px, 1.7vw, 22px), -0.02em): project names in the editorial index.
- **Title** (600, clamp(15px, 1.35vw, 18px), 1.2, -0.02em): card headings. Timeline roles are 14.25px. Work and cert titles drop to 13px.
- **Body** (400, 14px, 1.6): the page default. Stack-list values are 14.5px. Ledes and pitch range from 13px to 14.25px in `muted`, capped at 52–58ch.
- **Body Small** (13px): card copy, feature lists, case notes and captions. This is the floor.
- **Mono Label** (400/500, 13px, 1.4–1.8): nav links, cursor tags, the HUD log, dates, URLs, the domains strip, the fact line, stack terms, data-list terms, index meta, the boot terminal, and the visitor count (tabular, +0.06em).
- **Hand** (Kalam 400, 17px, 1.15): margin notes in acid.

### Named Rules
**The Tight But Not Crushed Rule.** Display tracking stops at -0.04em. Headlines and case titles sit at -0.035em, and titles and index names at -0.02em. Never go tighter.

**The Machine Voice Rule.** Geist Mono is for strings a machine would print: navigation, file-name cursor tags, `[build] stage › name` log lines, dates, domains, facts, data labels and the terminal. Human sentences stay in Geist.

**The Margin Note Rule.** Kalam is used only for short, lowercase, first-person asides in acid. Each note is rotated -4deg, carries a hand-drawn SVG arrow (1.6 stroke) pointing at what it annotates, and is limited to one per section. Notes are never used for headings, data or navigation. Below 900px a note drops into the flow under its subject at -2deg and loses its arrow.

**The 13px Floor Rule.** The layout is drawn at 75% scale, but text never follows it below 13px. Body is 14px.

## Layout

- **Column:** content sits in a `min(900px, 100%)` wrap with a fluid gutter (clamp(13.5px, 3vw, 42px)). The fixed nav runs to 990px and is 45px tall. Sections are separated by clamp(60px, 7.5vw, 105px) of top padding, and section heads cap at 570px.
- **Rhythm:** cards sit on a 12px gap. The dense award and cert grids use 9px, as do buttons and pairs internally.
- **Hero:** full small-viewport height, a 1.35fr / 0.85fr grid of copy and portrait card, closed by the full-width domains strip between two hairlines. A margin note hangs off the portrait's left edge.
- **About:** a 1.25fr / 1fr split. Prose (heading plus two ledes) sits on the left, and a definition list sits on the right with rows of a 110px mono acid term and a value, divided by hairlines.
- **Projects:** the wide flagship (browser frame full width at 16:7.95, then a two-column case) and a flip flagship (1fr copy / 1.2fr browser, with the browser ordered second). The rest is an editorial index: hairline-ruled rows on a 1fr / 1.7fr / 0.9fr / auto grid (name, description, mono meta, mono domain).
- **Design work:** a 12-column grid with a full-width artboard→print pair, an 8 + 4 brochure and standee, then 6 + 6.
- **Close:** left-aligned copy inside the drenched panel.
- **Responsive:**
  - At 1000px, awards drop to three columns and certs to two.
  - At 980px, flagships stack with the browser first.
  - At 900px:
    - The hero stacks with the portrait first, as a square thumbnail capped at 187.5px with no caption.
    - About goes to one column.
    - Index rows stack and the peek is hidden.
    - Margin notes go static.
    - The wide case goes to one column.
    - Work tiles go half width.
    - The pair stacks and its arrow rotates 90°.
  - At 860px, nav links hide and the Resume pill moves right.
  - At 700px, timeline rows stack the date above the role.
  - At 600px, work tiles go full width and the HUD hides its avatars.
  - At 560px, awards go to two columns and certs to one.

## Elevation & Depth

Depth comes from tone and light, not shadow. Cards separate from the ground through the graphite gradient and an 8% hairline. On interaction they light up (the acid-hot spotlight border) rather than lift. Real shadows are limited to things that float: browser frames, index peeks, cursors and the HUD. Glows are acid and appear in three places: the primary pill's under-glow, the wide flagship's under-glow, and the hero light bleed. Under the content are two fixed atmosphere layers: an acid radial bleed at the top-left (blurred 10px, 20% acid to 7% mint to transparent) and the three.js globe at 50% opacity (light grey points at 70%, acid lines at 16%).

### Shadow Vocabulary
- **Acid pill glow** (`0 10px 30px -12px rgba(198,255,61,.55)`; hover `0 14px 38px -12px rgba(198,255,61,.75)` with a 1px lift): the primary action glows beneath. On the drenched panel it is removed.
- **Flagship under-glow** (`0 0 0 1px line-2, 0 50px 120px -50px rgba(198,255,61,.45)`): only the wide flagship's browser frame.
- **Frame drop** (`0 0 0 1px line-2, 0 22.5px 45px -30px rgba(0,0,0,.9)`): browser-chrome frames.
- **Peek drop** (`0 0 0 1px line-2, 0 24px 50px -20px rgba(0,0,0,.9)`): the index hover screenshot.
- **Float** (`inset 0 0 0 1px line-2, 0 12px 30px -16px rgba(0,0,0,.8)`): the HUD.
- **Cursor** (`drop-shadow(0 2px 4.5px rgba(0,0,0,.6))`) and **cursor tag** (`inset 0 0 0 1px rgba(255,255,255,.55), 0 4.5px 12px -6px rgba(0,0,0,.8)`).

### Named Rules
**The Light Not Shadow Rule.** Resting cards carry no drop shadow. Hover answers with the pointer spotlight on the border (acid at the centre, fading through 8% white). Only floating things cast shadows, and only action and the flagship cast acid glow.

**The Hairline Rule.** Strokes are 1px white-alpha: inset rings on containers and pills, hairline rules between list rows, and the drawn SVG outline on cards. Never use opaque grey borders.

## Shapes

The geometry is softly rounded and product-grade, nested by depth:
- 18px for the portrait and the close panel
- 12px for cards
- 9px for browser frames
- 8px for the index peek
- 7.5px for images inside cards and the boot terminal
- 6px for nav links and the brand mark
- 4.5px for the deployed chip and the URL field
- 3px for cursor tags

Actions, status, the HUD and cert tags are full pills, and an inner radius is always smaller than its container. Browser frames carry three 7.5px greyscale circles and a centered mono URL pill with a lock glyph. Two elements break the straight grid on purpose, both slightly rotated: the margin notes (-4deg) and the index peek (-3deg → -2deg).

## Components

### Buttons
One acid pill per cluster. Everything else recedes.
- **Shape:** full pill (749.25px), 34.5px tall with 15px side padding. The nav uses a 27px small pill.
- **Primary:** acid-gradient fill with `bg` ink, Geist 600 13px, and a leading or trailing stroke icon. Used for Download CV, Resume, Email me and Enter with sound.
- **Hover / Focus:** a 1px lift with a stronger acid glow. Focus is a 2px white outline at a 2.25px offset.
- **Ghost:** a 4% white fill with a 14% inset ring that brightens to 30% on hover. Used for View projects, Visit domain, Enter quietly and the secondary CV action.
- **On acid (close panel):** the primary inverts to a `bg` fill with acid text and no glow. The ghost becomes transparent with a 1.5px ring of 55% ink.
- **Link:** 13px Geist 500 with a 1px `line-2` underline 2px below and a trailing outbound arrow. On hover the underline turns acid and the text white. Phone and email links switch to mono.
- **Paintable:** buttons fill from the brush like cards (their fill sits on `::before`), but their drawn outline stays transparent.

### Cards / Containers
- **Corner Style:** 12px (`r`). 18px for the portrait and close.
- **Background:** the paint-from-brush fill. The surface gradient lives on `::before`, clipped by a circle that grows from the Fill cursor's click point (0 → 150% over 0.7s, expo-out).
- **Border:** an SVG rect with `pathLength=1` and a non-scaling stroke. Frame draws it at 75% white, then it settles to the hairline over 0.9s (25% ink on the close panel).
- **Spotlight:** on hover, a 1px border mask shows a 270px radial gradient centered on the pointer (acid at 60%, then 8% white at 40%, then transparent).
- **Internal Padding:** clamp(16.5px, 1.95vw, 27px). Media cards tighten to 6–10.5px.

### Browser-Chrome Frame
Every flagship screenshot is framed: 9px radius, `chrome-well` body, a 27px `chrome-bar` with greyscale traffic lights, a centered mono URL pill showing the live domain, and the frame drop. Images are 16:10, cropped to the top.

### Editorial Index
This is the list for the smaller projects. Each row is a full-width link between hairlines with four parts: the name in Index Name type, a `muted` 14px description, `dim` mono meta (place · type), and the mono domain with an outbound arrow. On hover:
- An acid wash fades in from the left (7% → transparent at 70%).
- The row indents from 4px to 14px (0.35s, expo-out).
- The domain turns acid.
- A 240px screenshot peek appears 120px from the right edge, rising from scale 0.94 at -3deg to 1 at -2deg.

Below 900px, rows stack and the peek is hidden.

### Stack List
This is the About definition list. Rows are divided by hairlines, with 14px vertical padding, a 110px column for a mono acid term written as a first-person verb phrase ("I build with", "I design in"), and a 14.5px `text` value.

### Margin Note
A Kalam 17px acid aside, at most 190px wide, rotated -4deg and absolutely placed beside its subject, with a 46×34 hand-drawn arrow. Notes rise in with the block's `data-show` stagger and are not interactive. See The Margin Note Rule.

### Closing Panel
An 18px-radius card painted with the acid gradient. It holds a left-aligned -0.04em display line, body text at 78% ink capped at 46ch, the inverted pill pair, and a row of ink underline links. The Copy caret switches to ink here.

### Navigation
A fixed 45px bar of 72% graphite with saturate-and-blur glass and an 8% bottom hairline. The brand is a 19.5px acid-gradient tile with mono "FA", plus the name in Geist 600. Links are Geist Mono 13px `muted` with a 5% white hover wash on a 6px radius. Below 860px only the brand and the small acid Resume pill remain.

### The Crew (Cursors)
Five 15px acid arrow cursors with a `bg` stroke (all five `--c-*` tokens are `acid`). Each carries a mono file-name tag on the acid gradient with `bg` ink and a 55% white ring: frame.tsx, copy.md, fill.css, media.png, ship.sh. The workers are told apart by their tags, not by color. They follow targets with a 0.3 per-frame ease, shrink to 0.8 and emit an acid ring pulse on click, and park off-screen to the right (stacked 30px / 26px apart) when idle.

### The Build Engine
- **Attributes:**
  - `data-build` marks a block that is built once, named for the HUD by `data-name`.
  - `data-outline` gets a drawn SVG outline.
  - `data-type` is typed with a blinking acid block caret (0.7s steps).
  - `data-paint` fills from the brush.
  - `data-develop` images start at opacity 0 with a 10.5px blur, `saturate(0)` and 1.02 scale, and resolve over 1.4s.
  - `data-show` items rise 7.5px into view, staggered 55ms each.
- **Stages and timings (base speed):**
  - Frame: 850ms budget, at most 520ms per outline.
  - Copy: starts at +200ms, with 1150ms shared by string length.
  - Fill: starts at +280ms, 700ms, at most 420ms between clicks.
  - Media: starts at +200ms, 650ms, at most 520ms between images.
  - Ship: 240ms, then the deployed chip.
  - A full block lands in about 2s. A batch holds up to six in-view blocks and runs at 1.6x when a backlog builds or more than three blocks are waiting. Blocks scrolled past are finished instantly.
- **Still state:** with reduced motion, a Skip this session (sessionStorage), or no IntersectionObserver, the `will-build` class is never set before first paint, and every block renders finished. Skip turns into Rebuild.

### HUD
A bottom-right floating pill of 86% graphite glass with a `line-2` ring and the float shadow. It holds:
- Five mono two-letter avatars (fr co fi me sh) with acid letters on `bg` tiles.
- The mono log line `[build] stage › section`.
- Two small mono pill buttons, Skip build / Rebuild and Sound. When pressed, Sound shows `acid-soft` with acid text.

### Deployed Chip
Ship's stamp: 4.5px radius, `surface` fill, `line-2` ring and mono 500 13px "deployed" led by an SVG check, at the top-right of the block. It fades up, holds and fades out over 1.9s.

### Start Screen Terminal Boot
A full-screen graphite dialog with a soft radial lift and a first-person Geist title at -0.04em. It offers the acid "Enter with sound" pill beside a ghost "Enter quietly", plus a mono boot log in a 7.5px `#0b0c0f` terminal with a `line-2` ring that ends in a blinking block cursor. It exits by fading and scaling to 1.04 over 0.8–0.9s. With reduced motion it only fades.

### Section Patterns
- **Hero:** two-line name, tagline, pitch, primary and ghost pills, then a mono fact line led by a breathing acid live dot. The greyscale scan-lined portrait card carries a margin note.
- **Domains strip:** mono live domains with 4.5px static acid dots, wrapping between two hairlines.
- **Timeline:** a 1px rail fading from acid at the head to hairline, with 6.75px nodes (white with a soft ring for the current role). Rows split into a 150px mono date column and the role.
- **Works / pair, awards / certs:** media cards with 7.5px images and 13px captions. The pair shows artboard → print around a 30px ringed arrow circle, and certs carry a duration pill tag.

## Do's and Don'ts

### Do:
- **Do** keep every interface color on the greyscale ramp plus the one acid family. Let real screenshots be the only other color.
- **Do** make the acid-gradient pill the single primary action in any cluster, with ghost pills and underline links beneath it, and invert it to a `bg` pill with acid text on an acid surface.
- **Do** spend acid where something acts, works, is live or emits light: pills, cursors, caret, live dots, checks, stack terms and notes.
- **Do** write section headings as one plain first-person statement in a single color.
- **Do** set any machine-voiced string (URL, date, file name, log line or data label) in Geist Mono at 13px.
- **Do** keep Kalam to short lowercase acid margin notes, at most one per section, each with a drawn arrow.
- **Do** put any new card's fill on `::before` (paintable) and give it `data-outline` / `data-paint` / `spot` so the crew can build it and the pointer can light it.
- **Do** frame flagship screenshots in browser chrome showing their real domain, and list smaller projects as index rows with a peek.
- **Do** give every new `data-build` block a finished still state, so reduced motion and Skip show the complete page instantly.
- **Do** design at the 75% scale while holding text at 13px minimum and 14px body.

### Don't:
- **Don't** introduce a second accent hue or per-cursor colors. The crew is told apart by its tags.
- **Don't** drench more than the closing panel in acid, or add acid glows beyond the primary pill, the wide flagship and the hero bleed.
- **Don't** bring back the two-tone heading formula (a second sentence in `dim`), the bento grid or the dot-grid canvas.
- **Don't** use Kalam for headings, labels, data or anything longer than a one-line aside.
- **Don't** track display type tighter than -0.04em.
- **Don't** set text below 13px, even where the 75% scale would produce it.
- **Don't** give resting cards drop shadows or opaque grey borders. Use the hairline outline and the spotlight.
- **Don't** let the crew build a block more than once or take longer than about 2s per section. Idle cursors stay parked off-screen.
- **Don't** bring back the Truck-Art Workshop palette, ornament or lettering.

## Added components (2026-11-30)

### Floating nav pill
- **Placement:** fixed `top:12px` and centred, width `min(1010px, 100% − 24px)`, fully rounded (`999px`; `24px` under 860px).
- **Surface:** graphite glass `rgba(13,15,18,.72)` with a 14px backdrop blur, a hairline `--line-2` ring and a soft drop shadow.
- **Scroll state:** after 40px of scroll it gains `.scrolled`, which deepens the background and gives the ring an acid tint.
- **Active section:** the current section's link gets `.active`: an acid wash plus a 4px acid dot. It is driven by an IntersectionObserver with a centre band of −45% / −50%.
- **Phones (≤860px):** a round menu button opens a solid `#0d0f12` dropdown panel with a 20px radius.

### DitherVeil portrait (`js/dither-veil.js`)
- **Source:** a vanilla port of the React Bits DitherVeil, using WebGL2 via `ogl@1.0.11` from jsDelivr with an esm.sh fallback.
- **Setup:** mounted over `.portrait .pic` with `fit: cover` and Floyd–Steinberg dithering at `pixelSize 2`.
- **Colours:** ink `#07080a`, paper `--acid` `#c6ff3d`, rim `--acid-3` `#2ef0a6` at 0.3.
- **Motion:** `wander` is on, so a reveal drifts on its own (off under reduced motion). Hover develops the full-colour photo, and a click sends a burst.
- **Fallback:** it retries once after 2s. If it still fails, it removes itself and the static greyscale portrait remains. The caption hint is `hover · click`, in acid.

### DriftWall design gallery (`js/drift-wall.js`)
- **Source:** a vanilla port of the React Bits DriftWall, with no dependencies. It shows seven design pieces on a tilted 3D wall (tilt 16°, turn −14°, depth 120).
- **Layout:** 5 columns of 210×150 tiles, or 3 columns of 140×100 under 700px. The wall height is `clamp(380px, 62vh, 580px)`, with an edge-dissolve mask.
- **Resting state:** greyscale tiles at opacity 0.6 under a `#07080a` overlay.
- **Active state (hover or focus):** the tile lifts 64px in full colour, gets a 2px acid ring with an acid glow, and shows a mono caption chip. Its column stops drifting.
- **Behaviour:** tiles link to the full-size image. The wall animates only while visible and stays still under reduced motion.
- **Note:** a handwritten Kalam annotation in acid sits in the corner.
