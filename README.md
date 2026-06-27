# Neo-Brutalist Portfolio - Ahamed Nuaim

A highly interactive, single-page personal portfolio website for a Creative Technologist / Frontend Developer, built with strict **Neo-Brutalism** design principles.

## Live Demo

[https://am55qekrcl6w6.kimi.page](https://am55qekrcl6w6.kimi.page)

## Design Language

- **High-contrast clashing colors**: Neon yellow `#ffec46`, stark cyan `#00f0ff`, pure black `#000000`
- **Brutalist borders**: `border: 4px solid #000000`
- **Hard shadows**: `box-shadow: 8px 8px 0px #000000`
- **Absolute zero border-radius** everywhere
- **Asymmetric layouts** with oversized, bold typography

## Tech Stack

- React 19 + TypeScript + Vite
- Tailwind CSS 3.4
- shadcn/ui components
- IntersectionObserver scroll reveals

## Interactive Components

### 1. Hero - Interactive SVG Sticker Pack
- 12 procedurally generated SVG geometric shapes (stars, circles, rects, triangles, crosses)
- Mouse parallax effect - stickers shift position based on cursor movement
- Floating animation with staggered delays
- Colors: neon yellow, black, cyan, green, red

### 2. Project Showcase with Filtering
- [All] [Code] [Design] [3D] filter chips with brutalist styling
- Cards depress on hover (shadow collapses, element shifts)
- Grayscale/contrast hover effect on images
- Glitch shake animation on titles

### 3. Draggable About Me Window
- Retro OS-style window with title bar, minimize/maximize/close buttons
- Full drag-and-drop via mouse and touch
- Profile info, bio, skills grid
- Reset button to return window to origin

## Project Structure

```
src/
  sections/
    Navigation.tsx      - Fixed pixel-style nav with live clock
    Hero.tsx            - Interactive SVG sticker pack + hero image
    FeaturedProjects.tsx - 2-column featured project grid
    Marquee.tsx         - "THE VIBES" infinite scroll divider
    ProjectShowcase.tsx - 6-project grid with filter chips
    AboutMe.tsx         - Draggable OS window component
    Footer.tsx          - Inverted black footer with CTA
  hooks/
    useScrollReveal.ts  - IntersectionObserver for scroll animations
  index.css             - Neo-Brutalist CSS variables & utilities
  App.tsx               - Root component
```

## Getting Started

```bash
npm install
npm run dev
```

Build for production:
```bash
npm run build
```

## Accessibility

- WCAG 2.1 AA compliant contrast ratios (21:1 black on white)
- Semantic HTML structure with proper heading hierarchy
- ARIA labels on all interactive elements
- Keyboard-navigable filter chips and draggable window
- Visible focus indicators
- Reduced-motion friendly (0.1s instant transitions)
- All images have descriptive alt text

---

Built with brutalism by Ahamed Nuaim.
