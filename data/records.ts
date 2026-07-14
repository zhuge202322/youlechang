import type {
  ArticleRecord,
  ProductRecord,
  ProjectRecord,
} from "./content/types.ts";

export const contact = {
  company: "SafeFun Amusement Equipment (Wenzhou) Co., LTD.",
  shortName: "SafeFun",
  address: "Qiaotou Town, Yongjia County, Wenzhou City, Zhejiang Province, China",
  person: "Alicia Huang",
  email: "Info@safefun.com.cn",
  phone: "+86 18875804823",
} as const;

export const productCategoryRecords = [
  { id: "jumping" },
  { id: "climbing" },
  { id: "crawling" },
  { id: "swinging" },
  { id: "falling" },
  { id: "ball-pool" },
  { id: "balance" },
] as const;

export const productRecords = [
  { slug: "modular-trampoline-play-zone", code: "JMP-001", categoryId: "jumping", image: "/images/products/jumping-01.webp", featured: true },
  { slug: "round-safety-trampoline", code: "JMP-002", categoryId: "jumping", image: "/images/products/jumping-02.webp" },
  { slug: "flower-jumping-platform", code: "JMP-003", categoryId: "jumping", image: "/images/products/jumping-03.webp" },
  { slug: "trampoline-foam-pit", code: "JMP-004", categoryId: "jumping", image: "/images/products/jumping-04.webp" },
  { slug: "adventure-climbing-frame", code: "CLM-001", categoryId: "climbing", image: "/images/products/climbing-01.webp", featured: true },
  { slug: "rock-wall-training-station", code: "CLM-002", categoryId: "climbing", image: "/images/products/climbing-02.webp" },
  { slug: "soft-climbing-platform", code: "CLM-003", categoryId: "climbing", image: "/images/products/climbing-03.webp" },
  { slug: "wooden-triangle-climber", code: "CLM-004", categoryId: "climbing", image: "/images/products/climbing-04.webp" },
  { slug: "transparent-rolling-cylinder", code: "CRW-001", categoryId: "crawling", image: "/images/products/crawling-01.webp", featured: true },
  { slug: "inflatable-crawl-tunnel", code: "CRW-002", categoryId: "crawling", image: "/images/products/crawling-02.webp" },
  { slug: "double-safety-swing", code: "SWG-001", categoryId: "swinging", image: "/images/products/swinging-01.webp", featured: true },
  { slug: "tire-swing", code: "SWG-002", categoryId: "swinging", image: "/images/products/swinging-02.webp" },
  { slug: "unicorn-rocking-rider", code: "SWG-003", categoryId: "swinging", image: "/images/products/swinging-03.webp" },
  { slug: "spiral-tube-slide", code: "FAL-001", categoryId: "falling", image: "/images/products/falling-01.webp", featured: true },
  { slug: "inflatable-slide-course", code: "FAL-002", categoryId: "falling", image: "/images/products/falling-02.webp" },
  { slug: "double-playground-slide", code: "FAL-003", categoryId: "falling", image: "/images/products/falling-03.webp" },
  { slug: "soft-play-slide-set", code: "FAL-004", categoryId: "falling", image: "/images/products/falling-04.webp" },
  { slug: "square-mesh-ball-pool", code: "BPL-001", categoryId: "ball-pool", image: "/images/products/ball-pool-01.webp", featured: true },
  { slug: "padded-rectangle-ball-pool", code: "BPL-002", categoryId: "ball-pool", image: "/images/products/ball-pool-02.webp" },
  { slug: "tunnel-ball-pool", code: "BPL-003", categoryId: "ball-pool", image: "/images/products/ball-pool-03.webp" },
  { slug: "round-pop-up-ball-pool", code: "BPL-004", categoryId: "ball-pool", image: "/images/products/ball-pool-04.webp" },
  { slug: "classic-playground-seesaw", code: "BAL-001", categoryId: "balance", image: "/images/products/balance-01.webp", featured: true },
  { slug: "wooden-balance-beam", code: "BAL-002", categoryId: "balance", image: "/images/products/balance-02.webp" },
  { slug: "arched-balance-bridge", code: "BAL-003", categoryId: "balance", image: "/images/products/balance-03.webp" },
  { slug: "suspended-rope-bridge", code: "BAL-004", categoryId: "balance", image: "/images/products/balance-04.webp" },
  { slug: "zigzag-stepping-beam", code: "BAL-005", categoryId: "balance", image: "/images/products/balance-05.webp" },
] as const satisfies readonly ProductRecord[];

export const solutionRecords = [
  { slug: "soft-foam-toddler-zone", code: "SF-TOD-01", categoryId: "toddler-park", image: "/images/product-soft-toddler.webp", featured: true },
  { slug: "inflatable-obstacle-course", code: "SF-INF-02", categoryId: "inflatable-park", image: "/images/product-inflatable-obstacle.webp" },
  { slug: "gym-sports-training-area", code: "SF-GYM-03", categoryId: "sports-park", image: "/images/product-gym-training.webp" },
  { slug: "indoor-ball-pit-playground", code: "SF-BALL-04", categoryId: "indoor-park", image: "/images/product-ball-pit.webp" },
  { slug: "water-inflatable-play-park", code: "SF-WATER-05", categoryId: "water-park", image: "/images/product-water-park.webp" },
  { slug: "wooden-outdoor-adventure-fort", code: "SF-OUT-06", categoryId: "outdoor-park", image: "/images/product-outdoor-fort.webp" },
] as const satisfies readonly ProductRecord[];

export const projectRecords = [
  { id: "dubai-family-entertainment-center", areaM2: 150, image: "/images/project-dubai.webp" },
  { id: "london-urban-adventure-playground", areaM2: 325, image: "/images/project-london.webp" },
  { id: "singapore-trampoline-ninja-arena", areaM2: 300, image: "/images/project-singapore.webp" },
  { id: "orlando-immersive-theme-park", areaM2: 550, image: "/images/project-orlando.webp" },
] as const satisfies readonly ProjectRecord[];

export const articleRecords = [
  {
    slug: "planning-the-right-play-mix",
    publishedAt: "2026-07-11",
    heroImage: "/images/catalog-play-main.webp",
  },
  {
    slug: "easier-playground-operations",
    publishedAt: "2026-07-08",
    heroImage: "/images/product-ball-pit.webp",
  },
  {
    slug: "from-idea-to-opening-day",
    publishedAt: "2026-07-03",
    heroImage: "/images/project-dubai.webp",
  },
] as const satisfies readonly ArticleRecord[];
