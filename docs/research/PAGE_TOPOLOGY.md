# Page Topology — landonorris.com

## Overview
- **URL:** https://landonorris.com/
- **Platform:** Webflow
- **Smooth scroll:** Lenis (`html.lenis`)
- **Animations:** Rive canvas (nav hamburger, LN4 logo, helmets), CSS keyframes (marquees), IntersectionObserver (split-text)
- **Fluid typography:** Viewport-based scaling via CSS custom properties

## Sections (top to bottom)

| # | Section | Working Name | Interaction Model | Notes |
|---|---------|-------------|-------------------|-------|
| 0 | Navigation | `Nav` | scroll-driven (theme changes) | Fixed top, Rive hamburger, data-nav-theme="light"/"dark" toggle |
| 1 | Hero | `HeroSection` | scroll-driven, click (next race) | Full viewport, heading + subtitle + next race CTA |
| 2 | Marquee text | `MarqueeSection` | time-driven (auto-scroll) | "mclaren f1 since 2019" scrolling text |
| 3 | Message from Lando | `MessageSection` | static | Quote, signature, image |
| 4 | Horizontal image gallery | `ImageGallery` | scroll-driven (horizontal track) | Images with captions, horizontal scroll |
| 5 | ON TRACK / OFF TRACK | `TrackSection` | static (links) | Two-column layout linking to /on-track, /off-track |
| 6 | Helmet Hall of Fame | `HelmetHallOfFame` | hover-driven (grid) | Grid of helmet cards with hover reveal images |
| 7 | World Drivers' Champion Store | `StoreSection` | static (link to store) | Product showcase with images |
| 8 | Partners & Campaigns | `PartnersSection` | time-driven (marquee) | Logo marquee, partner grid |
| 9 | Social Section | `SocialSection` | static (links) | Image grid + social links |
| 10 | Footer | `FooterSection` | static | Links, logos, copyright |

## Layout Structure
- **Scroll container:** `html.lenis` — smooth scroll wrapper
- **Navigation:** Fixed top (`position: fixed`), overlay above content
- **Main content:** Full-width sections stacked vertically
- **Theme:** Alternates between `data-theme="dark"` and `data-theme="light"` per section
- **Z-index layers:**
  - Nav: highest (z-index overlays content)
  - Content sections: normal flow
  - Footer: bottom

## Dependencies
- Nav: depends on theme system (light/dark), Rive runtime for hamburger
- Helmet section: depends on helmet image mask SVGs
- All sections: depend on font loading (Mona Sans, Brier)
