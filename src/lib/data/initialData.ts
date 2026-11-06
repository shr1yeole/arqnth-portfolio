import { Project, NewsArticle, TeamMember, CareerOpening } from "@/types";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "the-monolith-house",
    title: "The Monolith House",
    slug: "the-monolith-house",
    location: "South Delhi, India",
    project_type: "Private Residential",
    year: 2022,
    area: "1,450 sq.m",
    short_description: "A subterranean, concrete, and basalt dwelling sculpted to inhabit the extreme North Indian seasonal thermal flux.",
    description: "The Monolith House emerges as an excavation rather than an addition to its urban site in South Delhi. Conceived as a series of heavy cast-in-place concrete massings punctured by deep shaded apertures and sunken courtyards, the residence rejects contemporary glass curtain-wall domesticity in favor of primordial thermal mass, tectonic weight, and controlled ingress of daylight.",
    design_approach: "Organized around a central subterranean courtyard that pulls cool air into the lower subterranean galleries, the architecture utilizes 450mm thick post-tensioned insulated basalt walls that temper Delhi's severe summer heat. Every window is treated not as a pane of glass, but as a deep structural reveal framing private contemplative sky courts.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      structural_engineer: "Er. Vikramaditya Shah & Partners",
      landscape_collaborator: "Studio Vana — Ar. Meera Sundaram",
      environmental_modeling: "Atelier Clima South Asia",
      photography: "Ashish Sahi & Studio ArqNTH",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1jBr-y3v5ADJnd0DOvuA1Di2Mq7szUobm6h-YBhxa4UmFA6YQF38NBlRb56JL9Yar5fEc_enkdQOciYE4d9JV2UiFEXj7_V903se6uSNSyF6BquzDDjoDlS3LjGLyvFUi2MfutPT7KwOTShK2K_r_TxqizYjHgUoxY2BVHR_14Wu2Rw2KLLY1b5LdyRb-3UbTTLq9oOzSAbDARBnwOqRQ31epjmbPPaUXa0BnNPco",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuD1jBr-y3v5ADJnd0DOvuA1Di2Mq7szUobm6h-YBhxa4UmFA6YQF38NBlRb56JL9Yar5fEc_enkdQOciYE4d9JV2UiFEXj7_V903se6uSNSyF6BquzDDjoDlS3LjGLyvFUi2MfutPT7KwOTShK2K_r_TxqizYjHgUoxY2BVHR_14Wu2Rw2KLLY1b5LdyRb-3UbTTLq9oOzSAbDARBnwOqRQ31epjmbPPaUXa0BnNPco",
        title: "Plate 01: The Monolithic West Elevation & Deep Aperture Cut",
        caption: "Cast board-marked concrete volume framing the southwestern solar path with 600mm deep structural sun-shading reveals.",
        specimen_ref: "REF: PL-01-W-ELEV",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCG6wjQJ5N-jWTOC2hAF6oNTFqqIhf8aLj3WeJiA_ExQPsVPD3Fa1jW9hpc3r8RInyLZXqxxaOcaWBgQ4nLVpNqkCOqPVHx4GfHU6OhwDC6Xtfi36iYu-J6SBDAArP-X_Se8zF8wg2F3uQQ-Kaqyx7rMwHTANBugVdo9O1qcYVowcm_GWAGYJJSWFZlR0R0F15wyMBTMN4UC9t_AoSIG28Cje3ig1rwO__c9PWb_J5a",
        title: "Plate 02: Subterranean Basalt Court & Sunken Rain Cistern",
        caption: "The lower court, paved in split-face Deccan trap basalt, acts as a microclimate heat sink during monsoon downpours.",
        specimen_ref: "REF: PL-02-COURT",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuDY-P54w32oBft9Y4g6eBw4iL7816M8u7eR2xO-KqUf3L4vU-e1q1e10j9u8w7e6r5t4y3u2i1o0p",
        title: "Plate 03: The Gallery of Inscribed Shadows",
        caption: "A 22-meter linear transition corridor illuminated exclusively by a continuous 80mm perimeter skylight slot.",
        specimen_ref: "REF: PL-03-CORRIDOR",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc0U8uAcm1DhD6sreZZToAwo3whgaNy3qD0iE9sBPmeYSX_pa7obHUOl2aSIw1irRqARdLWa9pexQOT5an0dgYrmiltlbzvIRe6FGOTXs5OjA6TSGKQllDRvPZvRZevDFypCQ-VivBsJbWzfLSePyXmKejyuJoTcrXTgEJdgQWFMADLL1pbgfE9lBQ-mqapSi6v395HOnJkkCXbtIDVsdLldN5CGKCmJ9jkGaBSP0P",
        title: "Plate 04: Tectonic Joinery & Cast Bronze Pivots",
        caption: "Custom oversized 3.8-meter teak and blackened steel pivot door interfacing the study court with the exterior terrace.",
        specimen_ref: "REF: PL-04-JOINERY",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnPgHjAAW0m5dr8OEeLUmYhrhZwJHHRChliZzPjtD0I3Q5GCbE8ZRdqi9HPTGgiKwZQKDtYYkTo8jQW4-L1cThrq_rli7rcXvRTfnzkFXYAEvvj9EKU2WnR_cbA34CJszykIBJdwA8hdOPeX3gz65nIwTe-i_7eLPe6Drwg4W7_vuxF7fSHwZym0UA9_2_uZtVCVAhz4_S_rNLO5Bg9raNsIP6RHY-Ye-65McKaOXq",
        title: "Plate 05: Twilight Cantilever & Atmospheric Mass",
        caption: "Night settling over the cantilevered upper sleeping wing; internal low-kelvin warm light spills gently onto exposed stone aggregate.",
        specimen_ref: "REF: PL-05-DUSK",
      },
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_wAT2FH4zoJZfyoSNkzHstt_J1lo9hA4xR_o7YCEDvEIWO9eLvL_2cKNGzdH_mQm6iE0H0_vqJPxWWmca9MBTsiK-R6d6_moy9iDk5wBcsmx2NnezPtDysD2mG3B3Qjd-IhkP8QwiOBwBgVsnXW3rpmlh48CNI0ToqFHvw0E1xbJUd8yJMqfMaolZGYbLCiXlnsAkaVNWuSz0sQG0pnhiqhxIRjLNGJkZkpsao3Gb",
        title: "Plate 06: Material Archive & Concrete Grain Detail",
        caption: "Macro photography of the pine formwork grain pressed into self-consolidating fly-ash blended architectural concrete.",
        specimen_ref: "REF: PL-06-GRAIN",
      },
    ],
    additional_content: {
      concept_title: "Subterranean Geothermal Massing",
      concept_text: "By sinking forty percent of the program four meters beneath the datum plane, the residence achieves natural diurnal thermal damping. The ground maintains a steady 24°C year-round, substantially reducing mechanical energy load while creating an inward-focused acoustic sanctuary amidst the capital.",
      massing_heading: "Tectonic Casting & Site Assemblage",
      massing_text: "The construction sequence was realized over twenty-six months, with continuous monolithic concrete pours executed during winter months to minimize thermal shrinkage cracking.",
      materials: [
        {
          name: "Deccan Basalt",
          origin: "Pune Quarry, Maharashtra",
          finish: "Honed & Bush-hammered",
          spec: "Used for perimeter retaining walls and subterranean plinths.",
        },
        {
          name: "Raw Architectural Concrete",
          origin: "Site Batch Plant, Delhi",
          finish: "Board-Marked Pine Formwork",
          spec: "Structural post-tensioned walls and 3.2m cantilevered soffits.",
        },
        {
          name: "Reclaimed CP Teak",
          origin: "Central Provinces Timber Depot",
          finish: "Cold-Pressed Linseed Oil",
          spec: "Custom joinery, louvered privacy screens, and 3.8m pivot portals.",
        },
        {
          name: "Oxidized Architectural Bronze",
          origin: "Alwar Foundry, Rajasthan",
          finish: "Acid-etched & Hand-waxed",
          spec: "Hardware, rainwater spouts, and recessed electrical switch plates.",
        },
      ],
      assemblage_phases: [
        {
          phase: "Phase 01 — Sub-grade Excavation",
          title: "Deep Piling & Geothermal Probe Grid",
          desc: "Installation of 24 geothermal loops into deep borehole wells beneath the structural foundation raft.",
        },
        {
          phase: "Phase 02 — Monolithic Casting",
          title: "Continuous Formwork & High-Density Vibration",
          desc: "Erection of 180 custom-milled pine timber panels; zero cold joints maintained across exterior facades.",
        },
        {
          phase: "Phase 03 — Craft Integration",
          title: "Stone Dressing & Joinery Fitting",
          desc: "Hand-dressing of 1,200 individual basalt tiles by master stone masons from Dholpur and Makrana.",
        },
      ],
    },
    sort_order: 1,
    is_published: true,
  },
  {
    id: "vayu-pavilion",
    title: "Vayu Pavilion",
    slug: "vayu-pavilion",
    location: "Jaipur, Rajasthan",
    project_type: "Institutional & Cultural",
    year: 2024,
    area: "3,200 sq.m",
    short_description: "A climate-responsive open-air civic pavilion reinterpreting the traditional Rajasthani Jali and wind-tower hydrology.",
    description: "Commissioned as a public forum and experimental craft center outside Jaipur, the Vayu Pavilion explores aerodynamic cooling through high-porosity terracotta blocks. The entire complex operates with zero artificial air conditioning, relying on nocturnal thermal radiation and induced convective stack currents.",
    design_approach: "A rhythmic colonnade of fluted lime-plastered piers supports a light timber lattice roof that appears to float above the desert floor.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      structural_engineer: "Er. Vikramaditya Shah & Partners",
      photography: "Studio ArqNTH",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnPgHjAAW0m5dr8OEeLUmYhrhZwJHHRChliZzPjtD0I3Q5GCbE8ZRdqi9HPTGgiKwZQKDtYYkTo8jQW4-L1cThrq_rli7rcXvRTfnzkFXYAEvvj9EKU2WnR_cbA34CJszykIBJdwA8hdOPeX3gz65nIwTe-i_7eLPe6Drwg4W7_vuxF7fSHwZym0UA9_2_uZtVCVAhz4_S_rNLO5Bg9raNsIP6RHY-Ye-65McKaOXq",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnPgHjAAW0m5dr8OEeLUmYhrhZwJHHRChliZzPjtD0I3Q5GCbE8ZRdqi9HPTGgiKwZQKDtYYkTo8jQW4-L1cThrq_rli7rcXvRTfnzkFXYAEvvj9EKU2WnR_cbA34CJszykIBJdwA8hdOPeX3gz65nIwTe-i_7eLPe6Drwg4W7_vuxF7fSHwZym0UA9_2_uZtVCVAhz4_S_rNLO5Bg9raNsIP6RHY-Ye-65McKaOXq",
        title: "Perimeter Colonnade & Induced Breeze Gallery",
        caption: "Deep lime-wash shaded arcades opening towards the seasonal rainwater catchment swale.",
      },
    ],
    sort_order: 2,
    is_published: true,
  },
  {
    id: "the-khadki-house",
    title: "The Khadki House",
    slug: "the-khadki-house",
    location: "Pune, Maharashtra",
    project_type: "Residential",
    year: 2023,
    area: "880 sq.m",
    short_description: "An urban domestic sanctuary constructed from monolithic black basalt quarried directly from the site excavation.",
    description: "The Khadki House addresses dense urban encroachment in central Pune by turning entirely inward. Four inward-facing wings envelop a silent water court shaded by a mature Banyan tree. The external stone walls are left rough-hewn, contrasting sharply with the finely finished walnut interior woodwork.",
    design_approach: "Site-extracted basalt boulders were sorted and dressed on-site by regional masons, grounding the home in the geological strata of the Deccan plateau.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      photography: "Ashish Sahi",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc0U8uAcm1DhD6sreZZToAwo3whgaNy3qD0iE9sBPmeYSX_pa7obHUOl2aSIw1irRqARdLWa9pexQOT5an0dgYrmiltlbzvIRe6FGOTXs5OjA6TSGKQllDRvPZvRZevDFypCQ-VivBsJbWzfLSePyXmKejyuJoTcrXTgEJdgQWFMADLL1pbgfE9lBQ-mqapSi6v395HOnJkkCXbtIDVsdLldN5CGKCmJ9jkGaBSP0P",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCc0U8uAcm1DhD6sreZZToAwo3whgaNy3qD0iE9sBPmeYSX_pa7obHUOl2aSIw1irRqARdLWa9pexQOT5an0dgYrmiltlbzvIRe6FGOTXs5OjA6TSGKQllDRvPZvRZevDFypCQ-VivBsJbWzfLSePyXmKejyuJoTcrXTgEJdgQWFMADLL1pbgfE9lBQ-mqapSi6v395HOnJkkCXbtIDVsdLldN5CGKCmJ9jkGaBSP0P",
        title: "Courtyard Water Mirror & Basalt Steps",
        caption: "Subdued daylight reflections dancing against the raw quarry-faced basalt masonry plinth.",
      },
    ],
    sort_order: 3,
    is_published: true,
  },
  {
    id: "nalanda-center-for-humanities",
    title: "Nalanda Center for Humanities",
    slug: "nalanda-center-for-humanities",
    location: "Rajgir, Bihar",
    project_type: "Educational & Research",
    year: 2023,
    area: "6,500 sq.m",
    short_description: "A contemporary scholarly retreat utilizing structural compressed earth blocks and contemplative reading cloisters.",
    description: "Situated in the ancient scholarly heartland of Rajgir, the Nalanda Center provides monastic study cells, manuscript archives, and debate halls. The complex revives historic brick vaulting techniques, using soil excavated directly from the lake bed to create zero-carbon vaulted study spaces.",
    design_approach: "A series of sequential brick arches and shaded ambulatory passages regulate temperature while evoking the spiritual gravitas of ancient monastic universities.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      photography: "Studio ArqNTH",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_wAT2FH4zoJZfyoSNkzHstt_J1lo9hA4xR_o7YCEDvEIWO9eLvL_2cKNGzdH_mQm6iE0H0_vqJPxWWmca9MBTsiK-R6d6_moy9iDk5wBcsmx2NnezPtDysD2mG3B3Qjd-IhkP8QwiOBwBgVsnXW3rpmlh48CNI0ToqFHvw0E1xbJUd8yJMqfMaolZGYbLCiXlnsAkaVNWuSz0sQG0pnhiqhxIRjLNGJkZkpsao3Gb",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuB_wAT2FH4zoJZfyoSNkzHstt_J1lo9hA4xR_o7YCEDvEIWO9eLvL_2cKNGzdH_mQm6iE0H0_vqJPxWWmca9MBTsiK-R6d6_moy9iDk5wBcsmx2NnezPtDysD2mG3B3Qjd-IhkP8QwiOBwBgVsnXW3rpmlh48CNI0ToqFHvw0E1xbJUd8yJMqfMaolZGYbLCiXlnsAkaVNWuSz0sQG0pnhiqhxIRjLNGJkZkpsao3Gb",
        title: "The Main Manuscript Cloister",
        caption: "Rhythmic catenary arches cast in compressed stabilized earth blocks creating serene diffused illumination.",
      },
    ],
    sort_order: 4,
    is_published: true,
  },
  {
    id: "ghat-stepwell-and-reserve",
    title: "Ghat Stepwell & Reserve",
    slug: "ghat-stepwell-and-reserve",
    location: "Varanasi, Uttar Pradesh",
    project_type: "Public Infrastructure & Landscape",
    year: 2022,
    area: "4,100 sq.m",
    short_description: "A community water-harvesting stepwell reconnecting historical water management with public assembly.",
    description: "Interfacing between urban Varanasi and its seasonal floodplain, this civic infrastructure project restores an abandoned municipal quarry into a multi-tiered public reservoir and gathering space.",
    design_approach: "Descended via a series of precision Chunar sandstone platforms, the project allows residents to engage directly with rising and receding water tables across monsoon seasons.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      photography: "Ashish Sahi",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBJnE3aH3vQUUngGqLVStjYKm1HX_fiHlEICqGhMomFd2BjVWEV4tXjhHqDiFQjOKMR2SbG90OWbvW9U2V3kHO0xyJaAedtnGb5n8LAPrGBDO0CszapkwUhbqqZkwsdLdMNqPMlARO2yjR-ylAfe6URpa6BOphcixDcfBsAH9Jldwe_bLemNS1ULc-3TvAvnq4t6XuSv2_r-vTiC7mMGWG0Cu7Kd7CpmlXoDkQXchS",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBJnE3aH3vQUUngGqLVStjYKm1HX_fiHlEICqGhMomFd2BjVWEV4tXjhHqDiFQjOKMR2SbG90OWbvW9U2V3kHO0xyJaAedtnGb5n8LAPrGBDO0CszapkwUhbqqZkwsdLdMNqPMlARO2yjR-ylAfe6URpa6BOphcixDcfBsAH9Jldwe_bLemNS1ULc-3TvAvnq4t6XuSv2_r-vTiC7mMGWG0Cu7Kd7CpmlXoDkQXchS",
        title: "The Stepped Reservoir at Low Water",
        caption: "Geometric tiers in weathered yellow Chunar sandstone creating an amphitheater of contemplative stillness.",
      },
    ],
    sort_order: 5,
    is_published: true,
  },
  {
    id: "the-misty-ridge-house",
    title: "The Misty Ridge House",
    slug: "the-misty-ridge-house",
    location: "Kodaikanal, Tamil Nadu",
    project_type: "Residential",
    year: 2021,
    area: "720 sq.m",
    short_description: "A cantilevered timber and slate pavilion anchored into the high-altitude cloud forests of the Western Ghats.",
    description: "Perched along an escarpment overlooking the Palani Hills, the Misty Ridge House floats gently above ancient moss beds. Heavy granite cyclopean foundation piers support an engineered cross-laminated timber superstructure.",
    design_approach: "Large operable timber shutters allow the interior living spaces to dissolve completely into the shifting cloud mist, celebrating atmospheric ephemerality.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      photography: "Studio ArqNTH",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMsJArPjgLzQNnn6d6mthQ4kswZ2y8N_pSLBKDsGlbsvAEBSjugwPvLwWRzgyHbNNKjIQlc2qVqp9BiHo3Dmn__bnBD0cqv9GOBqOcZnHZsua0H9U6YFkhlrP34RJ1Hpf1vP4hfnKoiF_HvgUKO9lj2-qZon_SLPlfQ8lqwI_E_yxM7TDsjgvTiZPekf2uytrgwSjUEVCa5IGoJDindhHvPV9FEEj2X_2j3tFpsPVL",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMsJArPjgLzQNnn6d6mthQ4kswZ2y8N_pSLBKDsGlbsvAEBSjugwPvLwWRzgyHbNNKjIQlc2qVqp9BiHo3Dmn__bnBD0cqv9GOBqOcZnHZsua0H9U6YFkhlrP34RJ1Hpf1vP4hfnKoiF_HvgUKO9lj2-qZon_SLPlfQ8lqwI_E_yxM7TDsjgvTiZPekf2uytrgwSjUEVCa5IGoJDindhHvPV9FEEj2X_2j3tFpsPVL",
        title: "Cantilevered Living Deck Above Valley Floor",
        caption: "Unadorned slate floor slabs meeting hand-rubbed teak mullions at the precipice of the hill forest.",
      },
    ],
    sort_order: 6,
    is_published: true,
  },
  {
    id: "auroville-earth-guild",
    title: "Auroville Earth Guild",
    slug: "auroville-earth-guild",
    location: "Auroville, Puducherry",
    project_type: "Cultural & Workshop",
    year: 2020,
    area: "1,850 sq.m",
    short_description: "An experimental earthen atelier exploring rammed earth vaults, terracotta acoustics, and artisanal lime plasters.",
    description: "Constructed as a research center for bio-climatic construction materials, the Earth Guild serves as a functioning laboratory where local master potters and structural engineers collaborate.",
    design_approach: "Thick rammed-earth walls infused with local red laterite provide high acoustic damping and natural insulation against tropical coastal humidity.",
    credits: {
      principal_architect: "Nitin Nathani, AIA, IIA",
      lead_designer: "Aarohi Tandon, IIA",
      photography: "Studio ArqNTH",
    },
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV7053wgcjQ5NXdp66SbEDnNH5v-umjLjKbcVmXQROfMVTbt4QoN8fuyffJE68ULOHhlSefL_BiUyW4oEsI55a8OBPUcceiVayPw0yelBMHBWQ6vI9YVLABil-RDi9w28WZg6qhWEqcFCoG0kNQssnfoAopfJCsYi7s8ohii_rBhrlbdQzvYRgaLpN8OS1vGSxDmB0LkzQuqnYE023nHkI-a5ZK6wW-gzCmt8KSneC",
    gallery_images: [
      {
        url: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV7053wgcjQ5NXdp66SbEDnNH5v-umjLjKbcVmXQROfMVTbt4QoN8fuyffJE68ULOHhlSefL_BiUyW4oEsI55a8OBPUcceiVayPw0yelBMHBWQ6vI9YVLABil-RDi9w28WZg6qhWEqcFCoG0kNQssnfoAopfJCsYi7s8ohii_rBhrlbdQzvYRgaLpN8OS1vGSxDmB0LkzQuqnYE023nHkI-a5ZK6wW-gzCmt8KSneC",
        title: "Rammed Earth Vault & Shaded Workyard",
        caption: "Layered sedimentary laterite bands expressing the geologic chronology of the Tamil Nadu soil bed.",
      },
    ],
    sort_order: 7,
    is_published: true,
  },
];

