import {
  articleRecords,
  productCategoryRecords,
  productRecords,
  projectRecords,
  solutionRecords,
} from "../records.ts";
import type {
  ArticleContent,
  LocalizedContent,
  ProductContent,
  ProjectContent,
} from "./types.ts";

const productContent = {
  "modular-trampoline-play-zone": {
    name: "Modular Trampoline Play Zone",
    category: "Jumping",
    age: "3+ Years",
    venue: "Trampoline Park & Active Play Center",
    size: "Custom",
    description: "A flexible trampoline cluster designed for energetic jumping, group play and active challenges.",
  },
  "round-safety-trampoline": {
    name: "Round Safety Trampoline",
    category: "Jumping",
    age: "3+ Years",
    venue: "Indoor Play Center & Family Venue",
    size: "Custom",
    description: "An enclosed round trampoline that supports controlled bouncing in compact family play spaces.",
  },
  "flower-jumping-platform": {
    name: "Flower Jumping Platform",
    category: "Jumping",
    age: "3+ Years",
    venue: "Children's Activity Center",
    size: "Custom",
    description: "A playful flower-shaped jumping unit that adds a colorful focal point to active play layouts.",
  },
  "trampoline-foam-pit": {
    name: "Trampoline Foam Pit",
    category: "Jumping",
    age: "3+ Years",
    venue: "Adventure Park & Sports Venue",
    size: "Custom",
    description: "A trampoline and foam-pit combination created for varied jumping routes and soft landings.",
  },
  "adventure-climbing-frame": {
    name: "Adventure Climbing Frame",
    category: "Climbing",
    age: "3+ Years",
    venue: "Adventure Park & Training Venue",
    size: "Custom",
    description: "A multi-activity frame combining ladders, nets and overhead challenges for progressive climbing play.",
  },
  "rock-wall-training-station": {
    name: "Rock Wall Training Station",
    category: "Climbing",
    age: "3+ Years",
    venue: "School, Club & Activity Center",
    size: "Custom",
    description: "A climbing station with wall grips and ladder elements for strength, coordination and confidence.",
  },
  "soft-climbing-platform": {
    name: "Soft Climbing Platform",
    category: "Climbing",
    age: "3+ Years",
    venue: "Toddler Center & Soft Play Zone",
    size: "Custom",
    description: "A padded climbing platform that introduces younger players to elevation, balance and movement.",
  },
  "wooden-triangle-climber": {
    name: "Wooden Triangle Climber",
    category: "Climbing",
    age: "3+ Years",
    venue: "Preschool & Early Learning Center",
    size: "Custom",
    description: "A compact wooden triangle climber for open-ended movement, motor planning and supervised play.",
  },
  "transparent-rolling-cylinder": {
    name: "Transparent Rolling Cylinder",
    category: "Crawling",
    age: "3+ Years",
    venue: "Indoor Play Center & Sensory Zone",
    size: "Custom",
    description: "A transparent rolling and crawling cylinder that encourages spatial awareness and coordinated movement.",
  },
  "inflatable-crawl-tunnel": {
    name: "Inflatable Crawl Tunnel",
    category: "Crawling",
    age: "3+ Years",
    venue: "Party Venue & Soft Play Center",
    size: "Custom",
    description: "A soft inflatable tunnel for crawling routes, obstacle courses and imaginative group activities.",
  },
  "double-safety-swing": {
    name: "Double Safety Swing",
    category: "Swinging",
    age: "3+ Years",
    venue: "Indoor Playground & Family Center",
    size: "Custom",
    description: "A paired swing set with supportive seats for comfortable, repeatable motion play.",
  },
  "tire-swing": {
    name: "Tire Swing",
    category: "Swinging",
    age: "3+ Years",
    venue: "Adventure Park & Activity Center",
    size: "Custom",
    description: "A suspended tire-style swing that brings dynamic balance and social play into compact layouts.",
  },
  "unicorn-rocking-rider": {
    name: "Unicorn Rocking Rider",
    category: "Swinging",
    age: "3+ Years",
    venue: "Toddler Center & Retail Play Area",
    size: "Custom",
    description: "A friendly rocking rider that adds gentle motion and imaginative character to toddler zones.",
  },
  "spiral-tube-slide": {
    name: "Spiral Tube Slide",
    category: "Falling",
    age: "3+ Years",
    venue: "Indoor Playground & Theme Park",
    size: "Custom",
    description: "A spiral enclosed slide that creates a longer, more immersive descent within vertical play structures.",
  },
  "inflatable-slide-course": {
    name: "Inflatable Slide Course",
    category: "Falling",
    age: "3+ Years",
    venue: "Party Venue & Inflatable Park",
    size: "Custom",
    description: "A soft inflatable stair-and-slide course designed for quick circuits and high-throughput play.",
  },
  "double-playground-slide": {
    name: "Double Playground Slide",
    category: "Falling",
    age: "3+ Years",
    venue: "Family Center & School Playground",
    size: "Custom",
    description: "A dual-lane slide that supports side-by-side play and efficient movement through busy venues.",
  },
  "soft-play-slide-set": {
    name: "Soft Play Slide Set",
    category: "Falling",
    age: "3+ Years",
    venue: "Toddler Center & Soft Play Zone",
    size: "Custom",
    description: "A padded slide-and-step set for early movement practice in supervised soft play environments.",
  },
  "square-mesh-ball-pool": {
    name: "Square Mesh Ball Pool",
    category: "Ball Pool",
    age: "3+ Years",
    venue: "Indoor Play Center & Family Venue",
    size: "Custom",
    description: "A square ball pool with visible mesh sides for easy supervision and flexible venue planning.",
  },
  "padded-rectangle-ball-pool": {
    name: "Padded Rectangle Ball Pool",
    category: "Ball Pool",
    age: "3+ Years",
    venue: "Toddler Center & Soft Play Zone",
    size: "Custom",
    description: "A spacious padded ball pool designed for comfortable entry, group play and simple maintenance.",
  },
  "tunnel-ball-pool": {
    name: "Tunnel Ball Pool",
    category: "Ball Pool",
    age: "3+ Years",
    venue: "Indoor Playground & Retail Venue",
    size: "Custom",
    description: "A round ball pool with an integrated tunnel that combines sensory play with crawling activity.",
  },
  "round-pop-up-ball-pool": {
    name: "Round Pop-Up Ball Pool",
    category: "Ball Pool",
    age: "3+ Years",
    venue: "Event Venue & Compact Play Area",
    size: "Custom",
    description: "A compact round ball pool suited to temporary events, small venues and modular play layouts.",
  },
  "classic-playground-seesaw": {
    name: "Classic Playground Seesaw",
    category: "Balance",
    age: "3+ Years",
    venue: "School, Club & Activity Center",
    size: "Custom",
    description: "A classic two-player seesaw that builds timing, cooperation and dynamic balance.",
  },
  "wooden-balance-beam": {
    name: "Wooden Balance Beam",
    category: "Balance",
    age: "3+ Years",
    venue: "School & Children's Activity Center",
    size: "Custom",
    description: "A low wooden beam for measured steps, body control and confidence-building movement games.",
  },
  "arched-balance-bridge": {
    name: "Arched Balance Bridge",
    category: "Balance",
    age: "3+ Years",
    venue: "Indoor Play Center & Training Zone",
    size: "Custom",
    description: "An arched bridge that introduces elevation changes while supporting steady, controlled movement.",
  },
  "suspended-rope-bridge": {
    name: "Suspended Rope Bridge",
    category: "Balance",
    age: "3+ Years",
    venue: "Adventure Park & Obstacle Course",
    size: "Custom",
    description: "A suspended bridge that adds responsive movement and a focused balance challenge to play routes.",
  },
  "zigzag-stepping-beam": {
    name: "Zigzag Stepping Beam",
    category: "Balance",
    age: "3+ Years",
    venue: "School, Club & Family Venue",
    size: "Custom",
    description: "A zigzag stepping path for foot placement, coordination and varied obstacle-course layouts.",
  },
} satisfies Record<(typeof productRecords)[number]["slug"], ProductContent>;

