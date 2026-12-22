import { Project, NewsArticle, TeamMember, CareerOpening } from "@/types";

export const INITIAL_PROJECTS: Project[] = [
  {
    id: "sunken-court",
    title: "Haveli of the Sunken Court",
    slug: "sunken-court",
    location: "Jodhpur, Rajasthan",
    project_type: "Heritage Adaptation",
    year: 2024,
    area: "1,450 sq.m",
    short_description:
      "Subterranean stone sanctuaries carved to capture desert breezes and harness passive geothermal cooling through perforated sandstone screens.",
    description:
      "Haveli of the Sunken Court reinterprets traditional Marwari courtyard typology by carving living volumes four meters into the desert bedrock. Perforated Dholpur sandstone screens filter harsh afternoon glare into dappled stillness while channeling prevailing winds across a central sunken water court.",
    design_approach:
      "Organized around a stepped subterranean impluvium that acts as a diurnal thermal sink, thick lime-plastered stone walls temper extreme desert temperature swings without mechanical cooling.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      structural_engineer: "Er. Vikramaditya Shah & Partners",
      landscape_collaborator: "Studio Vana",
      photography: "Studio ArqNTH",
    },
    cover_image: "/images/arqnth-render-2.jpg",
    gallery_images: [
      {
        url: "/images/arqnth-render-2.jpg",
        title: "Plate 01: Vaulted Brick & Sandstone Courtyard",
        caption: "Layered masonry arch gateways framing geometric paved plazas and shaded timber pergolas.",
        specimen_ref: "REF: SC-01-COURT",
      },
      {
        url: "/images/arqnth-render-1.jpg",
        title: "Plate 02: Stepped Terrace Plinth",
        caption: "Monumental stone steps descending toward the contemplative water basin.",
        specimen_ref: "REF: SC-02-PLINTH",
      },
      {
        url: "/images/arqnth-render-4.jpg",
        title: "Plate 03: Interior Stone Colonnade",
        caption: "Filtered daylight washing across sculpted stone piers and timber joinery.",
        specimen_ref: "REF: SC-03-HALL",
      },
    ],
    additional_content: {
      concept_title: "Passive Desert Geothermal Cooling",
      concept_text:
        "Sinking primary living galleries beneath the desert datum plane stabilizes interior temperatures year-round while preserving complete acoustic serenity.",
      massing_heading: "Material & Craft Assembly",
      massing_text:
        "Hand-dressed Dholpur sandstone, slaked lime plaster, and cast bronze pivots assembled with regional stone artisans.",
      materials: [
        {
          name: "Dholpur Sandstone",
          origin: "Rajasthan Quarry",
          finish: "Hand-chiselled & Honed",
          spec: "Load-bearing masonry walls and perforated jali screens.",
        },
        {
          name: "Hydraulic Lime Plaster",
          origin: "Jodhpur Craft Guild",
          finish: "Burnished Araish",
          spec: "Breathable interior thermal finish.",
        },
        {
          name: "Cast Architectural Bronze",
          origin: "Alwar Foundry",
          finish: "Hand-waxed Patina",
          spec: "Custom pivot hardware and rainwater spouts.",
        },
      ],
    },
    sort_order: 1,
    is_published: true,
  },
  {
    id: "monolith-house",
    title: "The Monolith House",
    slug: "monolith-house",
    location: "Ahmedabad, Gujarat",
    project_type: "Brutalist Sanctuary",
    year: 2023,
    area: "820 sq.m",
    short_description:
      "Cast-in-place pigmented concrete volumes balancing massive tectonic weight against sharp apertures of meditative light and interior reflection pools.",
    description:
      "The Monolith House emerges as a calm tectonic massing sculpted to inhabit intense western sunlight. Heavy board-marked concrete walls are punctured by deep recessed apertures and tranquil reflection courts, cultivating silence, shadow, and thermal stability.",
    design_approach:
      "Thick insulated concrete and terracotta-toned cladding shield private living rooms from solar gain while framing calibrated views of sky courts and roofscape gardens.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      structural_engineer: "Er. Vikramaditya Shah & Partners",
      landscape_collaborator: "Studio Vana",
      photography: "Studio ArqNTH",
    },
    cover_image: "/images/arqnth-render-3.jpg",
    gallery_images: [
      {
        url: "/images/arqnth-render-3.jpg",
        title: "Plate 01: Monograph Tower & Terracotta Massing",
        caption: "Aerial perspective of articulated precast and terracotta elevations with integrated solar roofscape.",
        specimen_ref: "REF: MH-01-ELEV",
      },
      {
        url: "/images/arqnth-render-4.jpg",
        title: "Plate 02: Travertine & Concrete Atrium",
        caption: "Double-height interior gallery bathed in diffused overhead daylight.",
        specimen_ref: "REF: MH-02-ATRIUM",
      },
      {
        url: "/images/arqnth-render-5.jpg",
        title: "Plate 03: Courtyard Shadow Study",
        caption: "Deep structural reveals tempering afternoon light across raw stone surfaces.",
        specimen_ref: "REF: MH-03-SHADOW",
      },
    ],
    additional_content: {
      concept_title: "Tectonic Weight & Calibrated Light",
      concept_text:
        "Every aperture is conceived as a deep structural threshold rather than a flat window, sculpting light across raw concrete and teak.",
      materials: [
        {
          name: "Board-marked Concrete",
          origin: "Site Batch Plant, Ahmedabad",
          finish: "Pine Formwork Grain",
          spec: "Monolithic structural walls and cantilevered overhangs.",
        },
        {
          name: "Reclaimed Teak",
          origin: "Central India",
          finish: "Cold-Pressed Linseed Oil",
          spec: "Custom louvers and oversized pivot doors.",
        },
      ],
    },
    sort_order: 2,
    is_published: true,
  },
  {
    id: "vayu-pavilion",
    title: "Vayu Waterfront Pavilion",
    slug: "vayu-pavilion",
    location: "Pushkar, Rajasthan",
    project_type: "Public Infrastructure",
    year: 2024,
    area: "2,800 sq.m",
    short_description:
      "Stepped granite platforms extending outward into the water, framing sunset reflections and public gatherings along the lake edge.",
    description:
      "Vayu Waterfront Pavilion reconnects civic life with the water edge through a sweeping stepped amphitheater and monumental promenade. Broad granite terraces invite evening gatherings, performances, and quiet contemplation overlooking the harbor.",
    design_approach:
      "Tiered stone platforms step gently into the water basin, accommodating seasonal water-level fluctuations while creating shaded alcoves and wind-cooled public plazas.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      structural_engineer: "Er. Vikramaditya Shah & Partners",
      photography: "Studio ArqNTH",
    },
    cover_image: "/images/arqnth-render-1.jpg",
    gallery_images: [
      {
        url: "/images/arqnth-render-1.jpg",
        title: "Plate 01: Waterfront Promenade & Amphitheater",
        caption: "Stepped civic amphitheater and circular harbor plaza framing waterfront views.",
        specimen_ref: "REF: VP-01-PLAZA",
      },
      {
        url: "/images/arqnth-render-2.jpg",
        title: "Plate 02: Garden Threshold",
        caption: "Shaded brick and stone walkways linking the waterfront to urban gardens.",
        specimen_ref: "REF: VP-02-GARDEN",
      },
    ],
    sort_order: 3,
    is_published: true,
  },
  {
    id: "nalanda-center",
    title: "Nalanda Atrium & Humanities",
    slug: "nalanda-center",
    location: "Rajgir, Bihar",
    project_type: "Civic & Educational",
    year: 2022,
    area: "4,600 sq.m",
    short_description:
      "A grand light-flooded multi-level colonnade sculptured with fluted travertine pillars, celebrating acoustic clarity and spatial contemplation.",
    description:
      "Situated in the historic scholarly region of Rajgir, the Nalanda Atrium & Humanities center brings together lecture halls, research archives, and a soaring travertine grand atrium. Cantilevered glass meeting mezzanines float effortlessly between monumental stone columns.",
    design_approach:
      "Acoustic white oak baffling and high-thermal-mass travertine piers establish calm, glare-free study environments naturally ventilated across all seasons.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Studio ArqNTH",
    },
    cover_image: "/images/arqnth-render-4.jpg",
    gallery_images: [
      {
        url: "/images/arqnth-render-4.jpg",
        title: "Plate 01: Travertine Grand Atrium",
        caption: "Soaring travertine columns, cantilevered mezzanine, and halo luminaires.",
        specimen_ref: "REF: NC-01-ATRIUM",
      },
      {
        url: "/images/arqnth-render-3.jpg",
        title: "Plate 02: Campus Massing",
        caption: "Contextual brick and precast academic blocks with solar roof array.",
        specimen_ref: "REF: NC-02-CAMPUS",
      },
    ],
    sort_order: 4,
    is_published: true,
  },
  {
    id: "quiet-inscription",
    title: "Terrace of Quiet Inscription",
    slug: "quiet-inscription",
    location: "Varanasi, Uttar Pradesh",
    project_type: "Sacred & Contemplative",
    year: 2023,
    area: "1,120 sq.m",
    short_description:
      "Layered basalt terraces responding to seasonal river levels, quiet courtyards woven between historical stone alleyways.",
    description:
      "Woven into the dense historic fabric of Varanasi, the Terrace of Quiet Inscription creates a sequence of serene basalt platforms, weathered copper thresholds, and contemplative inner courts that rise calmly above the bustle of surrounding lanes.",
    design_approach:
      "Hand-chiseled black basalt and slate surfaces absorb glare and anchor the structure against annual monsoon floods.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Studio ArqNTH",
    },
    cover_image: "/images/arqnth-render-5.jpg",
    gallery_images: [
      {
        url: "/images/arqnth-render-5.jpg",
        title: "Plate 01: Basalt Terraces & Contemplative Court",
        caption: "Stepped stone planes responding to light and river geometry.",
        specimen_ref: "REF: QI-01-TERRACE",
      },
      {
        url: "/images/arqnth-render-6.jpg",
        title: "Plate 02: Lower Stone Cloister",
        caption: "Quiet shaded threshold overlooking the water edge.",
        specimen_ref: "REF: QI-02-CLOISTER",
      },
    ],
    sort_order: 5,
    is_published: true,
  },
  {
    id: "ghat-stepwell",
    title: "Ghat Stepwell & Eco-Reserve",
    slug: "ghat-stepwell",
    location: "Maheshwar, Madhya Pradesh",
    project_type: "Water Conservation & Culture",
    year: 2024,
    area: "3,400 sq.m",
    short_description:
      "A contemporary reinvention of traditional baoli stepwells, intertwining rainwater harvesting with public cultural terraces.",
    description:
      "Ghat Stepwell & Eco-Reserve transforms an eroded watershed basin into an active ecological reservoir and public amphitheater. Hydraulic lime masonry and permeable terracotta paving recharge groundwater aquifers while hosting seasonal cultural gatherings.",
    design_approach:
      "Precision sandstone tiers descend toward a central catchment cistern, allowing residents to experience changing water levels across seasons.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Studio ArqNTH",
    },
    cover_image: "/images/arqnth-render-6.jpg",
    gallery_images: [
      {
        url: "/images/arqnth-render-6.jpg",
        title: "Plate 01: Stepwell Basin & Terraces",
        caption: "Contemporary baoli geometry carved into local sandstone and terracotta.",
        specimen_ref: "REF: GS-01-BASIN",
      },
      {
        url: "/images/arqnth-render-1.jpg",
        title: "Plate 02: Civic Water Promenade",
        caption: "Public gathering steps framing the central reservoir.",
        specimen_ref: "REF: GS-02-PROMENADE",
      },
    ],
    sort_order: 6,
    is_published: true,
  },
  {
    id: "deccan-courtyard",
    title: "Deccan Courtyard Residence",
    slug: "deccan-courtyard",
    location: "Pune, Maharashtra",
    project_type: "Private Residential",
    year: 2024,
    area: "960 sq.m",
    short_description:
      "A contemporary courtyard pavilion framed in raw concrete and warm timber, opening onto monsoon-fed landscape terraces.",
    description:
      "Deccan Courtyard Residence organizes living spaces around a tranquil planted court, using deep cantilevered eaves and cross-ventilated galleries to temper the seasonal climate of Pune.",
    design_approach:
      "Monolithic concrete planes anchor the residence into the basalt slope while timber screens soften daylight across the interior.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Unsplash Archive",
    },
    cover_image: "https://images.unsplash.com/photo-1747548007151-3de170657400?q=85&w=1600&auto=format&fit=crop",
    gallery_images: [
      {
        url: "https://images.unsplash.com/photo-1747548007151-3de170657400?q=85&w=1600&auto=format&fit=crop",
        title: "Plate 01: Courtyard Pavilion",
        caption: "Minimalist concrete and timber facade framing the central garden.",
        specimen_ref: "REF: DC-01-COURT",
      },
    ],
    sort_order: 7,
    is_published: true,
  },
  {
    id: "sahyadri-pavilion",
    title: "Sahyadri Ridge Pavilion",
    slug: "sahyadri-pavilion",
    location: "Lonavala, Maharashtra",
    project_type: "Hospitality & Retreat",
    year: 2023,
    area: "1,850 sq.m",
    short_description:
      "Cantilevered living planes poised above forested valley contours, balancing deep overhangs with expansive glazing.",
    description:
      "Sahyadri Ridge Pavilion hovers lightly above the Western Ghats escarpment, framing panoramic mist-filled valleys through floor-to-ceiling apertures.",
    design_approach:
      "Horizontal concrete slabs extend outward to shelter terraces from heavy monsoon rains while maximizing natural daylight.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Unsplash Archive",
    },
    cover_image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1600&auto=format&fit=crop",
    gallery_images: [
      {
        url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=85&w=1600&auto=format&fit=crop",
        title: "Plate 01: Valley Overhang",
        caption: "Cantilevered pavilion volume overlooking the landscaped pool deck.",
        specimen_ref: "REF: SR-01-RIDGE",
      },
    ],
    sort_order: 8,
    is_published: true,
  },
  {
    id: "kaveri-conservatory",
    title: "Kaveri Cultural Conservatory",
    slug: "kaveri-conservatory",
    location: "Mysuru, Karnataka",
    project_type: "Civic & Cultural",
    year: 2024,
    area: "3,100 sq.m",
    short_description:
      "Interlocking gallery volumes and shaded colonnades designed for craft exhibitions, chamber music, and public gathering.",
    description:
      "Kaveri Cultural Conservatory weaves contemporary exhibition halls with open-air performance courts, celebrating regional craft traditions and civic exchange.",
    design_approach:
      "Double-height clerestory galleries bring diffused northern light into flexible exhibition spaces.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Unsplash Archive",
    },
    cover_image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1600&auto=format&fit=crop",
    gallery_images: [
      {
        url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=85&w=1600&auto=format&fit=crop",
        title: "Plate 01: Exhibition Colonnade",
        caption: "Clean architectural lines and seamless indoor-outdoor thresholds.",
        specimen_ref: "REF: KC-01-GALLERY",
      },
    ],
    sort_order: 9,
    is_published: true,
  },
  {
    id: "banyan-civic-tower",
    title: "Banyan Civic & Research Tower",
    slug: "banyan-civic-tower",
    location: "Bengaluru, Karnataka",
    project_type: "Institutional & Urban",
    year: 2025,
    area: "6,400 sq.m",
    short_description:
      "A vertical research commons with recessed sky-courts and high-performance solar shading fins.",
    description:
      "Banyan Civic & Research Tower reimagines the urban workplace as a stacked series of shaded botanical terraces and collaborative research studios.",
    design_approach:
      "Precision structural glazing paired with deep vertical mullions reduces solar heat gain while maintaining crisp urban presence.",
    credits: {
      principal_architect: "Nirupam Kadam",
      lead_designer: "ArqNTH Studio Team",
      photography: "Unsplash Archive",
    },
    cover_image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1600&auto=format&fit=crop",
    gallery_images: [
      {
        url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=85&w=1600&auto=format&fit=crop",
        title: "Plate 01: Facade Geometry",
        caption: "Precision structural grid and rhythmic glass-and-metal envelope.",
        specimen_ref: "REF: BC-01-TOWER",
      },
    ],
    sort_order: 10,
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

