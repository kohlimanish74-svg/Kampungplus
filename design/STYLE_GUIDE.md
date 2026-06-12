# STYLE GUIDE — Kampungplus (Derived from provided mock)

Purpose
- A concise, machine- and developer-friendly style guide for generating UI consistent with the provided senior-care website mock.

Brand personality
- Compassionate, trustworthy, warm, professional.

-- Design Tokens (CSS variables) --
:root {
  --color-bg: #FBF8F3; /* page background */
  --color-surface: #F1E9DF; /* soft cream card surface */
  --color-primary: #122A45; /* deep navy for headings & CTAs */
  --color-accent: #CFA96B; /* warm gold accent */
  --color-text: #222222; /* primary readable text */
  --color-muted: #6B6B6B; /* secondary body text */
  --color-border: #E7DFCF; /* subtle divider */
  --color-success: #8DB4A7; /* optional */

  --radius-sm: 8px;
  --radius-md: 12px;
  --radius-lg: 16px;

  --shadow-soft: 0 6px 18px rgba(18,42,69,0.06);

  --sp-1: 4px; --sp-2: 8px; --sp-3: 12px; --sp-4: 16px; --sp-5: 24px; --sp-6: 32px;
}

Typography
- Heading: Poppins or Nunito (friendly geometric)
- Body: Inter or Roboto (neutral, legible)
- Suggested scale (desktop):
  - H1: 48px / 700 / lh 1.08
  - H2: 28px / 600 / lh 1.2
  - H3: 20px / 600 / lh 1.25
  - Body: 16px / 400 / lh 1.5
  - Small: 14px / 400 / lh 1.4

Spacing & Layout
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 40, 48, 64
- Container max-width: 1200px; grid: 12 columns; gutters 24px mobile / 32px desktop
- Card padding: 16px (small), 24px (large)

Corners & Elevation
- Border radius: default 12px; small 8px; large 20px
- Shadow: use `--shadow-soft` for subtle elevation
- Panels: pale surface + 1px `--color-border` for inset feel

Color Usage Rules
- Primary CTAs: `--color-primary` (text white)
- Secondary CTAs / badges: `--color-accent` with navy text
- Cards: `--color-surface` or white with subtle border
- Muted text: `--color-muted`

Imagery & Iconography
- Imagery: warm, candid photos of caregivers and seniors; soft lighting; human-focused crops
- Image treatments: rounded corners (12–16px), subtle warm overlay `rgba(244,233,217,0.12)` for contrast
- Icons: rounded-line, single-color (use `--color-primary` or `--color-muted`); typical sizes 24–32px

Component Specs (practical)
- .btn-primary
  - background: var(--color-primary)
  - color: #ffffff
  - padding: 12px 20px
  - border-radius: 16px
  - box-shadow: var(--shadow-soft)

- .btn-secondary
  - background: transparent or var(--color-surface)
  - border: 1px solid var(--color-border)
  - color: var(--color-primary)
  - border-radius: 12px

- .card
  - background: #ffffff (or var(--color-surface) for highlighted)
  - padding: 20px
  - border-radius: var(--radius-md)
  - box-shadow: none or very subtle

- .feature-tile
  - icon container: 40px square, rounded, pale fill
  - title: H3 sizing
  - description: small body copy

- Hero
  - large heading left, supporting text, primary + secondary CTA cluster
  - large rounded image (left or prominent column)

Accessibility
- Aim for WCAG AA contrast; small text >= 4.5:1
- Focus states: `outline: 2px solid var(--color-accent)` or visible ring
- Tap target: min 44x44px
- Add ARIA labels for non-text controls

AI Usage Rules (for agents generating UI)
- Always use tokens rather than hardcoded hex in generated CSS
- Responsive: scale typography ~20% down on <768px; stack hero into single column
- Map blocks to tokens:
  - Hero → `--color-bg`, large H1, hero image with `--radius-lg`
  - Features grid → `--color-surface` tiles with icon and short copy
  - Footer / legal → muted text and small scale
- When selecting imagery, prefer people-forward photos with warm tone

Example CSS (copy into tokens.css)
```
:root { /* tokens excerpt */
  --color-bg: #FBF8F3;
  --color-surface: #F1E9DF;
  --color-primary: #122A45;
  --color-accent: #CFA96B;
  --color-text: #222222;
  --radius-md: 12px;
  --shadow-soft: 0 6px 18px rgba(18,42,69,0.06);
}
.btn-primary {
  background: var(--color-primary);
  color: #fff;
  padding: 12px 20px;
  border-radius: 16px;
  box-shadow: var(--shadow-soft);
}
```

Notes & Next Steps
- This file is a minimal, AI-friendly guide. To integrate into the codebase, I can export a `tokens.css` or `theme.json`, or scaffold React components (`Button`, `Card`, `Hero`) using these tokens. 

-- End of style guide --