export const INITIAL_NEWS: NewsArticle[] = [
  {
    id: "venice-biennale-basalt",
    title: "The Tectonics of Indian Basalt: Reflections on the 2024 Venice Architecture Biennale Exhibition.",
    slug: "the-tectonics-of-indian-basalt-venice-biennale",
    citation_ref: "Archival Ref. VE-24-09",
    category: "Biennale Monograph",
    read_time: "08 Min Read",
    published_at: "September 2024",
    summary: "An essay exploring the dialogue between ancient volcanic basalt formations in the Deccan Traps and the contemporary discipline of monolithic concrete casting presented at the 18th International Architecture Exhibition.",
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAMsJArPjgLzQNnn6d6mthQ4kswZ2y8N_pSLBKDsGlbsvAEBSjugwPvLwWRzgyHbNNKjIQlc2qVqp9BiHo3Dmn__bnBD0cqv9GOBqOcZnHZsua0H9U6YFkhlrP34RJ1Hpf1vP4hfnKoiF_HvgUKO9lj2-qZon_SLPlfQ8lqwI_E_yxM7TDsjgvTiZPekf2uytrgwSjUEVCa5IGoJDindhHvPV9FEEj2X_2j3tFpsPVL",
    content: `Architecture in the subcontinent has historically been an act of carving into geologic reality rather than superimposing temporary armatures. When ArqNTH Designs was invited to curate an installation for the 2024 Venice Biennale within the Arsenale, our immediate conviction was to strip away all digital simulation, synthetic plastics, and marketing displays.

Instead, we shipped four monolithic 3.2-ton blocks of quarried Deccan trap basalt from the outskirts of Pune to the Venetian lagoon.

### The Geologic Horizon
The Deccan Traps constitute one of the largest volcanic provinces on Earth, laid down sixty-six million years ago during massive flood basalt eruptions. To build with this stone is to engage with deep time. In our residential and institutional works across Delhi, Maharashtra, and Rajasthan, basalt is not treated as a thin ornamental veneer clipped onto lightweight steel studs. It is laid down in structural courses of 400mm thickness.

### Tectonic Silence vs. Commercial Noise
In an era dominated by transient, screen-rendered architectural novelties, our practice seeks quietude. A building must retain its spatial authority when stripped of artificial lighting, HVAC equipment, and interior furniture. The massing must speak through shadow, thermal lag, and tactile resistance.

The pavilion in Venice juxtaposed these raw volcanic boulders against razor-thin sheets of cold-rolled steel and lime-stabilized earth mortar, demonstrating that low-carbon vernacular methodologies possess an uncompromising, monumental modern aesthetic.`,
    is_featured: true,
    is_published: true,
  },
  {
    id: "aga-khan-award-stepwell",
    title: "Aga Khan Award for Architecture 2024 Nomination for The Stepwell Library",
    slug: "aga-khan-award-nomination-stepwell-library",
    citation_ref: "AKAA / 2024-NOM-042",
    category: "Award & Recognition",
    read_time: "03 Min Read",
    published_at: "June 2024",
    summary: "The studio's community-driven hydraulic restoration and public library project in Varanasi has been selected for the prestigious Aga Khan Award cycle.",
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCBJnE3aH3vQUUngGqLVStjYKm1HX_fiHlEICqGhMomFd2BjVWEV4tXjhHqDiFQjOKMR2SbG90OWbvW9U2V3kHO0xyJaAedtnGb5n8LAPrGBDO0CszapkwUhbqqZkwsdLdMNqPMlARO2yjR-ylAfe6URpa6BOphcixDcfBsAH9Jldwe_bLemNS1ULc-3TvAvnq4t6XuSv2_r-vTiC7mMGWG0Cu7Kd7CpmlXoDkQXchS",
    content: `We are deeply honored to announce that our Ghat Stepwell & Library project in Varanasi has been shortlisted for the 2024 Aga Khan Award for Architecture.

Reclaiming a neglected rainwater retention basin in the old city, the project functions simultaneously as a decentralized water recharge reservoir during the monsoons and a tiered public reading sanctuary during dry winter months. The international jury commended the design for its dignified structural continuity with historic ghat engineering and its zero-energy natural cooling performance.`,
    is_featured: false,
    is_published: true,
  },
  {
    id: "monograph-release-tectonic-silence",
    title: "Monograph Release: ‘Tectonic Silence: Ten Years of ArqNTH Designs’",
    slug: "monograph-release-tectonic-silence",
    citation_ref: "ISBN 978-3-03860-312-4",
    category: "Publication",
    read_time: "05 Min Read",
    published_at: "March 2024",
    summary: "Published by Park Books (Zürich), this 320-page monograph documents sixteen realized works, unbuilt competitions, and material research dossiers spanning 2014–2024.",
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAV7053wgcjQ5NXdp66SbEDnNH5v-umjLjKbcVmXQROfMVTbt4QoN8fuyffJE68ULOHhlSefL_BiUyW4oEsI55a8OBPUcceiVayPw0yelBMHBWQ6vI9YVLABil-RDi9w28WZg6qhWEqcFCoG0kNQssnfoAopfJCsYi7s8ohii_rBhrlbdQzvYRgaLpN8OS1vGSxDmB0LkzQuqnYE023nHkI-a5ZK6wW-gzCmt8KSneC",
    content: `‘Tectonic Silence’ brings together ten years of architectural investigation across the Indian subcontinent. Featuring photographic essays by Ashish Sahi, analytical structural drawings, and essays by architectural theorist K. R. Ramanujan, the monograph examines our studio's continuous dialogue between heavy masonry traditions and contemporary spatial austerity.

Available in select architectural bookshops globally and directly through our atelier.`,
    is_featured: false,
    is_published: true,
  },
  {
    id: "eth-zurich-lecture",
    title: "Guest Lecture Series at ETH Zürich by Principal Architect Nitin Nathani",
    slug: "eth-zurich-guest-lecture-nitin-nathani",
    citation_ref: "ETH-D-ARCH-2024",
    category: "Academic Lecture",
    read_time: "45 Min Audio / Text",
    published_at: "January 2024",
    summary: "Principal Nitin Nathani addressed the Department of Architecture (D-ARCH) at ETH Zürich on ‘The Heavy Horizon: Passive Geothermal Architecture in the Global South’.",
    cover_image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBnPgHjAAW0m5dr8OEeLUmYhrhZwJHHRChliZzPjtD0I3Q5GCbE8ZRdqi9HPTGgiKwZQKDtYYkTo8jQW4-L1cThrq_rli7rcXvRTfnzkFXYAEvvj9EKU2WnR_cbA34CJszykIBJdwA8hdOPeX3gz65nIwTe-i_7eLPe6Drwg4W7_vuxF7fSHwZym0UA9_2_uZtVCVAhz4_S_rNLO5Bg9raNsIP6RHY-Ye-65McKaOXq",
    content: `In this keynote lecture delivered at the ONA campus in Zürich-Oerlikon, Nitin Nathani dissected ArqNTH's methodologies of integrating post-tensioned fly-ash concrete with subterranean heat exchanges.

The recording and accompanying transcript discuss how ancient water management typologies like the baoli (stepwell) and haveli courtyards provide vital structural templates for resilient urban infrastructure in the face of accelerating climate disruption.`,
    is_featured: false,
    is_published: true,
  },
];

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: "nitin-nathani",
    name: "Nitin Nathani",
    role: "Founding Partner & Principal Architect",
    credentials: "AIA, IIA, M.Arch (Cornell University)",
    biography: "Nitin guides the conceptual trajectory and tectonic philosophy of ArqNTH Designs. With over two decades of architectural research across South Asia and Europe, his work centers on radical spatial minimalism, raw material provenance, and climate-induced tectonic massing.",
    image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCquTqjMTkMojcpluJbF0n_8MKKLyhb0_NAOo5hchJShJzVO1dcuqUah3Z5MQdz7DuN_FKOXXDloYQ48tMzM3lb_Zm1eIhU2Jo19xySXkqei6ehUoGbTLOgeLf67u1fN0sMV0gcDdwHhX-SntUGT2IQHalEuhRa3luCinlerrVQ9kmV8HOBml30BrkvNWzfB5ckN4AOjG6opbktrfkAkhjUXvGxdUr9AL0EEEqE5e-9",
    sort_order: 1,
    is_published: true,
  },
  {
    id: "aarohi-tandon",
    name: "Aarohi Tandon",
    role: "Founding Partner & Technical Director",
    credentials: "IIA, B.Arch (CEPT Ahmedabad)",
    biography: "Aarohi directs technical execution, structural engineering coordination, and material fabrication across all atelier commissions. Trained at CEPT Ahmedabad, she combines rigorous detailing with deep knowledge of traditional Indian stonecraft, joinery, and sustainable lime chemistry.",
    image_url: "https://lh3.googleusercontent.com/aida-public/AB6AXuCtYwf7YnILbO5j28s_fK2GQ9Ah5LG65jIptTrDLcS0_N8JAKq8FGZIL-jumx76KaQeezAru1MThvzv-QGX1QIdu5Vn5-QIUjv9a6zoEvxaKxkApMZuxvQIrv8XaAmBkHdpivX_HbPc0M5O5I4bpUETcCZSx0WhuE9K0dLHf2L7vKI4ObTxu6xUgxwy72RfruBd2AEjvw398s9DzvOEFYnnoUEG_HjjLUF6b-UcSM62",
    sort_order: 2,
    is_published: true,
  },
];

