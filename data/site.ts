export const contact = {
  company: "SafeFun Amusement Equipment (Wenzhou) Co., LTD.",
  shortName: "SafeFun",
  address: "Qiaotou Town, Yongjia County, Wenzhou City, Zhejiang Province, China",
  person: "Alicia Huang",
  email: "Info@safefun.com.cn",
  phone: "+86 18875804823",
};

export type Product = {
  slug: string;
  code: string;
  name: string;
  category: string;
  age: string;
  venue: string;
  size: string;
  image: string;
  description: string;
  featured?: boolean;
};

export const products: Product[] = [
  { slug:"ocean-adventure", code:"SF-OCEAN-01", name:"Ocean Adventure Play System", category:"Indoor Playground", age:"3–12 Years", venue:"Family Entertainment Center", size:"Large", featured:true, image:"/images/product-ocean.webp", description:"A vibrant multi-level play system engineered for busy commercial venues." },
  { slug:"mega-jungle", code:"SF-JNG-4002", name:"Mega Jungle Adventure Soft Play", category:"Indoor Playground", age:"3–12 Years", venue:"Shopping Mall", size:"Large", image:"/images/product-jungle.webp", description:"An immersive jungle world with slides, obstacles and a high-capacity ball pool." },
  { slug:"neon-trampoline", code:"SF-JUMP-08", name:"Neon Trampoline Arena", category:"Trampoline Park", age:"6+ Years", venue:"Sports Center", size:"Large", image:"/images/product-trampoline.webp", description:"High-energy connected trampoline zones with commercial-grade safety padding." },
  { slug:"pastel-toddler", code:"SF-TOD-16", name:"Pastel Toddler Discovery Zone", category:"Toddler Play", age:"1–5 Years", venue:"Daycare & Preschool", size:"Medium", image:"/images/product-toddler.webp", description:"A calm, sensory-rich soft play environment designed for early development." },
  { slug:"ninja-course", code:"SF-NINJA-12", name:"Pro Ninja Challenge Course", category:"Ninja Course", age:"8+ Years", venue:"Adventure Hub", size:"Large", image:"/images/product-ninja.webp", description:"A configurable obstacle course for competitive play and repeat visits." },
  { slug:"woodland-play", code:"SF-WOOD-05", name:"Woodland Soft Play Village", category:"Indoor Playground", age:"2–10 Years", venue:"Resort & Hotel", size:"Medium", image:"/images/product-woodland.webp", description:"Nature-inspired climbing, crawling and imaginative play in a compact footprint." },
];

export const projects = [
 { city:"Dubai", country:"United Arab Emirates", type:"Luxury Family Entertainment Center", area:"2,400 m²", image:"/images/project-dubai.webp"},
 { city:"London", country:"United Kingdom", type:"Urban Adventure Playground", area:"1,800 m²", image:"/images/project-london.webp"},
 { city:"Singapore", country:"Singapore", type:"Trampoline & Ninja Arena", area:"1,600 m²", image:"/images/project-singapore.webp"},
 { city:"Orlando", country:"United States", type:"Immersive Theme Park Zone", area:"3,200 m²", image:"/images/project-orlando.webp"}
];
