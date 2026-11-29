---
name: Farhan Ahmed · OpenToWork
description: A Pakistani truck painted panel by panel by a workshop crew; one person as designer and engineer.
colors:
  gold: "#ffc72c"
  gold-hi: "#fff1bf"
  red: "#c8102e"
  green: "#0b7a5c"
  green-deep: "#075340"
  saffron: "#f07c12"
  pink: "#e8649a"
  sky: "#3fb6e8"
  lacquer: "#0a1a3f"
  lacquer-2: "#12295e"
  lacquer-3: "#1b3878"
  cream: "#f6eedc"
  cream-2: "#e9dcc0"
  ink: "#1a1210"
  plate-white: "#fbfaf6"
  road: "#23262d"
typography:
  display:
    fontFamily: "'Big Shoulders Display', system-ui, sans-serif"
    fontSize: "clamp(78px, 11vw, 172px)"
    fontWeight: 900
    lineHeight: 0.96
    letterSpacing: "0.005em"
  headline:
    fontFamily: "'Big Shoulders Display', system-ui, sans-serif"
    fontSize: "clamp(46px, 7vw, 100px)"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.005em"
  title:
    fontFamily: "'Big Shoulders Display', system-ui, sans-serif"
    fontSize: "clamp(36px, 4.4vw, 60px)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "0.02em"
  title-sm:
    fontFamily: "'Big Shoulders Display', system-ui, sans-serif"
    fontSize: "clamp(26px, 2.6vw, 34px)"
    fontWeight: 900
    lineHeight: 1.1
    letterSpacing: "0.02em"
  body:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "15.5px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Hanken Grotesk', system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 800
    lineHeight: 1.4
    letterSpacing: "0.08em"
  plaque:
    fontFamily: "'Big Shoulders Display', system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 900
    lineHeight: 1
    letterSpacing: "0.04em"
  calligraphy:
    fontFamily: "'Noto Nastaliq Urdu', serif"
    fontSize: "clamp(22px, 2.2vw, 28px)"
    fontWeight: 600
    lineHeight: 2.1
rounded:
  image: "5px"
  frame: "6px"
  plaque: "7px"
  role-strip: "8px"
  panel: "10px"
  pill: "999px"
spacing:
  gutter: "clamp(16px, 4vw, 56px)"
  panel-pad: "clamp(20px, 3vw, 40px)"
  grid-gap: "clamp(16px, 2vw, 28px)"
  section-top: "clamp(56px, 7vw, 96px)"
  head-gap: "clamp(28px, 4vw, 52px)"
  container: "1240px"
components:
  plaque:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.plaque}"
    rounded: "{rounded.plaque}"
    padding: ".85em 1.25em .8em"
  plaque-sm:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plaque}"
    padding: ".75em 1em .7em"
  panel-dark:
    backgroundColor: "{colors.red}"
    textColor: "{colors.cream}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  panel-light:
    backgroundColor: "{colors.saffron}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  panel-cream:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
    padding: "{spacing.panel-pad}"
  role-strip:
    backgroundColor: "{colors.green-deep}"
    textColor: "{colors.cream}"
    rounded: "{rounded.role-strip}"
    padding: "11px 16px"
  plate:
    backgroundColor: "{colors.plate-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plaque}"
    padding: "9px 16px 8px"
  tag:
    textColor: "{colors.cream}"
    rounded: "{rounded.pill}"
    padding: "6px 12px 5px"
  nav-link:
    textColor: "{colors.cream-2}"
    rounded: "6px"
    padding: "8px 12px"
  nav-link-hover:
    backgroundColor: "{colors.lacquer-3}"
    textColor: "{colors.cream}"
  job:
    backgroundColor: "{colors.lacquer-3}"
    textColor: "{colors.cream}"
    rounded: "{rounded.panel}"
  job-now:
    backgroundColor: "{colors.cream}"
    textColor: "{colors.ink}"
    rounded: "{rounded.panel}"
  hud:
    backgroundColor: "{colors.lacquer}"
    textColor: "{colors.cream}"
    rounded: "10px"
    padding: "10px 12px 10px 14px"
  hud-button:
    textColor: "{colors.gold}"
    rounded: "6px"
    padding: "7px 10px"
---

