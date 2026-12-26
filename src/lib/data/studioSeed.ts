export interface StudioSeedImage {
  image_url: string;
  alt_text: string;
  band: 1 | 2;
  grid_class: string;
  sort_order: number;
  is_published: boolean;
}

export const INITIAL_STUDIO_IMAGES: StudioSeedImage[] = [
  // Band 1
  {
    image_url: "/images/studio/studio-10.jpg",
    alt_text: "ArqNTH Designs — Studio Collaborative Table & Glass Partitions",
    band: 1,
    grid_class: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4",
    sort_order: 1,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-07.jpg",
    alt_text: "ArqNTH Designs — Terracotta Brick Signature Wall",
    band: 1,
    grid_class: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3",
    sort_order: 2,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-11.jpg",
    alt_text: "ArqNTH Designs — Curated Models & Sculptures Display",
    band: 1,
    grid_class: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sort_order: 3,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-02.jpg",
    alt_text: "ArqNTH Designs — Conference & Critique Room",
    band: 1,
    grid_class: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2",
    sort_order: 4,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-03.jpg",
    alt_text: "ArqNTH Designs — Window Counter & Pendant Lighting",
    band: 1,
    grid_class: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3",
    sort_order: 5,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-06.jpg",
    alt_text: "ArqNTH Designs — Glass Partition & Timber Column",
    band: 1,
    grid_class: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
    sort_order: 6,
    is_published: true,
  },
  // Band 2
  {
    image_url: "/images/studio/studio-09.jpg",
    alt_text: "ArqNTH Designs — Studio Meeting Room & Terracotta Wall",
    band: 2,
    grid_class: "md:col-start-1 md:col-span-5 md:row-start-1 md:row-span-4",
    sort_order: 1,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-08.jpg",
    alt_text: "ArqNTH Designs — Architectural Photography Gallery Wall",
    band: 2,
    grid_class: "md:col-start-6 md:col-span-4 md:row-start-1 md:row-span-3",
    sort_order: 2,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-04.jpg",
    alt_text: "ArqNTH Designs — Principal Architect Cabin",
    band: 2,
    grid_class: "md:col-start-10 md:col-span-3 md:row-start-1 md:row-span-3",
    sort_order: 3,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-05.jpg",
    alt_text: "ArqNTH Designs — Principal Desk & City Skyline View",
    band: 2,
    grid_class: "md:col-start-1 md:col-span-5 md:row-start-5 md:row-span-2",
    sort_order: 4,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-01.jpg",
    alt_text: "ArqNTH Designs — Studio Artwork & Planter Detail",
    band: 2,
    grid_class: "md:col-start-6 md:col-span-3 md:row-start-4 md:row-span-3",
    sort_order: 5,
    is_published: true,
  },
  {
    image_url: "/images/studio/studio-12.jpg",
    alt_text: "ArqNTH Designs — Studio Entry & Presentation Screen",
    band: 2,
    grid_class: "md:col-start-9 md:col-span-4 md:row-start-4 md:row-span-3",
    sort_order: 6,
    is_published: true,
  },
];
