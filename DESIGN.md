# ArqNTH Designs LLP — Design System Specifications
*Extracted directly from Google Stitch Project `10689481584834279515` (Visual Source of Truth)*

---

## 1. Aesthetic Ethos & Brand Philosophy
**Identity**: Architectural Monograph Editorial / Radical Spatial Discipline  
**Tone**: Quiet, Timeless, Intellectual, Monochromatic, Authoritative  
**Principles**:
- The curatorial plane yields entirely to architectural mass, natural light, and tectonic materiality.
- Strict rejection of decorative trends: 0px border radiuses (`roundedness: 0`), no ambient drop shadows, no glassmorphism, no bright gradient fills.
- Tension achieved via asymmetric 12-column layouts, intentional void spaces (generous whitespace), rigorous micro-typography, and razor-sharp 1px hairline dividers (`#E5E5E5`).

---

## 2. Color Palette & Material Tones

| Token Name | Hex Code | Role / Usage |
| :--- | :--- | :--- |
| `primary` | `#000000` | Pure architectural black; authoritative mastheads, inverted containers, active states |
| `charcoal` / `inverse-canvas` | `#111111` | Deep soot tone; primary buttons, dark tactile panels, high-contrast text |
| `background` / `surface` | `#f9f9f7` | Architectural limestone off-white; foundational canvas across all screens |
| `canvas` / `surface-container-lowest` | `#FFFFFF` | Gallery pure white; negative space, contrast image backings, sheet dividers |
| `surface-alt` / `surface-container-low` | `#F5F5F3` / `#f4f4f2` | Subtle plane separation without drop shadows |
| `surface-container` | `#eeeeec` | Card and modal base tints |
| `surface-container-high` | `#e8e8e6` | Raised tectonic surface planes |
| `surface-container-highest` | `#e2e3e1` | Outlined container backdrops |
| `surface-dim` | `#dadad8` | Inactive control planes |
| `graphite` | `#444444` | Button hover transitions, secondary structural annotations |
| `muted` / `outline` | `#777777` / `#747878` | Metadata, year coordinates, technical dimensions, captions |
| `border-hairline` / `outline-variant` | `#E5E5E5` / `#c4c7c7` | 1px hairline drafting dividers, borders, orthogonal grid markers |
| `on-surface` / `on-background` | `#1a1c1b` | Primary high-legibility body ink |
| `on-surface-variant` | `#444748` | Secondary body ink, subheadings |
| `inverse-text` / `on-primary` | `#FFFFFF` | White ink over dark soot blocks |
| `error` | `#ba1a1a` | Form error states (minimalist architectural treatment) |

---

## 3. Typography Scale & Hierarchy

### Font Families
1. **Headlines / Display Serifs**: `Playfair Display`, serif, weights 400 (regular) and italic 400.
2. **Body / Metadata / Technical Labels**: `Inter`, sans-serif, weights 300 (light), 400 (regular), 500 (medium), 600 (semi-bold).
3. **Icons**: Material Symbols Outlined / Lucide React (minimalist architectural glyphs).

### Typographic Tokens
```json
{
  "display-hero": {
    "fontFamily": "Playfair Display",
    "fontSize": "5rem (80px)",
    "lineHeight": "5.25rem (84px)",
    "letterSpacing": "-0.02em",
    "fontWeight": "400"
  },
  "display-hero-mobile": {
    "fontFamily": "Playfair Display",
    "fontSize": "3rem (48px)",
    "lineHeight": "3.25rem (52px)",
    "letterSpacing": "-0.01em",
    "fontWeight": "400"
  },
  "headline-lg": {
    "fontFamily": "Playfair Display",
    "fontSize": "3.5rem (56px)",
    "lineHeight": "3.75rem (60px)",
    "letterSpacing": "-0.01em",
    "fontWeight": "400"
  },
  "headline-lg-mobile": {
    "fontFamily": "Playfair Display",
    "fontSize": "2.25rem (36px)",
    "lineHeight": "2.5rem (40px)",
    "letterSpacing": "-0.01em",
    "fontWeight": "400"
  },
  "headline-md": {
    "fontFamily": "Playfair Display",
    "fontSize": "2.25rem (36px)",
    "lineHeight": "2.625rem (42px)",
    "letterSpacing": "0em",
    "fontWeight": "400"
  },
  "headline-md-mobile": {
    "fontFamily": "Playfair Display",
    "fontSize": "1.75rem (28px)",
    "lineHeight": "2rem (32px)",
    "letterSpacing": "0em",
    "fontWeight": "400"
  },
  "headline-sm": {
    "fontFamily": "Playfair Display",
    "fontSize": "1.5rem (24px)",
    "lineHeight": "1.875rem (30px)",
    "letterSpacing": "0em",
    "fontWeight": "400"
  },
  "title-md": {
    "fontFamily": "Inter",
    "fontSize": "1.125rem (18px)",
    "lineHeight": "1.625rem (26px)",
    "letterSpacing": "0em",
    "fontWeight": "500"
  },
  "body-lg": {
    "fontFamily": "Inter",
    "fontSize": "1.125rem (18px)",
    "lineHeight": "1.875rem (30px)",
    "letterSpacing": "0em",
    "fontWeight": "300"
  },
  "body-md": {
    "fontFamily": "Inter",
    "fontSize": "0.9375rem (15px)",
    "lineHeight": "1.625rem (26px)",
    "letterSpacing": "0.01em",
    "fontWeight": "300"
  },
  "label-md": {
    "fontFamily": "Inter",
    "fontSize": "0.8125rem (13px)",
    "lineHeight": "1.125rem (18px)",
    "letterSpacing": "0.05em",
    "fontWeight": "400"
  },
  "label-caps": {
    "fontFamily": "Inter",
    "fontSize": "0.6875rem (11px)",
    "lineHeight": "1rem (16px)",
    "letterSpacing": "0.15em",
    "fontWeight": "500",
    "textTransform": "uppercase"
  }
}
```