# Design System: Farhan Ahmed · OpenToWork

## Overview

**Creative North Star: "The Truck-Art Workshop"**

The page is the back of a Pakistani truck being painted in a workshop. A deep lacquer-navy body carries a run of hand-painted enamel panels in signal red, peacock green, saffron, pink, sky and cream. Each panel is framed the way truck painters frame theirs: a cream pinstripe inset from the edge, scalloped trim along the top and bottom, and, on the biggest panels, a second thick inner band, four corner flowers (phool) and a jhalar fringe hanging below. The name is set in condensed sign-painter capitals with stepped colour shadows, and short painted truck phrases appear in Nastaliq calligraphy, always with an English gloss beside them.

Panel size sets the reading order. The tailboard (hero) and the two headline projects are the biggest, most ornamented panels. Mid-tier projects are plain trimmed panels in a three-up grid, and the smallest sit on cream as thumbnail rows. Each panel holds one subject. The only gold anywhere is mirror gold, and it marks things you can press: plaques, the HUD buttons, contact links and the focus ring.

The world is built in front of the visitor. Three named crew cursors (Outline, Letterer, Rang) draw each panel's pinstripe, type its words and spread its paint from a brush point, then a varnish flash finishes it. The finished state is complete and still. Reduced-motion visitors, visitors who skip, and browsers without IntersectionObserver get that still state immediately. Behind everything, a faint three.js layer (canvas at 0.42 opacity) turns slow torus-knot linework in saffron, pink and sky with cream dust, like the workshop air.

**Key Characteristics:**
- Lacquer-navy ground; saturated enamel panels; cream pinstripes; ink outlines.
- Mirror gold appears only on interactive elements, and its full form is the gold plaque.
- Condensed 900-weight sign capitals with stepped hard colour shadows; Hanken Grotesk for reading; Nastaliq as a glossed accent.
- Ornament (tape, scallops, bands, phool, jhalar, medallion) belongs to panels and ranks them by importance.
- Paint lives on a `::before` layer so it can spread from a brush point; the finished state is still.

## Colors

The palette is high-chroma enamel on deep navy lacquer, with cream and ink as the painter's line colours and gold held back for action.

### Primary
- **Mirror Gold** (gold): the action colour. Fills every plaque (in a 115deg sheen gradient with Gold Highlight and two unnamed stops, `#ffd75e` and `#e8ad0c`). Also used as the HUD button outline and text, the underline colour of quiet and contact links, and the dashed focus ring. It never appears on trim, borders, ornament or text that cannot be pressed.
- **Gold Highlight** (gold-hi): the bright streak in the plaque sheen and the plaque's inner 2px keyline.

### Secondary
- **Signal Red** (red): the colour of the tailboard, the closing "Horn OK Please" panel and the start-screen gate. It is also the first step of the stepped shadow on section headings and the permit stamp ink.
- **Peacock Green** (green): engineer panel, headline project fill, graduation milestone; the trim colour on red panels; the province band on the number plate.
- **Deep Peacock** (green-deep): the role strip under the name.

### Tertiary
- **Saffron** (saffron): systems strip and mid-tier panel fill; the default scallop trim; the second step of the hero/closing name shadow; milestone cap; scrollbar thumb and selection.
- **Truck Pink** (pink): designer panel and mid-tier fill; the trim and jhalar bead colour; Rang's cursor.
- **Sky** (sky): mid-tier panel fill; trim on red panels; Outline's cursor.

### Neutral
- **Lacquer** (lacquer): page ground, nav and HUD (at 95% opacity), theme colour.
- **Lacquer 2** (lacquer-2): default paint fill and design-work panels; inactive HUD stage pills.
- **Lacquer 3** (lacquer-3): job panels on the route; nav-link hover.
- **Cream** (cream): primary text on dark fills, pinstripes (at 45–60% opacity), light panel fill, tape spacers, Letterer's cursor.
- **Cream 2** (cream-2): secondary text (ledes, captions, footer), road edge lines, odometer bezel.
- **Ink** (ink): text on light fills, plaque text, outline strokes on every ornament and the phool, the deepest letter-shadow step.
- **Plate White** (plate-white): number plate, certificate (permit) panels, milestone face, odometer's last wheel. Hard-coded in the build, not a custom property.
- **Road** (road): the asphalt of the experience route and the shutter's darkest slat.