const solutionContent = {
  "soft-foam-toddler-zone": {
    name: "Soft Foam Toddler Zone",
    category: "Toddler Park Solution",
    age: "3+ Years",
    venue: "Daycare & Toddler Center",
    size: "Medium",
    description: "A fully padded toddler environment combining gentle climbing, sliding, sensory and ball-pool play.",
  },
  "inflatable-obstacle-course": {
    name: "Inflatable Obstacle Course",
    category: "Inflatable Park Solution",
    age: "3+ Years",
    venue: "Party & Event Venue",
    size: "Large",
    description: "An inflatable challenge course with tunnels, climbing walls, swinging events and active routes.",
  },
  "gym-sports-training-area": {
    name: "Gym Sports Training Area",
    category: "Sports Park Solution",
    age: "3+ Years",
    venue: "Gym & Sports Center",
    size: "Large",
    description: "A complete active training layout combining trampolines, climbing, agility and ball-sport elements.",
  },
  "indoor-ball-pit-playground": {
    name: "Indoor Ball Pit Playground",
    category: "Indoor Park Solution",
    age: "3+ Years",
    venue: "Indoor Play Center",
    size: "Large",
    description: "A multi-level indoor playground with slides, ball pools, climbing events and connected play routes.",
  },
  "water-inflatable-play-park": {
    name: "Water Inflatable Play Park",
    category: "Water Park Solution",
    age: "3+ Years",
    venue: "Water Park & Resort",
    size: "Large",
    description: "A water-play solution combining inflatable pools, slides, jumping events and interactive features.",
  },
  "wooden-outdoor-adventure-fort": {
    name: "Wooden Outdoor Adventure Fort",
    category: "Outdoor Park Solution",
    age: "3+ Years",
    venue: "Outdoor Park & Resort",
    size: "Large",
    description: "An outdoor adventure solution with towers, slides, rope challenges and nature-inspired climbing play.",
  },
} satisfies Record<(typeof solutionRecords)[number]["slug"], ProductContent>;

