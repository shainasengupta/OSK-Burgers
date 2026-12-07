import heroSmashImg from '../assets/images/hero-smash-burger.jpg';
import oklahomaSmashImg from '../assets/images/menu-oklahoma-smash.jpg';
import crispyFrygerImg from '../assets/images/menu-crispy-fryger.jpg';
import loadedFriesWingsImg from '../assets/images/menu-loaded-fries-wings.jpg';
import icedBrewsImg from '../assets/images/menu-iced-brews.jpg';
import griddleCraftImg from '../assets/images/about-griddle-smash.jpg';

export type MenuCategory =
  | 'Smash Burgers'
  | 'Crispy Frygers'
  | 'Veg Burgers'
  | 'Value Burgers'
  | 'Sides & Wings'
  | 'Brewed by OSK';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: number;
  dietary: 'Non-Veg' | 'Veg';
  description: string;
  image?: string;
  svgVariant?: 'veg-hot' | 'veg-classic' | 'veg-bbq' | 'value-tikki' | 'value-chicken' | 'value-nuggets' | 'value-classic';
  featured?: boolean;
  highlightNote?: string;
}

export interface Outlet {
  id: 'uzan-bazar' | 'zoo-road';
  name: string;
  shortName: string;
  neighborhood: string;
  address: string;
  hours: string;
  hoursNote: string;
  phone: string;
  mapsUrl: string;
  seating: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  outlet: string;
  orderItem: string;
}

export const IMAGES = {
  heroSmash: heroSmashImg,
  oklahomaSmash: oklahomaSmashImg,
  crispyFryger: crispyFrygerImg,
  loadedFriesWings: loadedFriesWingsImg,
  icedBrews: icedBrewsImg,
  griddleCraft: griddleCraftImg,
} as const;

export const MENU_CATEGORIES: MenuCategory[] = [
  'Smash Burgers',
  'Crispy Frygers',
  'Veg Burgers',
  'Value Burgers',
  'Sides & Wings',
  'Brewed by OSK',
];