### Named Rules
**The Mirror Gold Rule.** Gold means "press here". The filled plaque is its full form. Outline, underline and focus-ring gold are allowed only on other interactive controls. Ornament, trim and static text never use gold.

**The Enamel Pairing Rule.** Each panel takes one enamel fill and trims it in a different hue (red with green or sky trim, green with saffron or pink, pink with sky, saffron with green). Dark fills (red, green, lacquer) carry cream text and a cream pinstripe. Light fills (cream, saffron, pink, sky, plate white) switch to ink text and an ink pinstripe at 35–45% opacity.

**The Lacquer Ground Rule.** The page ground is always lacquer navy. Enamel colours exist only inside panels, tape and ornament, never as full-bleed section backgrounds.

## Typography

**Display Font:** Big Shoulders Display 800/900 (with system-ui, sans-serif)
**Body Font:** Hanken Grotesk 400–800 (with system-ui, sans-serif)
**Accent Font:** Noto Nastaliq Urdu 600 (with serif), loaded as a `text=` subset of only the glyphs used

**Character:** Big Shoulders is the sign painter: condensed, 900 weight, always uppercase, stacked tight. Hanken Grotesk is the plain workshop voice that does all the reading. Nastaliq is the line painted on the bumper.

### Hierarchy
- **Display** (900, clamp(78px, 11vw, 172px), 0.96): the hero name only, one word per line. Shadow steps are ink then saffron (.035em, .065em). The closing "Horn OK Please" uses the same treatment at clamp(64px, 12vw, 176px).
- **Headline** (900, clamp(46px, 7vw, 100px), 1): section signs, balanced, max 16ch. Shadow steps are red then ink (.045em, .09em).
- **Title** (900, clamp(36px, 4.4vw, 60px), 1.02): headline project names. Trade panels use clamp(30px, 3vw, 40px), mid projects clamp(28px, 2.7vw, 36px), jobs clamp(26px, 2.6vw, 34px), and small rows, permits and works use 21–22px. Titles have no letter shadow.
- **Plaque** (900, 19px / 16px small, 1, 0.04em): every gold plaque, plus the number plate (clamp(17px, 1.8vw, 22px), tabular numerals), milestone stones, odometer wheels and the HUD status.
- **Body** (400, 17px, 1.6): running text. Intro and ledes run 18–20px at 46–52ch. Panel copy runs 15.5px, small-row copy 14px at 1.45.
- **Label** (800, 12px, 0.08em, uppercase): "truth" definition terms in headline projects. Nav links (700, 14px, 0.04em, uppercase), case-note summaries (800, 13px) and HUD stage pills (800, 11px, 0.05em) are the same family of uppercase Hanken labels.
- **Calligraphy** (600, clamp(22px, 2.2vw, 28px), line-height 2.1, RTL): Hero sign-off and closing farewell. At 11px it appears only as the crew cursor tags' Urdu names.

### Named Rules
**The Sign Face Rule.** Big Shoulders is always 900 and uppercase, and it is used only for names, headings, plaques, plates and numerals. Body copy, ledes and captions are never set in it.

**The Glossed Calligraphy Rule.** Nastaliq carries short truck phrases and crew names only. Wherever it says something the visitor needs, an English gloss sits beside it in italic Hanken (14px, cream-2).

## Layout

There is one centred container (max 1240px, gutter clamp(16px, 4vw, 56px)) over a fixed 62px nav, followed by a 10px chamak-patti tape strip. Sections stack with clamp(56px, 7vw, 96px) above. A section head places the sign and a lede (max 46ch) on one flex row that wraps, aligned to the bottom.

- **Hero tailboard:** occupies 100svh. It is a two-column grid (1.45fr / 0.8fr), with the name, role strip, intro, plaques, plate and sign-off on the left and the medallion on the right.
- **Projects ranked by size:** two full-width headline panels, alternating the image side (1.15fr / 1fr, then flipped); then a three-up mid tier with plaques pinned to the bottom; then a three-up row of cream thumbnail cards (96px image plus text).
- **Route:** a 56px asphalt road down the centre with dashed cream lane marks and edge lines. Each stop is a 1fr / 92px / 1fr grid, with jobs alternating left and right of a milestone stone.
- **Design work:** a 12-column grid with spans of 12 (artboard-to-wall pair), 8, 4 and 6.
- **Awards:** a five-up shield grid over a four-up certificate grid.
- Grid gaps are clamp(16px, 2vw, 28px) throughout, with 12–24px in the gallery grids.

