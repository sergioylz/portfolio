# Design System — SERGIO · Mesa de Luz

## Visual World

**Darkroom Light-Table (Mesa de Luz)** — An obsidian calibrated optical light-table (`#0B0D10`) holding 10 backlit archival slide mounts (`#F4F2EC`), each framing a real production preview of Sergio's deployed Vercel applications with vermilion grease-pencil crop marks (`#E63926`) and a scroll-synchronized vertical optical index rail (`01`–`10`).

## Palette & Surfaces

| Token | Value | Role |
| :--- | :--- | :--- |
| `--table-bg` | `#0b0d10` | Calibrated obsidian light-table ground |
| `--mount-bg` | `#f4f2ec` | Warm archival cream slide mount surface |
| `--mount-ink` | `#0f1114` | Primary display ink on slide mounts |
| `--mount-muted` | `#524e46` | Secondary descriptions on slide mounts |
| `--ink-light` | `#f4f2ec` | Primary light ink on obsidian chrome |
| `--ink-muted` | `#b2b7c2` | Secondary technical labels on dark ground |
| `--ink-dim` | `#8d93a1` | Inactive optical rail stops & footer marks |
| `--vermilion` | `#e63926` | Grease-pencil crop brackets & scroll bar |
| `--vermilion-on-dark` | `#ff6b57` | High-contrast vermilion text/indicators on obsidian (≥ 6:1) |
| `--vermilion-dark` | `#b82516` | High-contrast `ABRIR ↗` action on warm cream mount (≥ 5.8:1) |

## Typography (Self-Hosted)

- **Display & UI (`--font-display`)**: `Radio Canada Big` (500, 600, 700, self-hosted `.woff2` in `assets/fonts/`). Uppercase tabular titles on slide mounts (`01 · ADVIENTO.SYS` through `07 · PYLAB`).
- **Technical & Optical Stamps (`--font-mono`)**: `JetBrains Mono` (400, 500, self-hosted `.woff2` in `assets/fonts/`). Used for optical rail coordinates, `01 / 07` counter, `ABRIR ↗` trigger, and live Vercel domains.

## Layout & Spatial Rhythm

- **Desktop (> 820px)**: Fixed 64px calibrated top bar with live scroll progress hairline; fixed left vertical optical index rail (`196px`) with millimeter ticks and sliding vermilion position dot; staggered 2-column alternating slide mount gallery (`12-col` grid, odd slides left, even slides right and offset lower).
- **Mobile (≤ 820px)**: Fixed horizontal scrollable index pill strip docked beneath the top bar; single-column full-width backlit slide mounts with zero horizontal overflow.

## Motion & Interaction

- **Scroll-driven optical parallax**: `requestAnimationFrame`-throttled scroll loop applies subtle opposing depth parallax (`-18px` / `+24px`) and focal micro-scale to alternating slide columns, synchronized with the left optical rail dot and top progress bar.
- **Grease-pencil crop marks**: SVG corner brackets animate via `stroke-dashoffset` when a slide becomes scroll-active or hovered/focused.
- **Direct launch**: Every entire slide mount is an accessible `<a>` link opening the live Vercel deployment in a new tab; keyboard shortcuts `1`–`7` jump smoothly to each slide.
- **Reduced motion**: Full `@media (prefers-reduced-motion: reduce)` support disables parallax, pointer illumination, and transitions.

## Assets & Provenance

All 10 preview screenshots in `assets/previews/*.png` are real production captures from Sergio's live Vercel deployments with embedded PNG `tEXt` provenance metadata.