export const MENU_ITEMS: MenuItem[] = [
  // Smash Burgers
  {
    id: 'osk-special-smash',
    name: 'OSK Special Smashburger',
    category: 'Smash Burgers',
    price: 319,
    dietary: 'Non-Veg',
    description:
      'Smashed patty with crispy Maillard edges, chicken ham/bacon, melted cheddar, sautéed onions, slaw, tomato, fried egg, pickles, and OSK burger sauce.',
    image: IMAGES.heroSmash,
    featured: true,
    highlightNote: 'House Flagship',
  },
  {
    id: 'oklahoma-smash',
    name: 'Oklahoma Smash',
    category: 'Smash Burgers',
    price: 269,
    dietary: 'Non-Veg',
    description:
      'Juicy smashed patty pressed directly into wafer-thin caramelized onions, layered with melted cheddar, signature house sauce, and buttery toasted buns.',
    image: IMAGES.oklahomaSmash,
    featured: true,
    highlightNote: 'Best Seller',
  },
  {
    id: 'ham-cheese-chicken-smash',
    name: 'Ham & Cheese Chicken Smashburger',
    category: 'Smash Burgers',
    price: 269,
    dietary: 'Non-Veg',
    description:
      'High-heat chicken smash patty, cheddar slice, smoky chicken ham, brown butter onions, crisp lettuce, ripe tomato, and bold burger sauce.',
    image: IMAGES.heroSmash,
  },
  {
    id: 'chicken-cheese-smash',
    name: 'Chicken Cheese Smashburger',
    category: 'Smash Burgers',
    price: 219,
    dietary: 'Non-Veg',
    description:
      'Lacy-edged smashed chicken patty, melted cheddar slice, sautéed onions, fresh slaw, tomato, and signature house sauce.',
    image: IMAGES.oklahomaSmash,
  },
  {
    id: 'bbq-chicken-smash',
    name: 'BBQ Chicken Smashburger',
    category: 'Smash Burgers',
    price: 219,
    dietary: 'Non-Veg',
    description:
      'Seared smashed chicken patty, cheddar cheese, sautéed onions, crisp slaw, tomato, and smoky house BBQ glaze.',
    image: IMAGES.heroSmash,
  },
  {
    id: 'smashed-pork-burger',
    name: 'Smashed Pork Burger',
    category: 'Smash Burgers',
    price: 289,
    dietary: 'Non-Veg',
    description:
      'Rich smashed pork patty crusted on cast iron, brown butter onions, double melted cheese, crisp lettuce, tomato, and house sauce.',
    image: IMAGES.oklahomaSmash,
    featured: true,
    highlightNote: 'Guwahati Favorite',
  },

  // Crispy Frygers
  {
    id: 'signature-fryger',
    name: 'Signature Fryger Burger',
    category: 'Crispy Frygers',
    price: 349,
    dietary: 'Non-Veg',
    description:
      'Extra-crispy buttermilk fried chicken fillet, house coleslaw, runny fried egg, tangy pickled onion, and OSK special sauce.',
    image: IMAGES.crispyFryger,
    featured: true,
    highlightNote: 'Crunchy Fillet',
  },
  {
    id: 'spicy-fryger',
    name: 'Spicy Fryger Burger',
    category: 'Crispy Frygers',
    price: 319,
    dietary: 'Non-Veg',
    description:
      'Golden crispy fried chicken coated in OSK fiery hot sauce, balanced with cool crunchy coleslaw on a toasted brioche bun.',
    image: IMAGES.crispyFryger,
  },

  // Veg Burgers
  {
    id: 'hot-mess-veg',
    name: 'Hot Mess Veg Burger',
    category: 'Veg Burgers',
    price: 160,
    dietary: 'Veg',
    description:
      'Crispy golden veg patty, melted cheddar, sautéed onions, fresh lettuce, tomato, and bold spicy house hot sauce.',
    svgVariant: 'veg-hot',
  },
  {
    id: 'classic-veg',
    name: 'Classic Veg Burger',
    category: 'Veg Burgers',
    price: 160,
    dietary: 'Veg',
    description:
      'Crunchy veg patty, aged cheddar cheese, sweet sautéed onions, crisp lettuce, tomato, and OSK signature sauce.',
    svgVariant: 'veg-classic',
  },
  {
    id: 'bbq-veg',
    name: 'BBQ Veg Burger',
    category: 'Veg Burgers',
    price: 160,
    dietary: 'Veg',
    description:
      'Crisp-fried veg patty layered with sautéed onions, lettuce, tomato, and our sweet-spicy smoky BBQ glaze.',
    svgVariant: 'veg-bbq',
  },

  // Regular Value Burgers
  {
    id: 'classic-value-veg',
    name: 'Street Classic Burger',
    category: 'Value Burgers',
    price: 79,
    dietary: 'Veg',
    description:
      'Everyday Guwahati street-gourmet starter: toasted bun, seasoned vegetable patty, diced onions, and tangy house dressing.',
    svgVariant: 'value-classic',
  },
  {
    id: 'aloo-tikki-burger',
    name: 'Aloo Tikki Burger',
    category: 'Value Burgers',
    price: 100,
    dietary: 'Veg',
    description:
      'Spiced crisp potato tikki patty with shredded lettuce, red onion rings, tomato, and creamy house chutney-mayo.',
    svgVariant: 'value-tikki',
  },
  {
    id: 'crispy-chicken-value',
    name: 'Crispy Chicken Burger',
    category: 'Value Burgers',
    price: 150,
    dietary: 'Non-Veg',
    description:
      'Crunchy seasoned chicken patty, crisp shredded lettuce, and creamy burger sauce in a warm toasted bun.',
    svgVariant: 'value-chicken',
  },
  {
    id: 'chicken-nuggets-burger',
    name: 'Chicken Nuggets Burger',
    category: 'Value Burgers',
    price: 150,
    dietary: 'Non-Veg',
    description:
      'Stacked golden chicken nuggets tucked under melted cheese, crisp slaw, and signature tangy burger drizzle.',
    svgVariant: 'value-nuggets',
  },

  // Sides & Wings
  {
    id: 'loaded-chicken-fries',
    name: 'Loaded Chicken Fries',
    category: 'Sides & Wings',
    price: 269,
    dietary: 'Non-Veg',
    description:
      'Crisp Piri Piri seasoned fries heaped with spiced minced chicken, a runny fried egg, and signature house sauce drizzle.',
    image: IMAGES.loadedFriesWings,
    featured: true,
    highlightNote: 'Shareable Plate',
  },
  {
    id: 'garlic-cheese-wings',
    name: 'Garlic Cheese Wings — 6 Pcs',
    category: 'Sides & Wings',
    price: 359,
    dietary: 'Non-Veg',
    description:
      'Six crispy double-fried wings tossed in aromatic hot garlic glaze and finished with a rich layer of melted cheese.',
    image: IMAGES.loadedFriesWings,
  },

  // Brewed by OSK
  {
    id: 'iced-cappuccino',
    name: 'Iced Cappuccino',
    category: 'Brewed by OSK',
    price: 120,
    dietary: 'Veg',
    description:
      'Double-shot chilled espresso layered over cold milk with velvety foam — crafted in-house to cut through smoky smash richness.',
    image: IMAGES.icedBrews,
    featured: true,
  },
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    category: 'Brewed by OSK',
    price: 110,
    dietary: 'Veg',
    description:
      'Clean, crisp espresso poured over crystal ice for a bold, refreshing pairing with crispy Frygers and loaded fries.',
    image: IMAGES.icedBrews,
  },
];