**Responsive rules.**
- At 1000px, awards drop to 3 columns and permits to 2.
- At 980px, headline projects stack (image first) and the mid tier goes to 2 columns with the last card spanning both. The trades grid goes to 2 columns with the portrait spanning the top as a row, and the ops strip stacks.
- At 900px, the tailboard stacks with the medallion first at min(56%, 230px), and gallery items span 6 columns. The pair stacks and its arrow rotates 90deg.
- At 860px, the nav links hide and the CV plaque stays in the nav.
- At 760px, the road moves to the left edge (28px), every stop becomes 56px / 1fr, and stones shrink to 52px.
- At 640px, trades and the mid tier go to one column.
- At 600px, the tailboard padding becomes 46px 36px 72px (room for the corners and fringe), gallery items go full width, the HUD hides its stage pills and stretches across the bottom.
- At 560px, awards go to 2 columns and permits to 1.
- At 480px, number-plate text shrinks to 14.5px.

## Elevation & Depth

Depth comes from paint, not from floating cards. Panels are flat at rest and get their depth from layered painted borders: the scallop trim sits behind the panel, the pinstripe and inner band sit on it, and the jhalar hangs below. Lettering gets depth from stepped hard colour offsets, a native sign-painting device. Soft drop shadows appear only under objects that are physically placed on a panel or the page. The three.js layer is atmosphere only, at 0.42 opacity behind everything.

### Shadow Vocabulary
- **Plaque** (`box-shadow: 0 10px 22px -8px rgba(0,0,0,.55), inset 0 0 0 2px rgba(26,18,16,.9), inset 0 0 0 4px #fff1bf`): a gold plaque with an ink and gold keyline. On hover it lifts 2px to `0 16px 28px -10px rgba(0,0,0,.6)`, and it presses down 1px when active.
- **Placed object** (`0 8px 18px -8px rgba(0,0,0,.6)` plate; `0 10px 18px -8px rgba(0,0,0,.7)` stone; `0 14px 30px -14px rgba(0,0,0,.75)` screenshot frame): things sitting on a panel.
- **Medallion** (`filter: drop-shadow(0 18px 24px rgba(0,0,0,.55))`): the mirror ring.
- **HUD** (`0 12px 30px -10px rgba(0,0,0,.7), inset 0 0 0 1.5px rgba(246,238,220,.25)`): floating workshop controls.
- **Sign shadow** (`text-shadow: .045em .045em 0 #c8102e, .09em .09em 0 #1a1210` for section signs; `.035em .035em 0 ink, .065em .065em 0 saffron` for the name): stepped hard offsets on display lettering only.

### Named Rules
**The Paint-Not-Float Rule.** Panels never take drop shadows. Their depth is trim, pinstripe and band. Shadows belong only to objects set onto a panel (plaques, plates, frames, stones, the medallion) and to the HUD.

## Shapes

- **Corners:** panels have gently rounded corners (10px), and plaques and the plate 7px. Screenshot frames are 6px with 3px inner images, and gallery and award images 5px. Tags are full pills, and the medallion face is a circle. Milestone stones are tombstone-shaped (30px 30px 6px 6px). Crew tags are speech-bubble-cut (5px 12px 12px 12px).
- **Chamak-patti tape:** a -45deg repeating stripe of 9px bands (red, green, sky, pink, saffron) separated by 3px cream gaps. It runs as a 10px strip under the nav, where a single mirror glint passes once, and as a 6px frame around headline-project screenshots.
- **Scalloped trim:** rows of 18px × 9px half-circles in the panel's `--trim` colour along the top and bottom edges, inset 14px from the sides. Scallops sit behind the panel and stick out 8px.
- **Pinstripe:** an SVG rect inset 6px with rx 7, stroked 1.5px in `--pin` (cream at 45–60% or ink at 35–45%). It stays as the finished pinstripe after the Outline cursor draws it.
- **Nested band:** on `band` panels, a second rect inset 22px, stroked 7px in the trim colour, inside the pinstripe.
- **Corner phool:** an eight-petal inline-SVG flower (outer petals, four inner petals, core and cream eye, all ink-stroked), clamp(30px, 3vw, 42px), placed 14px into each corner of band panels. Each placement recolours it with `--petal`, `--petal2` and `--core`. Smaller versions sit on the brand and at the medallion's four compass points.
- **Jhalar fringe:** a cream rail with alternating saffron and pink beads, outlined in ink, on 24px centres, hanging 30px below band panels that close a sequence (the tailboard and the horn panel).
- **Mirror-inlay medallion:** a procedurally drawn PNG ring (images/w/medallion-ring.png) of enamel segments set with mirror chips. It frames a circular portrait face inset 9.5%, with a navy radial ground and a 3px cream keyline.
- **Diamond bullets:** feature-list markers are 10px squares rotated 45deg in the trim colour with a 2px cream ring.

