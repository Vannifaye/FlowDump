# FlowDump - Tech Spec

## Dependencies

- `react` + `react-dom` + `vite` + `@vitejs/plugin-react` + `typescript` + `tailwindcss` + `postcss` + `autoprefixer` (from webapp-building init)
- `three` - 3D rendering for spacetime-topology-trail
- `gsap` - animation engine + ScrollTrigger
- `@studio-freight/lenis` - smooth scroll
- `imagesloaded` - preload gallery images before ScrollTrigger init

## Components

### Global

- `LiquidGlassNav` - sticky header, backdrop-blur-md, translucent black bg, capsule nav buttons with hover glow transition
- `Footer` - light gray bg, massive black "FlowDump" text, legal links

### Sections

- `HeroSection` - full-screen video bg, centered liquid-glass capsule container with title/subtitle/CTA
- `ManifestoSection` - black bg, left-aligned text block, asymmetric layout
- `TopologyCanvas` - full-screen Three.js canvas with spacetime-topology-trail shader, overlay text labels
- `MemoryGallery` - light gray bg, sticky left title + tumbling 3D tilted scroll gallery
- `HardwareTeaser` - black bg, two-column: product render left, copy + CTA right

### Hooks

- `useLenis` - initialize Lenis, provide scroll instance
- `useTopologyTrail` - Three.js scene setup, shader uniforms, mouse/touch tracking, rAF loop
- `useTumblingGallery` - imagesloaded + GSAP ScrollTrigger per-column tumbling animation

## Animation Table

| Animation | Library | Implementation Approach | Complexity |
|-----------|---------|------------------------|------------|
| Liquid glass nav hover | CSS/Tailwind | `transition-colors duration-500`, bg→#ffb84d on hover | Low |
| Hero video fade-in | CSS | opacity 0→1 transition on video load event | Low |
| Smooth scrolling (global) | Lenis | Single instance, lerp: 0.1, integrate with GSAP ticker | Medium |
| Spacetime topology trail (3D shader) | Three.js + custom GLSL | BufferGeometry with custom attributes (lineIndex, vertexIndex, trailLength), mod289 spatial folding, AdditiveBlending, mouse/touch→uniforms, rAF with performance.now() | **🔒 High** |
| Gallery 3D tumbling | GSAP ScrollTrigger | Per-column timeline with scrub, rotationX/Z + yPercent from→to, odd/even direction flip | **🔒 High** |
| Gallery image hover focus | GSAP | scale:1.05 on hover, dim siblings contrast | Low |
| CTA button glow | CSS | box-shadow transition, subtle amber glow on hover | Low |
| Scroll-triggered text reveals | GSAP ScrollTrigger | Intersection-based opacity + translateY fade-in | Low |

## State & Logic

- Lenis instance stored in ref, passed to GSAP ticker for sync
- Topology trail: mouse/touch position normalized to [-1,1] and fed to shader via uniform each frame
- Gallery: imagesloaded callback triggers ScrollTrigger.refresh() after all images loaded
- Video hero: listen for `canplaythrough` event before fading in

## Other Key Decisions

- Raw Three.js (not React Three Fiber) for topology trail - design.md specifies exact shader attributes and buffer manipulation that map more naturally to imperative Three.js
- Topology trail on mobile: map touchmove clientX/Y to same uniform as mousemove
- Gallery grid: 3 cols mobile, 4 cols desktop (1024px+), gap 2rem
- `will-change: transform` set on gallery columns before animation starts