export const OUTLETS: Outlet[] = [
  {
    id: 'uzan-bazar',
    name: 'OSK Burgers — Uzan Bazar',
    shortName: 'Uzan Bazar',
    neighborhood: 'Uzan Bazar / Dighalipukhuri',
    address: 'Kaushik Square, Dr. S.K. Bhuyan Road, Lamb Road, Guwahati, Assam 781001',
    hours: 'Daily · 12:00 PM – 10:00 PM',
    hoursNote: 'Open all 7 days for dine-in & takeaway',
    phone: '+91 84738 09256',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Kaushik+Square+Dr+SK+Bhuyan+Road+Lamb+Road+Uzan+Bazar+Guwahati+781001',
    seating: 'Dine-in tables, takeaway counter & evening hangout seating near Dighalipukhuri.',
  },
  {
    id: 'zoo-road',
    name: 'OSK Burgers — Zoo Road',
    shortName: 'Zoo Road',
    neighborhood: 'AIDC / Zoo Tiniali',
    address: 'Zoo Road, AIDC, Zoo Tiniali, Guwahati, Assam 781024',
    hours: 'Tue–Sat 12:00 PM – 10:00 PM · Sun–Mon 12:00 PM – 11:30 PM',
    hoursNote: 'Extended late-night grill hours on Sunday & Monday',
    phone: '+91 84738 09256',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=OSK+Burgers+Zoo+Road+AIDC+Zoo+Tiniali+Guwahati+781024',
    seating: 'Casual street-gourmet dine-in joint & fast pickup hub.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    quote:
      'Most burgers in town turn soggy on delivery, but the Oklahoma Smash keeps its crispy lace edges and caramelized onion sweetness all the way.',
    author: 'Anirban Das',
    role: 'Architect & Regular Diner',
    outlet: 'Uzan Bazar Outlet',
    orderItem: 'Oklahoma Smash',
  },
  {
    id: 't2',
    quote:
      'We swing by Zoo Tiniali after work at least twice a week. Split the Loaded Chicken Fries with the runny egg and two Iced Americanos for under ₹550.',
    author: 'Priyanka Kalita',
    role: 'Product Designer',
    outlet: 'Zoo Road Outlet',
    orderItem: 'Loaded Chicken Fries & Iced Americano',
  },
  {
    id: 't3',
    quote:
      'From ordering their early cloud kitchen meals in 2017 to hanging out at Lamb Road now, the house sauces and smashed pork patty have never slipped.',
    author: 'Siddharth Bora',
    role: 'Cotton University Alumnus',
    outlet: 'Uzan Bazar Outlet',
    orderItem: 'Smashed Pork Burger',
  },
];

export const ORIGIN_MILESTONES = [
  {
    year: '2017',
    title: 'One Stop Kitchen Launches',
    detail:
      'Rahul Hazarika starts a bootstrapped cloud kitchen in Guwahati to solve the city’s shortage of honest gourmet delivery—clocking just 2 orders on day one.',
  },
  {
    year: '6 Months In',
    title: '100+ Daily Orders',
    detail:
      'Word-of-mouth across Guwahati campuses and offices scales daily volume past 100 orders through scratch-made patties and proprietary sauces.',
  },
  {
    year: 'The Pivot',
    title: 'All-In on Smash Burgers',
    detail:
      'Cutting multi-cuisine clutter, the kitchen goes all-in on high-heat cast-iron smashburgers, extra-crispy Frygers, and a centralized prep hub.',
  },
  {
    year: 'Today',
    title: 'Uzan Bazar & Zoo Road',
    detail:
      'Two bustling dine-in burger joints serving students, creators, and families across Guwahati with an easy ₹500–₹600 spend for two.',
  },
];

export const SMASH_TECHNIQUE_STEPS = [
  {
    index: '01',
    title: '450°F Cast-Iron Press',
    summary:
      'Freshly ground patties hit an ungreased, blistering flat-top griddle and are pressed paper-thin in seconds for lacy, caramelized Maillard edges while locking juices inside.',
  },
  {
    index: '02',
    title: 'Brown Butter & Shaved Onions',
    summary:
      'In true Oklahoma fashion, wafer-thin onions are pressed straight into the sizzling meat so the edges char and steam into the melted cheddar.',
  },
  {
    index: '03',
    title: 'Scratch Sauces & Toasted Buns',
    summary:
      'Every burger is finished on butter-toasted buns with OSK’s proprietary house burger sauce, smoky BBQ glaze, or fiery Fryger heat made in our central kitchen.',
  },
];
