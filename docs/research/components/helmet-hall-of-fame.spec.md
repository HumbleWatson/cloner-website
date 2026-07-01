# HelmetHallOfFame Specification

## Overview
- **Target file:** `src/components/HelmetHallOfFame.tsx`
- **Interaction model:** hover-driven grid

## DOM Structure
- Section title "Helmets Hall of Fame"
- Subtitle description text
- Grid of helmet cards (13 helmets)

## Helmet Card Data (from HTML)
1. Season 2025 - base/hover images
2. Discoball 2025
3. Dark Glitter 2025
4. Season 2024
5. Porcelain 2024
6. Japan 2024
7. GIF 2024
8. Dark Mode 2024
9. Race 2023
10. Las Vegas 2023
11. Chrome 2023
12. Beachball 2023
13. Basketball 2022
14. Season 2021
15. Silverstone 2020
16. Season 2019

## Hover States
- Helmet image scales 1.1x on hover
- Reveal image clip-path changes from ellipse(0% 0%) to ellipse(100% 120%)
- Overlay elements fade to opacity 1
- Transition: var(--animation-default) = 0.75s cubic-bezier(0.65, 0.05, 0, 1)

## Assets
- Helmet images are SVG-masked with mask-image CSS
- Each card has base + hover image pair
- Extender images (grey fade + lime fade) per card
