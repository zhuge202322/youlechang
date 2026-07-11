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
  { slug:"soft-foam-toddler-zone", code:"SF-TOD-01", name:"Soft Foam Toddler Zone", category:"Soft Play", age:"0–3 Years", venue:"Daycare & Toddler Center", size:"Medium", featured:true, image:"/images/product-soft-toddler.webp", description:"For toddlers aged 0–3, fully soft padded facilities including rocking horses, mini ball pits and rainbow foam steps." },
  { slug:"inflatable-obstacle-course", code:"SF-INF-02", name:"Inflatable Obstacle Course", category:"Inflatable Play", age:"4+ Years", venue:"Party & Event Venue", size:"Large", image:"/images/product-inflatable-obstacle.webp", description:"Inflatable physical challenge set with tunnels, climbing walls, swing rings and hurdles." },
  { slug:"gym-sports-training-area", code:"SF-GYM-03", name:"Gym Sports Training Area", category:"Sports Training", age:"6+ Years", venue:"Gym & Sports Center", size:"Large", image:"/images/product-gym-training.webp", description:"Professional fitness equipment: trampolines, climbing frames, agility ladders, basketball hoops and punching bags." },
  { slug:"indoor-ball-pit-playground", code:"SF-BALL-04", name:"Indoor Ball Pit Playground", category:"Indoor Playground", age:"3–12 Years", venue:"Indoor Play Center", size:"Large", image:"/images/product-ball-pit.webp", description:"Multi-level indoor play structure with multiple slides, large ball pits and rope climbing nets." },
  { slug:"water-inflatable-play-park", code:"SF-WATER-05", name:"Water Inflatable Play Park", category:"Water Play", age:"4+ Years", venue:"Water Park & Resort", size:"Large", image:"/images/product-water-park.webp", description:"Outdoor water play gear: inflatable pools, water slides, floating trampolines and water toys." },
  { slug:"wooden-outdoor-adventure-fort", code:"SF-OUT-06", name:"Wooden Outdoor Adventure Fort", category:"Outdoor Playground", age:"5–14 Years", venue:"Outdoor Park & Resort", size:"Large", image:"/images/product-outdoor-fort.webp", description:"Outdoor wooden & metal play complex with spiral slides, cave tunnels and high rope nets." },
];

export const projects = [
 { city:"Dubai", country:"United Arab Emirates", type:"Luxury Family Entertainment Center", area:"2,400 m²", image:"/images/project-dubai.webp"},
 { city:"London", country:"United Kingdom", type:"Urban Adventure Playground", area:"1,800 m²", image:"/images/project-london.webp"},
 { city:"Singapore", country:"Singapore", type:"Trampoline & Ninja Arena", area:"1,600 m²", image:"/images/project-singapore.webp"},
 { city:"Orlando", country:"United States", type:"Immersive Theme Park Zone", area:"3,200 m²", image:"/images/project-orlando.webp"}
];
