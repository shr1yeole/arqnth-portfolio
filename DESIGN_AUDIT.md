# ArqNTH Designs LLP — Design & Project Audit
*Audit Conducted via Connected Google Stitch MCP Server (Project ID: `10689481584834279515`)*

---

## 1. Screens Successfully Retrieved

| Screen ID | Screen Title | Device Type | Dimensions | Status |
| :--- | :--- | :--- | :--- | :--- |
| `3193cc38c55a40cf944c961411b00c39` | **Opening Splash — ArqNTH Designs** | Desktop | 2560 × 4614 px | Retrieved & Extracted |
| `c0106023cafe4088b5bf339a912985f8` | **Studio — ArqNTH Designs** | Desktop | 2560 × 15706 px | Retrieved & Extracted |
| `731711303d41486c893b16b70110b679` | **Projects — ArqNTH Designs** | Desktop | 2560 × 9496 px | Retrieved & Extracted |
| `9b3c304d305040dfbd5b421cff339111` | **The Monolith House — Project Detail** | Desktop | 2560 × 9686 px | Retrieved & Extracted |
| `2cc716d51a4e48b58b9406beab57f735` | **News & Chronicles — ArqNTH Designs** | Desktop | 2560 × 9944 px | Retrieved & Extracted |
| `95070ce390e345ae8d2ff14d8c02c8c2` | **Contact + Career — ArqNTH Designs** | Desktop | 2560 × 8446 px | Retrieved & Extracted |

All 6 primary core screens were successfully retrieved through the Stitch MCP `list_screens` and `download_file` tools.

---

## 2. Screen & Scope Gap Analysis (What is Missing in Stitch)

1. **Individual News Article Detail Page**:
   - Stitch provides the **News & Chronicles Listing** (`2cc716d51a4e48b58b9406beab57f735`) with featured essay ("The Tectonics of Indian Basalt: Reflections on the 2024 Venice Architecture Biennale Exhibition"), monographs, and journal items.
   - However, a standalone single-article template screen (`/news/[slug]`) was not rendered as a separate screen file in Stitch.
   - *Resolution*: Follow the established architectural editorial typography, hairline dividers, full-bleed hero banner, archival citation blocks, and double-column essay layout from the News listing to generate the dynamic `/news/[slug]` template.

2. **Mobile-Specific Screens**:
   - The Stitch canvas defines responsive typography tokens (`headline-lg-mobile`, `display-hero-mobile`, `gutter-mobile`, `margin-mobile`) and CSS flex/grid responsive utility rules within the desktop screens rather than generating detached mobile canvas artboards.
   - *Resolution*: We strictly follow the extracted mobile tokens (`gutter-mobile: 1rem`, `margin-mobile: 1.5rem`, single-column stacking, collapsible hamburger menu, touch scrubbing on runway) to guarantee a 100% faithful responsive mobile experience.

3. **Admin Dashboard**:
   - No Stitch screens exist for the internal admin dashboard (`/admin/*`).
   - *Resolution*: Implement a minimal, high-aesthetic dark/monochrome admin console utilizing the exact ArqNTH typography (`Playfair Display` + `Inter`), hairline borders, and clean data tables matching the studio's architectural identity.

---

## 3. Assets & Media Available

1. **Photographic Assets**:
   - Extracted 42+ high-resolution architectural photograph URLs hosted on Google's CDN across all Stitch screens.
   - Covers:
     - The Monolith House (exterior concrete mass, interior sunken plinth, light wells, courtyard joinery).
     - Haveli of the Sunken Court, Terrace of Quiet Inscription, The Vault of Sarnath.
     - Vayu Pavilion, Khadki House, Nalanda Center for Humanities, Ghat Stepwell, Misty Ridge, Auroville Earth Guild.
     - Venice Biennale basalt installations and tactile stone/timber specimens.
2. **Typography**:
   - Google Fonts: `Playfair Display` (400, 600, Italic) and `Inter` (300, 400, 500, 600).
   - Icons: Minimalist geometric SVG glyphs and Lucide React equivalents.
3. **Sound Micro-interactions**:
   - Stitch scripts define ambient sound toggles ("Arid Courtyard Wind Live 432Hz"). We provide an elegant audio-state toggle with Web Audio API generative low-frequency tone or subtle ambient loop support.

---

## 4. Design Elements Requiring Architectural Clarification / Handled Dynamically

- **Client Information Integrity**:
  - Founder profiles from Stitch: *Nitin Nathani, AIA, IIA* and *Aarohi Tandon, IIA*.
  - Studio locations:
    - Studio I: Capital Atelier, 14 Barakhamba Road, Connaught Place, New Delhi 110001.
    - Studio II: Southern Workshop, 42 Lavelle Road, Shanthala Nagar, Ashok Nagar, Bengaluru 560001.
  - Enquiry form inputs: Commission Type (Private Residential, Cultural / Museum, Institutional Campus, Conservation, Landscape), Name, Email, Budget / Scale, Message.
- **Dynamic Content Architecture**:
  - All projects, news monographs, studio texts, open career roles, and submissions are hooked into Supabase PostgreSQL tables with strict Row-Level Security (RLS). When environment variables are not yet linked to a live production database, the website falls back seamlessly to the curated Stitch seed dataset so the site works immediately out-of-the-box.

---

## 5. Implementation Roadmap & Milestones

- **Phase 1**: Inspection and Design System Documentation (`DESIGN.md`, `DESIGN_AUDIT.md`) — **COMPLETE**
- **Phase 2**: Project Scaffolding (Next.js 15+ App Router, TypeScript, Tailwind CSS with extracted tokens, GSAP, Lucide React).
- **Phase 3**: Global Navigation, Transparent Typography Header, Splash Screen, & Shared Layouts.
- **Phase 4**: Page Implementations:
  - `/` (Opening Splash Screen with auto-crossfade & enter transition)
  - `/studio` (Full Studio Monograph, Philosophy, Leadership, Material Archive)
  - `/projects` (Filterable Grid & List views, Works Under Realization)
  - `/projects/[slug]` (3D Depth Runway Gallery Engine, Specification Dossier, Related Works)
  - `/news` (Journal Entries, Featured Biennale Essay, Press Coverage, Newsletter Dispatch)
  - `/news/[slug]` (Full dynamic article template)
  - `/contact-career` (Atelier contacts, interactive inquiry submission form, career accordions)
- **Phase 5**: Supabase Schema, Migrations, Seed Data, Client Utilities, & Enquiries API.
- **Phase 6**: Admin Dashboard (`/admin/login`, `/admin`, Projects CRUD, News CRUD, Careers CRUD, Inquiries Viewer).
- **Phase 7**: Performance, SEO (Schema.org JSON-LD, Metadata, Sitemap, Robots), Accessibility, and Final Audit.