## Components

### Gold Plaque (button / primary link)
Tactile mirror-gold signboards and the only filled gold on the page.
- **Shape:** 7px corners, inline-flex, 0.6em icon gap, sign face 900 uppercase at 19px (16px for the small size).
- **Fill:** a 115deg gold sheen gradient (`#ffd75e`, gold, gold-hi, `#e8ad0c`, gold) sized at 260%. On hover the sheen slides across (background-position 0 to 100%, 0.6s).
- **Keyline:** an inset 2px ink line and an inset 4px gold-hi line, with an ink pinstripe at 55%.
- **States:** hover lifts 2px with a deeper shadow and active presses down 1px. Focus shows the global 3px dashed gold outline at 4px offset.
- **Icons:** inline SVG strokes at 1.05em, 2.2 stroke width, round caps (download, external arrow, mail, arrow, music, skip).
- **Placement:** used for Download CV, See the projects, Visit-site links, Email, and Enter with music.

### Enamel Panel (card / container)
The basic unit of the world: one panel per subject.
- **Fill:** `--fill` painted on a `::before` layer, with text in `--on` (cream by default, ink on light fills).
- **Shape:** 10px corners and clamp(20px, 3vw, 40px) padding.
- **Frame:** scalloped trim in `--trim` and the pinstripe in `--pin`. Band panels (the tailboard, headline projects and the horn) add the nested band, corner phool and, where they close a sequence, a jhalar.
- **Ranking:** size and ornament grow with the importance of the subject.

### Paintable Surface Model
Every painted surface is `.paintable`. The element itself has no background. Its fill lives in a `::before` layer (`background: var(--fill)`, `border-radius: inherit`, z-index -1, `isolation: isolate` on the host). That layer is clipped by `circle(R at var(--px) var(--py))`. Unbuilt, R is 0. Painted, R is 160%, transitioning over 0.85s on `--ease`. Rang sets `--px` / `--py` to the brush point when he clicks: 22% × 18% on large panels, or the centre on small ones. The trim fades in and grows from scaleX(.2) at the same time, delayed 0.25s.

### Build Engine State Vocabulary
- `data-build` marks a block that is built once, with `data-name` giving the HUD label ("Painting the tailboard").
- `data-outline` marks an element that gets an SVG pinstripe (pathLength 1, dash offset 1 to 0) drawn by Outline.
- `data-type` marks text that is hidden until the Letterer types it, with a blinking caret (`.typing`).
- `data-paint` marks a fill that Rang spreads (`.painted`).
- `data-develop` marks an image that develops like a photo, from grayscale, half contrast, brightness 1.7, an 8px blur and scale 1.03 to clear over 1.1s (`.developed`).
- `data-show` marks an ornament or meta element that fades up 8px, staggered by `--i` × 45ms (`.showing`).
- **Stages** (named in the HUD): **Outline**, then **Letter** (+280ms), then **Paint** (+520ms after Letter starts), then **Varnish**, a one-time 0.9s brightness 1.16 / saturate 1.1 flash. The base budgets are 1050 / 1500 / 1050ms. When blocks are queued or a batch is larger than 3, speed runs at ×1.7. A batch holds at most 6 blocks. Blocks the visitor has scrolled past finish instantly. Each block ends `.built`.
- **Still state:** unbuilt styles apply only under `html.will-build`. That class is set before first paint only when motion is allowed, the visitor has not skipped this session (sessionStorage), and IntersectionObserver exists. Otherwise every block is finished on load. Skip finishes everything at once, and Repaint clears the skip and reloads.

