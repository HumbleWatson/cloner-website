# Behaviors — landonorris.com

## Scroll Behaviors

### Nav Theme Toggle
- **Trigger:** Scroll position (IntersectionObserver or scroll listener)
- **State A (top):** `data-nav-theme="light"` — white text, transparent/green background, specific SVG fill colors
- **State B (scrolled):** `data-nav-theme="dark"` — dark text, background changes
- **Transition:** CSS transition `var(--animation-default)` = 0.75s cubic-bezier(0.65, 0.05, 0, 1)
- **Affected elements:** `.nav-middle` (color), `.nav-ham` (border-color, background), `.nav-brand` paths (fill)

### Lenis Smooth Scroll
- **Library:** Lenis (detected by `html.lenis`)
- **Effect:** Smooth easing on all scroll interactions
- **Implementation:** `html.lenis`, `html.lenis body { height: auto }`, `.lenis.lenis-smooth`

### Horizontal Image Gallery (Scroll-Driven)
- **Section:** ImageGallery
- **Mechanism:** Horizontal scroll track (`.horizontal-track`) pinned within a sticky container (`.horizontal-pin-sticky`)
- **Trigger:** Scroll within the gallery section
- **Effect:** Content scrolls horizontally as user scrolls vertically (horizontal scroll pinned section)

### Split-Text Animation
- **Elements:** `[split-text]` attributes on headings, nav links
- **Mechanism:** Lines/characters animate in via IntersectionObserver
- **Effect:** Each `.line` has `clip-path: polygon(0 -2%, 0 94%, 100% 94%, 100% -2%)` that animates to reveal text
- **Transition:** Likely staggered per line

## Hover Behaviors

### Helmet Cards
- **Effect:** On hover, the `.helmet-grid-item-reveal-img` changes `clip-path` from `ellipse(0% 0% at 50% 0%)` to `ellipse(100% 120% at 50% 0%)` and `transform: scale(1)`. The helmet image scales 1.1x.
- **Overlay elements:** `.helmet-grid-frame.is-overlay` and `.helmet-grid-extender-img.is-overlay` fade to `opacity: 1`
- **Transition:** `var(--animation-default)` = 0.75s cubic-bezier(0.65, 0.05, 0, 1)

### Buttons/Links
- **Store button, nav links:** Color/text-decoration changes on hover with transitions
- **Partnership video:** `clip-path` expands from `ellipse(100% 50% at 50% 50%)` to `ellipse(80% 50% at 50% 50%)` on hover

### F1 Calendar Grid Rows
- **Hover:** Some grid rows change appearance on hover (line display, text colors)

## Click Behaviors

### Hamburger Menu
- **Trigger:** Click on `[data-nav-ham]` button
- **Effect:** Opens/closes full-screen menu overlay (`[data-nav-m=""]`)
- **Animation:** Rive canvas state machine (`data-rive-state-machine="hamburger"`) animates the hamburger icon
- **Menu content:** Navigation links (Home, On Track, Off Track, Partnerships, Calendar) with images

### Next Race Button
- **Trigger:** Click on hero "Next Race" link
- **Effect:** Navigates to /calendar page

## Time-Driven Behaviors

### Marquee (mclaren f1 since 2019)
- **Animation:** CSS `@keyframes translateXLeft` / `translateXRight`
- **Duration:** 30s linear, infinite
- **State:** Starts paused (`animation-play-state: paused`), likely triggered by IntersectionObserver

### Partners Logo Marquee
- **Animation:** CSS keyframe marquee, auto-scrolling partner logos
- **Direction:** Both left and right

## Responsive Breakpoints
- **Desktop:** 1440px+ (design reference: 1728px)
- **Tablet:** ≤991px
- **Mobile Landscape:** ≤767px
- **Mobile:** ≤479px (design unit changes to 48)
