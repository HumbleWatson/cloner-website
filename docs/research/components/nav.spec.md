# Nav Specification

## Overview
- **Target file:** `src/components/Nav.tsx`
- **Interaction model:** scroll-driven (theme changes)

## DOM Structure
- Fixed nav container wrapping: brand logo (left), store button + hamburger (right), LN4 logo (center)
- Full-screen hamburger menu overlay

## Computed Styles
### Container (.nav)
- position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
- display: flex; justify-content: space-between; align-items: center;
- padding: var(--container-padding);

### Theme States
- `[data-nav-theme="light"]`: nav-brand paths fill var(--color--grey-2) and var(--color--grey-1); nav-middle color var(--color--white); nav-ham border-color var(--color--white)
- `[data-nav-theme="dark"]`: nav-brand paths fill var(--color--dark-green); nav-middle color var(--color--dark-green); nav-ham border-color var(--color--dark-green)
- Transition: all var(--animation-default) = 0.75s cubic-bezier(0.65, 0.05, 0, 1)

## Assets
- Logo SVG inline (use LogoIcon from icons.tsx)
- Store icon SVG inline (use StoreIcon from icons.tsx)
- Nav menu images from public/images/

## Responsive
- Desktop: horizontal layout, brand left, buttons right
- Mobile: hamburger visible, full-screen overlay on click