---

## 4. Layout Grid, Spacing & Breakpoints

### Spacing Scale
- `margin`: `4rem` (`64px`) on desktop, `margin-mobile`: `1.5rem` (`24px`) on mobile.
- `gutter`: `2rem` (`32px`) on desktop, `gutter-mobile`: `1rem` (`16px`) on mobile.
- `space-xs`: `0.5rem` (`8px`)
- `space-sm`: `1rem` (`16px`)
- `space-md`: `2rem` (`32px`)
- `space-lg`: `4rem` (`64px`)
- `space-xl`: `8rem` (`128px`)

### Responsive Grid
- **Desktop (1200px+)**: 12-column architectural grid with `2rem` gutters and `4rem` outer padding. Max-width container at `1600px` or full-bleed editorial planes.
- **Tablet (768px – 1199px)**: 8-column grid with `1.5rem` gutters and `2rem` outer margins.
- **Mobile (<768px)**: 4-column grid with `1rem` gutters and `1.5rem` outer margins.

---

## 5. Component Standards

### 5.1 Header & Navigation
- Transparent, typography-first bar overlaid above full-bleed architectural photography.
- Studio brand mark: `ArqNTH Designs LLP` in uppercase `label-caps` / tracking `0.15em`.
- Nav links: `STUDIO`, `PROJECTS`, `NEWS`, `CONTACT + CAREER` set in `label-caps`.
- Subtle bottom hairline `border-b border-[#E5E5E5]` pins on scroll.
- Mobile view: Minimalist hamburger toggle revealing full-screen overlay with oversized Playfair Display links and technical coordinate labels.

### 5.2 Buttons & Interactive Links
- **Primary Action**: Solid `#111111` or `#000000` rectangle, 0px border radius, white text in `label-caps`. Hover: instantaneous transition to `#444444`.
- **Secondary / Ghost Action**: Transparent background, 1px `#111111` or `#E5E5E5` hairline border, uppercase tracking. Inverts on hover to solid carbon.
- **Architectural Underline Link**: 1px `#E5E5E5` underline offset by 4px, darkening to `#111111` on hover.

### 5.3 Project Cards & Image Plates
- Zero drop shadows, strictly 0px border-radius.
- Hairline borders (`1px solid #E5E5E5`) delineating asymmetric cells.
- Dual-column metadata beneath images:
  - Left: Project title in `Playfair Display`.
  - Right: Year, location, typology coordinates in uppercase `label-caps`.
- Image hover: 1.02x scale inside rigid overflow-hidden container with 400ms cubic-bezier transition.

### 5.4 Form Controls & Accordions
- Inputs: Bottom-border only (`1px solid #E5E5E5`), transitioning to `#111111` on focus. No bulky container boxes.
- Floating uppercase labels in `label-caps`.
- Accordion rows: Stacked rows separated by 1px `#E5E5E5` hairline rules, expanding cleanly with smooth CSS height transitions.

---

## 6. Depth Runway Interaction Engine (Project Detail)
The centerpiece of the Project Detail experience:
- Interactive 3D perspective stage with CSS `perspective: 1200px`.
- Active plate ($k=0$): Sharp, scale $1$, opacity $1$, $Z$-index $30$, blur $0\text{px}$.
- Receding plates ($k>0$):
  - $X\text{-shift} = k \times 180 + k^{1.3} \times 60\text{px}$
  - $Z\text{-shift} = -k \times 220\text{px}$
  - $Y\text{-rotation} = -\min(k \times 4, 16)^\circ$
  - $\text{Scale} = \max(1 - k \times 0.16, 0.35)$
  - $\text{Opacity} = \max(0.9 - k \times 0.22, 0.08)$
  - $\text{Blur} = \min((k - 1) \times 2.5, 8)\text{px}$
- Dismissed plates ($k<0$):
  - Slid to the left ($X = k \times 260\text{px}$, $Z = k \times 120\text{px}$, Opacity $0$).
- Interaction drivers: Drag/swipe gestures, wheel navigation with cooldown, keyboard arrow controls (Left/Right/Up/Down), previous/next click buttons, and click-on-card selection.
- Synchronized plate counter (`01 / 06`) and proportional progress indicator bar.

