# HeroSection Specification

## Overview
- **Target file:** `src/components/HeroSection.tsx`
- **Screenshot:** desktop hero view
- **Interaction model:** static + link to /calendar

## DOM Structure
- Full viewport height section with dark background
- Heading "Lando Norris" (large display text)
- Subtitle "2025 McLaren Formula 1 Driver"
- Next Race badge with location "Spielberg gp"
- Bottom marquee line "mclaren f1 since 2019"

## Computed Styles
- Background: var(--color--dark-green)
- Color: var(--color--white)
- Min-height: 100vh
- Heading: large display, heavy weight

## Text Content (verbatim)
- "Lando Norris"
- "2025 McLaren Formula 1 Driver"
- "Next Race"
- "Spielberg  gp" / "mclaren f1 since 2019"

## Responsive
- Mobile: heading smaller, stacked layout
