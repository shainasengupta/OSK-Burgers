import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { IMAGES, MENU_ITEMS, OUTLETS, type MenuItem } from '../data/oskData';
import { MenuCard } from '../components/MenuCard';
import { HeroBurgerBuilder } from '../components/HeroBurgerBuilder';
import type { PageRoute } from '../components/Navbar';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  getQuantity: (id: string) => number;
  onAdd: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

const FEATURED_FILTERS = ['All Signatures', 'Smash Burgers', 'Crispy Frygers', 'Sides & Brews'] as const;
type FeaturedFilter = (typeof FEATURED_FILTERS)[number];

const MARQUEE_ITEMS = [
  'CRISPY MAILLARD EDGES',
  'OKLAHOMA SMASH',
  'EXTRA-CRISPY FRYGERS',
  'LOADED CHICKEN FRIES',
  'BREWED BY OSK',
  'UZAN BAZAR & ZOO ROAD',
];

function RollingMiniBurger({ index }: { index: number }) {
  return (
    <motion.svg
      aria-hidden="true"
      width="30"
      height="24"
      viewBox="0 0 36 28"
      fill="none"
      animate={{
        y: [0, -3.5, 0],
        rotate: [-5, 5, -5],
      }}
      transition={{
        duration: 1.9,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: (index % 4) * 0.22,
      }}
      className="shrink-0"
    >
      <path d="M5 13C5 6.5 11 3 18 3C25 3 31 6.5 31 13H5Z" fill="#FAF7F0" stroke="#161210" strokeWidth="2.2" />
      <circle cx="13" cy="8" r="1" fill="#161210" />
      <circle cx="18" cy="6.8" r="1" fill="#161210" />
      <circle cx="23" cy="8.2" r="1" fill="#161210" />
      <path d="M4 16H32" stroke="#1F8A4C" strokeWidth="2.4" strokeLinecap="round" />
      <rect x="4" y="17.5" width="28" height="4.2" rx="2.1" fill="#C8321B" stroke="#161210" strokeWidth="1.6" />
      <path d="M6 22H30V24C30 25.1 29.1 26 28 26H8C6.9 26 6 25.1 6 24V22Z" fill="#FAF7F0" stroke="#161210" strokeWidth="2" />
    </motion.svg>
  );
}