export const INITIAL_CAREERS: CareerOpening[] = [
  {
    id: "senior-project-architect",
    title: "Senior Project Architect",
    location: "New Delhi Atelier",
    department: "Design & Construction Administration",
    commitment: "Full-Time Resident",
    description: "Seeking a licensed architect with 6–9 years of documented experience overseeing complex monolithic concrete, stone masonry, and high-end residential commissions from inception through site execution.",
    application_instructions: "Submit an email to careers@arqnth.com titled 'Application: Senior Project Architect — [Your Name]'. Attach a curated PDF portfolio (max 15MB) emphasizing technical construction drawings, joinery details, and completed built works.",
    responsibilities: [
      "Lead coordination between structural, MEP, and landscape consultant teams.",
      "Direct site supervision and strict quality control on cast-in-place concrete pours and stonework.",
      "Mentor junior architects and intern draftsmen within the studio atelier.",
    ],
    qualifications: [
      "B.Arch or M.Arch with Council of Architecture (COA) registration.",
      "Proficiency in AutoCAD, Rhino, Revit, and physical prototyping.",
      "Demonstrated experience in high-end bespoke detailing and client liaison.",
    ],
    is_open: true,
  },
  {
    id: "architectural-intern",
    title: "Architectural Intern / Physical Model Maker",
    location: "New Delhi Atelier",
    department: "Design Research & Model Shop",
    commitment: "6-Month Full-Time Internship",
    description: "We are seeking an inquisitive architecture student or recent graduate with exceptional physical craftsmanship skills for wood, plaster, and concrete model casting in our studio workshop.",
    application_instructions: "Send portfolio and resume demonstrating physical model craftsmanship, hand sketches, and structural drawing comprehension to careers@arqnth.com.",
    responsibilities: [
      "Fabricate spatial study models at scales 1:200, 1:50, and 1:10 using basswood, cast plaster, and concrete.",
      "Support design teams with 3D modeling and diagrammatic presentation plates.",
      "Maintain the physical material archive and specimen register.",
    ],
    qualifications: [
      "Currently enrolled in or recently graduated from an accredited architecture program.",
      "Dexterity in wood joinery, laser cutting, casting, and workshop safety.",
    ],
    is_open: true,
  },
  {
    id: "computational-designer",
    title: "Computational Designer & Façade Specialist",
    location: "Bengaluru Workshop / Remote Hybrid",
    department: "Computational Geometry & Thermal Modeling",
    commitment: "Full-Time",
    description: "Looking for a computational specialist to lead parametric modeling of climate-responsive terracotta screens, aerodynamic air-flow studies, and digital fabrication file preparation.",
    application_instructions: "Submit algorithmic script repositories, sample parametric studies, and CV to careers@arqnth.com.",
    responsibilities: [
      "Develop parametric algorithms for jali porosity and solar shading optimization.",
      "Perform microclimate fluid dynamic simulations for passive ventilation corridors.",
      "Liaise with robotic milling and waterjet fabrication partners.",
    ],
    qualifications: [
      "Advanced fluency in Rhino, Grasshopper, Kangaroo, and Ladybug Tools.",
      "Degree in Architecture or Computational Design.",
    ],
    is_open: true,
  },
];