const projectContent = {
  "dubai-family-entertainment-center": {
    city: "Dubai",
    country: "United Arab Emirates",
    type: "Luxury Family Entertainment Center",
  },
  "london-urban-adventure-playground": {
    city: "London",
    country: "United Kingdom",
    type: "Urban Adventure Playground",
  },
  "singapore-trampoline-ninja-arena": {
    city: "Singapore",
    country: "Singapore",
    type: "Trampoline & Ninja Arena",
  },
  "orlando-immersive-theme-park": {
    city: "Orlando",
    country: "United States",
    type: "Immersive Theme Park Zone",
  },
} satisfies Record<(typeof projectRecords)[number]["id"], ProjectContent>;

const articleContent = {
  "planning-the-right-play-mix": {
    title: "How to Plan the Right Play Mix for Your Venue",
    category: "Planning",
    readTime: "6 min read",
    excerpt: "Balance age groups, active play and imaginative zones to make every square meter work harder.",
    heroAlt: "Colorful multi-level indoor playground with slides, climbing activities and open play zones",
    intro: "The right play mix turns a collection of attractions into a coherent guest experience. It gives different age groups a reason to participate, keeps movement comfortable at peak times and aligns the floor plan with the venue's commercial goals.",
    sections: [
      {
        heading: "Start with the guests you expect to serve",
        paragraphs: [
          "A strong play mix begins with a clear audience profile, not an equipment list. Identify the age ranges, average visit length, peak group size and reasons families will choose the venue. A neighborhood play center may need generous toddler capacity and comfortable parent sightlines, while a destination family entertainment center can support longer, more challenging routes.",
          "Separate the needs of toddlers, early-years children, school-age visitors and accompanying adults. Each group moves at a different pace and requires a different level of supervision. Defining those needs early prevents a large attraction from dominating the floor while important guest groups remain underserved.",
        ],
      },
      {
        heading: "Build a balanced activity portfolio",
        paragraphs: [
          "The best venues alternate energy levels and play styles. High-motion activities create excitement, imaginative zones encourage repeat play, and lower-intensity spaces give children time to reset. This variety helps a mixed group stay longer because every child can find an activity that matches their confidence and mood.",
        ],
        bullets: [
          "Active play: climbing, slides, trampolines and obstacle challenges",
          "Social play: ball games, interactive challenges and group activities",
          "Imaginative play: role-play settings, themed rooms and sensory features",
          "Recovery space: toddler areas, quiet corners and parent seating",
        ],
      },
      {
        heading: "Plan capacity and circulation together",
        paragraphs: [
          "Capacity is more than the number of children a structure can hold. Entrances, shoe storage, party rooms, toilets, food service and seating all affect how smoothly guests move through the venue. Map the full journey from arrival to departure, then test it against a busy weekend rather than an average weekday.",
          "Clear circulation also improves supervision. Avoid hidden pockets, narrow dead ends and crossings between very young children and fast-moving older players. Open sightlines around key decision points help staff manage behavior and help parents feel comfortable without following children into every zone.",
        ],
      },
      {
        heading: "Connect the play plan to the business model",
        paragraphs: [
          "Every major zone should support a commercial purpose: attracting a priority audience, extending dwell time, increasing return visits or creating an upgrade opportunity. Party rooms should connect conveniently to play and service areas. Premium challenges can add progression for frequent visitors, while flexible floor space can host seasonal programs without rebuilding the venue.",
          "Review the mix against expected ticket price, staffing level and maintenance budget before concept approval. A visually impressive plan is only successful when the operator can run it consistently and guests still want to return after the first visit.",
        ],
      },
      {
        heading: "A practical planning checkpoint",
        paragraphs: [
          "Before moving into detailed design, confirm that each priority age group has a meaningful play journey, that busy zones have enough supporting capacity, and that staff can see and reach all critical areas. This checkpoint gives the design team a reliable brief and reduces expensive changes later in the project.",
        ],
      },
    ],
  },
  "easier-playground-operations": {
    title: "Five Details That Make a Playground Easier to Operate",
    category: "Operations",
    readTime: "5 min read",
    excerpt: "Thoughtful access, sightlines and material choices can simplify cleaning, staffing and daily maintenance.",
    heroAlt: "Indoor ball-pit playground with padded barriers, slides and multi-level play equipment",
    intro: "Operational performance is shaped long before the venue opens. A few well-resolved design details can shorten daily routines, improve supervision and make maintenance less disruptive throughout the playground's working life.",
    sections: [
      {
        heading: "1. Provide direct cleaning access",
        paragraphs: [
          "Cleaning becomes faster and more reliable when staff can reach every platform, tunnel and enclosed feature without dismantling the attraction. Service gates, removable panels and sensible access points should be planned alongside the play route. Equipment spacing also needs to accommodate the tools used in the venue's daily and deep-clean routines.",
          "Pay particular attention to ball pits, netted corners, slide exits and areas beneath decks. If access is difficult, small maintenance tasks are delayed and eventually become larger operational problems.",
        ],
      },
      {
        heading: "2. Design for natural supervision",
        paragraphs: [
          "Good sightlines reduce the number of blind spots staff must patrol and make parent supervision more comfortable. Position high-traffic activities where they can be seen from the main floor, and use transparent netting or open guard details where safety requirements allow. Staff stations should overlook entrances, exits and the most active transition points.",
          "Natural supervision does not replace trained attendants, but it allows the team to notice emerging issues earlier and respond more efficiently.",
        ],
      },
      {
        heading: "3. Create clear maintenance zones",
        paragraphs: [
          "Electrical controls, mechanical components and storage for spare parts should be accessible to authorized staff without interrupting the guest experience. Keep service routes separate from play circulation whenever possible, and provide enough working clearance around equipment that requires regular inspection.",
          "A documented inspection path is equally useful. When checks follow the same logical sequence every day, omissions are less likely and shift handovers become easier to manage.",
        ],
      },
      {
        heading: "4. Specify materials for real use conditions",
        paragraphs: [
          "Material selection should reflect climate, cleaning chemicals, expected footfall and the type of play. High-contact padding needs durable covers and secure seams. Floor finishes should balance impact performance, slip resistance and cleanability. Outdoor components require appropriate corrosion and ultraviolet resistance for the installation environment.",
          "Ask how each finish will look after repeated cleaning, not only on opening day. A coordinated palette with replaceable high-wear surfaces usually ages better than a scheme that relies on delicate decorative finishes.",
        ],
      },
      {
        heading: "5. Make high-wear components replaceable",
        paragraphs: [
          "Wear is inevitable at entrances, climbing grips, punching features, net connections and slide landing areas. Modular padding, standardized fixings and clearly identified replacement parts allow operators to repair a localized issue without closing a complete attraction.",
          "Before handover, obtain a parts list, maintenance schedule and clear route for ordering replacements. These simple documents protect uptime and help the operations team budget for the venue's full life cycle.",
        ],
      },
    ],
  },
  "from-idea-to-opening-day": {
    title: "From First Idea to Opening Day",
    category: "Project Guide",
    readTime: "7 min read",
    excerpt: "A practical look at the decisions that move an amusement project from early concept to successful delivery.",
    heroAlt: "Completed family entertainment center in Dubai with bright play structures and themed activity areas",
    intro: "Successful amusement projects move through a series of connected decisions. When the brief, design, technical coordination and delivery plan stay aligned, the team can protect quality while keeping the opening program realistic.",
    sections: [
      {
        heading: "Turn the business idea into a useful brief",
        paragraphs: [
          "The project brief should connect the guest experience to measurable operating goals. Record the target audience, venue size, budget range, desired capacity, key attractions, opening date and local compliance requirements. Include practical information such as column positions, ceiling heights, access routes and available utilities as soon as it is known.",
          "A clear brief gives designers a framework for decisions and makes early cost conversations more accurate. It should also identify which items are essential for opening and which can be introduced in a later phase.",
        ],
      },
      {
        heading: "Develop and test the concept",
        paragraphs: [
          "Concept design establishes zoning, circulation, play value and the visual story of the venue. Review it from several perspectives: a first-time guest finding their way, a parent supervising more than one child, an attendant responding to an incident and a maintenance technician reaching a service point.",
          "At this stage, confirm that the attraction mix fits the audience and business model. Major changes remain manageable during concept development; the same changes become slower and more expensive after engineering and manufacturing begin.",
        ],
      },
      {
        heading: "Coordinate the technical design",
        paragraphs: [
          "Detailed coordination aligns the play equipment with the building. Structural loads, fire strategy, emergency egress, lighting, ventilation, sprinklers, power, flooring and acoustic treatment must be reviewed as one system. The venue designer, equipment supplier, consultants and local approval team need current drawings and a clear process for resolving clashes.",
          "Freeze critical dimensions only after site measurements and technical interfaces have been checked. A disciplined approval process protects both the design intent and the installation schedule.",
        ],
      },
      {
        heading: "Prepare manufacturing and logistics early",
        paragraphs: [
          "Production planning should include material approvals, quality checks, trial assembly where appropriate and a documented packing sequence. Logistics planning needs the same attention: shipment method, customs documentation, delivery access, unloading equipment and secure on-site storage can all affect the program.",
          "Labeling packages by installation zone helps the site team find components in the order they are needed. It also reduces unnecessary handling and makes inventory checks more dependable.",
        ],
      },
      {
        heading: "Install, inspect and train",
        paragraphs: [
          "Installation should follow approved drawings under qualified supervision, with progress recorded and site changes formally reviewed. Before opening, complete the required inspections, test operational procedures and close out every safety-critical item. The operator should receive drawings, certificates, maintenance instructions, spare-parts information and inspection records.",
          "Staff training brings the physical venue to life. Rehearse opening and closing checks, guest briefings, capacity control, cleaning routines, incident response and evacuation procedures before welcoming the public.",
        ],
      },
      {
        heading: "Treat opening day as the start of improvement",
        paragraphs: [
          "The first weeks reveal how guests actually use the space. Track queues, dwell time, recurring questions, maintenance issues and feedback from floor staff. Small adjustments to signs, staffing positions or session timing can quickly improve the experience, while larger observations should inform the venue's next development phase.",
        ],
      },
    ],
  },
} satisfies Record<(typeof articleRecords)[number]["slug"], ArticleContent>;

export const englishContent = {
  productCategories: {
    jumping: "Jumping",
    climbing: "Climbing",
    crawling: "Crawling",
    swinging: "Swinging",
    falling: "Falling",
    "ball-pool": "Ball Pool",
    balance: "Balance",
  },
  products: productContent,
  solutions: solutionContent,
  projects: projectContent,
  articles: articleContent,
} satisfies LocalizedContent<
  (typeof productCategoryRecords)[number]["id"],
  (typeof productRecords)[number]["slug"],
  (typeof solutionRecords)[number]["slug"],
  (typeof projectRecords)[number]["id"],
  (typeof articleRecords)[number]["slug"]
>;