export function HomePage({ onNavigate, getQuantity, onAdd, onUpdateQty }: HomePageProps) {
  const [activeFilter, setActiveFilter] = useState<FeaturedFilter>('All Signatures');

  const featuredItems = MENU_ITEMS.filter((item) => {
    if (activeFilter === 'All Signatures') {
      return Boolean(item.featured);
    }
    if (activeFilter === 'Smash Burgers') {
      return item.category === 'Smash Burgers' && (item.featured || item.id === 'ham-cheese-chicken-smash');
    }
    if (activeFilter === 'Crispy Frygers') {
      return item.category === 'Crispy Frygers';
    }
    return item.category === 'Sides & Wings' || item.category === 'Brewed by OSK';
  }).slice(0, 6);

  return (
    <div>
      {/* 1. Top Hero: Editorial Copy + Interactive Moving Bun-to-Crown Burger Builder */}
      <section className="relative pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Hero Copy & Real Dish Preview Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
                  Guwahati, Assam · Est. 2017
                </p>

                <h1 className="mt-3 font-display text-[clamp(2.75rem,5.2vw,4.35rem)] font-bold uppercase leading-[0.95] tracking-tight text-[#161210] text-balance">
                  Build Your Guwahati Smash.
                </h1>

                <p className="mt-4 max-w-lg text-base leading-relaxed text-[#574E46]">
                  Start from our butter-toasted brioche bun and stack your choice of meat or veg
                  patty, house OSK flavour sauce, and toppings to preview exactly what hits your
                  table at Uzan Bazar and Zoo Road.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#menu"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('menu');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#C8321B] px-5 py-3 text-sm font-bold text-white hover:bg-[#A92713] active:scale-[0.98] transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8321B]"
                  >
                    <span>Explore Full Menu</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('contact');
                    }}
                    className="inline-flex items-center gap-2 rounded-lg border-2 border-[#161210] bg-[#FAF7F0] px-5 py-3 text-sm font-bold text-[#161210] hover:bg-[#161210] hover:text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Book a Table</span>
                  </a>
                </div>
              </div>

              {/* Real Kitchen Photography Anchor */}
              <div className="mt-8 overflow-hidden rounded-2xl border-2 border-[#161210] bg-[#161210]">
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={IMAGES.heroSmash}
                    alt="OSK Special Smashburger with crispy caramelized edges, fried egg, melted cheddar, and house sauce"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#F5B82E]">
                          Off The 450°F Flat-Top
                        </p>
                        <p className="font-sans text-sm font-bold text-white">
                          OSK Special Smashburger
                        </p>
                      </div>
                      <span className="tabular-nums font-display text-xl font-bold text-[#F5B82E]">
                        ₹319
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column: Live Moving Bun-to-Crown Burger Builder Sequence */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <HeroBurgerBuilder onAdd={onAdd} />
            </motion.div>
          </div>

          {/* 4-Column Proof Strip */}
          <div className="mt-10 grid grid-cols-2 gap-4 border-t-2 border-b-2 border-[#161210] py-6 lg:grid-cols-4 lg:gap-8">
            <div>
              <p className="font-display text-2xl font-bold text-[#161210] tabular-nums">Since 2017</p>
              <p className="mt-1 text-xs font-medium text-[#574E46]">
                Born as One Stop Kitchen in Guwahati
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#C8321B] tabular-nums">₹500–₹600</p>
              <p className="mt-1 text-xs font-medium text-[#574E46]">
                Average street-gourmet spend for two
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#161210] tabular-nums">
                100+ Orders/Day
              </p>
              <p className="mt-1 text-xs font-medium text-[#574E46]">
                Scaled from 2 orders on day one
              </p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#161210] tabular-nums">
                2 Dine-In Hubs
              </p>
              <p className="mt-1 text-xs font-medium text-[#574E46]">
                Uzan Bazar (Lamb Rd) &amp; Zoo Road
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Kinetic Moving-Burger Marquee Ticker */}
      <div className="overflow-hidden border-y-2 border-[#161210] bg-[#F5B82E] py-3.5 text-[#161210]">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((text, idx) => (
            <div key={idx} className="flex items-center shrink-0">
              <span className="font-display text-lg font-bold tracking-wider uppercase px-5">
                {text}
              </span>
              <RollingMiniBurger index={idx} />
            </div>
          ))}
        </div>
      </div>

      {/* 3. Featured Signature Collection */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
                Fresh Off The Flat-Top
              </p>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#161210] sm:text-5xl text-balance">
                Signature Smash Lineup
              </h2>
            </div>

            {/* Interactive Category Filter */}
            <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E2D9CA] bg-[#F2ECE1] p-1">
              {FEATURED_FILTERS.map((tab) => {
                const active = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#161210] text-white'
                        : 'text-[#574E46] hover:text-[#161210]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: index * 0.05, ease: [0.16, 1, 0.3, 1] }}
              >
                <MenuCard
                  item={item}
                  quantity={getQuantity(item.id)}
                  onAdd={onAdd}
                  onUpdateQty={onUpdateQty}
                />
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-xl border-2 border-[#161210] bg-[#F5B82E] p-6 sm:flex-row sm:items-center">
            <div>
              <p className="font-sans text-base font-bold text-[#161210]">
                Craving Veg Burgers or Value Combos starting @ ₹79?
              </p>
              <p className="mt-1 text-sm font-medium text-[#161210]/80">
                Browse all 19 smashburgers, Frygers, loaded fries, wings, and iced coffee brews.
              </p>
            </div>
            <a
              href="#menu"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('menu');
              }}
              className="inline-flex items-center gap-2 rounded-lg bg-[#161210] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#C8321B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>View Full Menu (19 Items)</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. Craft Story & Guwahati Outlets Split */}
      <section className="border-t border-[#E2D9CA] bg-[#F2ECE1] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6"
            >
              <div className="h-full overflow-hidden rounded-2xl border-2 border-[#161210] bg-[#161210]">
                <img
                  src={IMAGES.griddleCraft}
                  alt="Chef smashing a burger patty flat onto a hot cast-iron griddle in OSK Burgers kitchen"
                  referrerPolicy="no-referrer"
                  className="aspect-[16/9] h-full w-full object-cover object-center lg:aspect-auto transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-6"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
                  From Cloud Kitchen To Cult Joint
                </p>
                <h2 className="mt-2 font-display text-4xl font-bold uppercase tracking-tight text-[#161210] sm:text-5xl text-balance">
                  Two Orders on Day One. Guwahati&apos;s Smash Standard Today.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#574E46] sm:text-base">
                  Founded in 2017 by Guwahati entrepreneur Rahul Hazarika as One Stop Kitchen,
                  OSK scaled from 2 orders on opening day to 100+ daily orders within six months—before
                  going all-in on scratch-made patties, brown-butter onions, and physical burger joints.
                </p>

                <a
                  href="#story"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('story');
                  }}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#C8321B] hover:underline cursor-pointer"
                >
                  <span>Read the Full Story &amp; Smash Technique</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>

              {/* Outlet Quick Cards */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {OUTLETS.map((outlet) => (
                  <div
                    key={outlet.id}
                    className="flex flex-col justify-between rounded-xl border border-[#E2D9CA] bg-white p-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#161210]"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs font-bold text-[#C8321B]">
                        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{outlet.shortName}</span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#161210]">
                        {outlet.address}
                      </p>
                      <p className="mt-2 text-xs font-medium tabular-nums text-[#574E46]">
                        {outlet.hours}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-[#E2D9CA] pt-3">
                      <a
                        href={outlet.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#574E46] hover:text-[#C8321B] transition-colors"
                      >
                        <span>Directions</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                      <a
                        href="tel:+918473809256"
                        className="inline-flex items-center gap-1 text-xs font-bold tabular-nums text-[#161210] hover:text-[#C8321B] transition-colors"
                      >
                        <Phone className="h-3 w-3 text-[#C8321B]" aria-hidden="true" />
                        <span>Call</span>
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
