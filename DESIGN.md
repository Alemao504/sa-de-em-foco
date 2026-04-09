# Design Brief — Saúde em Foco

## Purpose
Mobile-first health education platform for Brazilian medical students. Raffle-based learning with professional medical credibility through dark, vibrant UI.

## Tone & Aesthetic
Bold + energetic + medical. Dark-first design with coral energy accent. Premium modern tech aesthetic with smooth animations.

## Color Palette (Dark Mode)

| Token | Value | OKLCH | Usage |
| ---- | ---- | ---- | ---- |
| Primary Bg | #1a1c2a | 0.06 0.01 240 | Main background, app canvas |
| Secondary Bg | #14151f | 0.08 0.01 240 | Dark accents, inactive zones |
| Card Bg | #232638 | 0.10 0.01 240 | Elevated surfaces, modals, cards |
| Card Border | #2e3248 | 0.12 0.02 240 | Card dividers, subtle structure |
| Cream Text | #f0ece4 | 0.94 0.04 70 | Primary text, headings, high contrast |
| Muted Text | #7a7e96 | 0.52 0.05 260 | Secondary text, disabled states |
| Coral Accent | #e05a45 | 0.62 0.22 25 | CTAs, highlights, raffle energy |
| Coral Light | #f07060 | 0.68 0.20 28 | Hover states, interactive feedback |
| Success Green | #3dba7a | 0.60 0.18 160 | Success states, achievements |

## Typography

| Role | Font | Usage |
| ---- | ---- | ---- |
| Display | Fraunces (400, 700) | Headers, raffle title, app title, CTA buttons. Elegant serif. |
| Body | DM Sans (400, 500, 600) | Body text, form labels, descriptions. Warm, legible on mobile. |
| Mono | JetBrains Mono (400, 700) | Code, technical data, admin panels. |

Type scale: 12px, 14px, 16px, 18px, 20px, 24px, 32px. Mobile-first hierarchy.

## Elevation & Depth

- **Base**: Background #1a1c2a
- **Cards**: Card Bg #232638 with 1px bottom border in #2e3248
- **Shadows**: `0 4px 12px rgba(0,0,0,0.3)` on modals/overlays
- **Interactive**: Coral #e05a45 for CTAs, hover lifts to #f07060

## Structural Zones

| Zone | Background | Border | Purpose |
| ---- | ---- | ---- | ---- |
| Header | #1a1c2a | None | App title, user session, navigation |
| Main Content | #1a1c2a | None | Raffle, player, theme list |
| Cards/Sections | #232638 | #2e3248 | Theme items, form fields, modals |
| Footer/Admin | #14151f | #2e3248 | Secondary actions, logout |

## Spacing & Rhythm

- **Base**: 4px. Scale: 4, 8, 12, 16, 24, 32, 48px.
- **Padding**: Cards `p-4` or `p-6`. Buttons `px-4 py-2`.
- **Gap**: Grid/flex `gap-4` (16px), `gap-3` for compact.
- **Density**: Mobile-first tight spacing.

## Motion & Animation

- **Raffle Spin**: 360° rotation, 1s linear, loop
- **Confetti**: Canvas particles, fall + fade, 2–3s
- **Countdown Ring**: SVG stroke animation, 5s radial, ease-out
- **Transitions**: `all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- **Entrance**: Scale (0.9 → 1) + fade (0 → 1), 0.3s ease-out

## Components

- **Login**: Email/password form, dark cards, coral CTAs
- **Raffle**: Spinning theme selector, confetti burst, countdown ring
- **Video**: Fullscreen Google Drive embed or 5-min countdown fallback
- **Admin**: Link management per theme, statistics dashboard
- **Header**: App title, user session, theme navigation

## Constraints

- Mobile-first. Touch targets ≥ 44px. Min viewport: 375px.
- Portuguese language throughout.
- WCAG AA (4.5:1 contrast). Cream #f0ece4 on dark #1a1c2a passes.
- Animations respect prefers-reduced-motion.
- No gradients on backgrounds—use solid colors. Gradients only on buttons/CTAs.
