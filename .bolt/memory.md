# Project memory

## Product intent & audience

- Multi-page church website: home, about, ministries, give, contact, prayer requests.
- Content-driven site serving congregation and visitors (ministries, giving, prayer submissions).

## Brand personality & voice

- Warm, welcoming, reverent tone implied by page structure (prayer requests, giving).

## Visual design & UX direction

- Theming via CSS variables in a central stylesheet; all pages (and components like buttons, borders, hover states, accents) consume these variables — page-specific hardcoding is avoided.
- Theme as of latest change: rich red accent palette (replacing a prior dark teal-green theme), including a reworked "gold" accent now in red, with dark backgrounds tinted warm red-tinted dark for cohesion and readability.
- Original baseline before red change: dark teal-green theme with a gold accent — may be relevant if reverting or comparing.
- Shared layout/components across pages; theme changes apply globally.

## Decisions, constraints & rationale

- Prefer centralized CSS variable theming so accent/background changes propagate site-wide in one edit.
- When changing accents, also adjust dark backgrounds to stay color-coherent and readable (warm-tinted darks to match warm accents).

## Open questions & assumptions

- Exact red shades/hex values not recorded; verify contrast (especially text on red buttons) against accessibility standards.
- Whether the "gold" accent should eventually be a distinct secondary color vs. matching the primary red.
- Any brand guidelines or official church colors that should override the chosen red.