### Number Plate
A plate-white plate with a 7px radius and a placed-object shadow. A vertical green province band reading PAK (sign face, 11px, rotated) sits beside sign-face stats with tabular numerals.

### Skill Tags (chips)
Full pills with a 1.5px currentColor border and no fill. Text is 700 weight, 13.5px, 0.02em, and inherits the panel's ink or cream.

### Navigation
A fixed 62px bar in lacquer at 95%, with the brand (a phool and the name in sign face, 20px) on the left and uppercase Hanken links (700, 14px, cream-2) on the right. Links hover to cream on lacquer-3 with 6px corners. A small CV plaque closes the bar. The tape strip runs beneath it, with one glint on load. Below 860px only the brand and the CV plaque remain.

### Route Milestones
The 56px asphalt road has cream edge lines and 26px-on / 26px-off lane dashes. Each stop has a 64px tombstone milestone (52px on mobile): a saffron cap over a plate-white face with an inset 2px ink outline, a city code in sign face 17px and a year in tabular numerals. Job panels are lacquer-3 with saffron trim. The current job is cream with red trim and the degree is green with pink trim.

### Odometer
The visitor counter in the footer. It shows six 22 × 30px wheels with a dark gradient and cream sign-face numerals. The last wheel is plate-white with ink numerals. All wheels sit in an ink housing with an inset cream-2 bezel.

### Crew Cursors
Three fixed 22px arrow cursors filled in their colour and stroked in ink: Outline (sky), Letterer (cream) and Rang (pink). Each carries a speech-bubble tag with its English name (800, 12px) and Urdu name. A click shrinks the arrow to 0.78 and throws an 8px colour splat that scales up 5× and fades. Cursors ease toward their target (0.28 per frame), fade out when idle and park bottom-right.

### HUD
The fixed bottom-right workshop panel. It shows the current job in sign face (15px, ellipsised), four stage pills (lacquer-2, with the active pill in cream and ink), and gold-outlined buttons for Skip painting / Repaint and Music. When idle it collapses to just the buttons. On mobile the pills hide and the bar stretches edge to edge.

### Workshop Shutter (start screen)
A full-screen rolling shutter of grey slats (`#3a3f4a`, `#2c3038`, `#454b57`, road) around a red gate panel with green trim. The gate holds the gold "Enter with music" plaque and a quiet text button with a gold underline. The shutter rolls up over 1s on `cubic-bezier(.7,0,.2,1)`. With reduced motion it fades instead.

## Do's and Don'ts

### Do:
- **Do** keep every fill on the `::before` layer via `--fill` so it can be painted from a brush point, and set `--on`, `--trim` and `--pin` with it.
- **Do** pair each enamel fill with a trim in a different hue and switch text and pinstripe to ink on light fills (cream, saffron, pink, sky, plate white).
- **Do** rank by panel size and ornament: bands, phool and jhalar go only on the panels that matter most.
- **Do** set names, headings, plaques, plates and numerals in Big Shoulders Display 900 uppercase, and everything read at length in Hanken Grotesk.
- **Do** give every Nastaliq phrase that the visitor needs an English gloss beside it.
- **Do** make the finished, still state the default whenever motion is reduced, skipped or unsupported. The build is a one-time performance, never a gate on content.
- **Do** draw icons as inline SVG strokes (1.05em, 2.2 stroke, round caps) in currentColor.

### Don't:
- **Don't** use gold on anything that cannot be pressed: no gold trim, gold ornament, gold headings or gold borders on static panels.
- **Don't** give panels drop shadows. Their depth is trim, pinstripe and band.
- **Don't** set body copy, ledes or captions in the sign face, or set the sign face in lowercase or below 800 weight.
- **Don't** paint enamel colours as full-bleed section grounds. The ground stays lacquer navy.
- **Don't** replay a block's build, or hide content behind the build when `html.will-build` is absent.
- **Don't** put fills on the element's own background on a paintable surface. That breaks the brush spread.
