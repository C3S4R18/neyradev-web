# Design Map

Analizado: https://neyradev-web.vercel.app (portada, 1440×900 y 390×844, modo claro), 26-11-2026. Estado **antes** del rediseño.

## Spacing Scale
4 · 8 · 12 · 16 · 24 · 32 · 64 · 96 px (base 4). Secciones con 96 px arriba y abajo; hero 80 px arriba.

## Font Hierarchy
- Hero h1: 96px / 900 / -2.4px, ui-sans-serif
- Título de sección: 48px / 700 / tracking normal
- Título de tarjeta: 24px / 700
- Entradilla: 20px / 400 / 28px
- Texto: 14px / 400 (67 nodos)
- Micro-etiqueta: 10px / 700 (50 nodos), ui-monospace en etiquetas de stack

## Color Palette
- Fondo claro #F9F9FD · fondo oscuro #030014
- Texto #110F20 · secundario #4A4763 · tenue #716E8A
- Acento #9333EA (relleno) · #7E22CE (texto en claro)
- Acentos decorativos: cyan #22D3EE, fuchsia #E879F9, pink #EC4899, indigo #6366F1, blue, violet

## Image Ratios
- Tarjeta de proyecto: ~1.8:1 (405×224), captura al 40 % de opacidad sobre degradado
- Avatar: 1:1

## Component Tokens
- Radios: 9999px (86 usos), 4px (54), 24px (16), 16px (4)
- Sombras: brillo 0 0 10px rgba(168,85,247,.5) (20 usos), 0 0 20px rgba(147,51,234,.5), 0 25px 50px -12px rgba(0,0,0,.25)
- Rejilla: 3 columnas, 32px de separación, contenedor 1280px
- Transiciones: `all` 150ms cubic-bezier(.4,0,.2,1) (valor por defecto de Tailwind)
- `:focus-visible` presente · `prefers-reduced-motion` presente

---

# Taste DNA

### Glow as the main depth signal
- **Trigger**: When separating primary actions and featured cards from the page
- **Decision**: Chose purple outer glows (0 0 10-35px rgba(168,85,247,.5-.8)) over neutral elevation shadows
- **Reason**: A violet halo reads as "tech" at a glance, but every glow competes with every other one, so nothing ends up looking primary
- **Evidence**: 20 elements carry `0 0 10px rgba(168,85,247,.5)`; CTA hover glow `0 0 35px .8`; the popular plan uses glow plus `animate-pulse`

### Many accents per screen
- **Trigger**: When giving each service, plan and project its own identity
- **Decision**: Chose a per-item hue (cyan, fuchsia, indigo, pink, blue, violet) over one brand accent
- **Reason**: Variety signals range, but it removes the one color a visitor learns to follow to the next action
- **Evidence**: `PLAN_ACCENT` has 7 hue maps; hero specialties in purple, cyan and pink; 3 gradient-text headings

### Constant ambient motion
- **Trigger**: When making a static portfolio feel alive
- **Decision**: Chose always-on loops (particles, marquee, pulsing badges, typewriter, mouse-follow glow, custom cursor) over motion tied to user input
- **Reason**: Loops grab attention on first view; on a page people read for minutes they compete with the content and with the CTAs
- **Evidence**: 20 particles on infinite loops; `animate-pulse` on badges, plan cards and blobs; `animate-ping` ring on the chat button; the typewriter changes the line width every 150ms

### No defined typeface (restraint)
- **Trigger**: When choosing the type for a personal brand
- **Decision**: Chose the platform system stack over a set brand face
- **Reason**: Zero font bytes, but the brand renders differently on Windows, macOS and Android, and 96px/900 display text exaggerates those differences
- **Evidence**: 607 elements use `ui-sans-serif`; h1 96px / 900 / -2.4px; letter-spacing "normal" on every other heading
