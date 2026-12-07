import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Search, RotateCcw, ArrowUpDown } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS, type MenuCategory, type MenuItem } from '../data/oskData';
import { MenuCard } from '../components/MenuCard';

interface MenuPageProps {
  getQuantity: (id: string) => number;
  onAdd: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

type CategoryFilter = 'All' | MenuCategory;
type DietaryFilter = 'All' | 'Non-Veg' | 'Veg';
type SortMode = 'default' | 'price-asc' | 'price-desc';

export function MenuPage({ getQuantity, onAdd, onUpdateQty }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [dietary, setDietary] = useState<DietaryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortMode>('default');

  const categories: CategoryFilter[] = ['All', ...MENU_CATEGORIES];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: MENU_ITEMS.length };
    for (const cat of MENU_CATEGORIES) {
      counts[cat] = MENU_ITEMS.filter((item) => item.category === cat).length;
    }
    return counts;
  }, []);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) return false;
      if (dietary !== 'All' && item.dietary !== dietary) return false;
      if (q) {
        const hay = `${item.name} ${item.description} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [selectedCategory, dietary, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setDietary('All');
    setSearchQuery('');
    setSortBy('default');
  };

  return (
    <div className="pt-24 pb-20 sm:pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="border-b-2 border-[#161210] pb-8">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#C8321B]">
            Uzan Bazar &amp; Zoo Road Kitchens
          </p>
          <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <h1 className="font-display text-4xl font-bold uppercase tracking-tight text-[#161210] sm:text-6xl text-balance">
                The Complete OSK Menu
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#574E46] sm:text-base">
                Pressed-to-order smash burgers, extra-crispy Frygers, street value classics
                starting @ ₹79, loaded Piri Piri fries, wings, and cold-brewed coffee.
              </p>
            </div>
            <p aria-live="polite" className="tabular-nums text-xs font-semibold text-[#574E46]">
              Showing <strong className="text-[#161210]">{filteredItems.length}</strong> of{' '}
              {MENU_ITEMS.length} items
            </p>
          </div>
        </div>

        {/* Interactive Category, Dietary, Search & Sort Controls */}
        <div className="mt-6 space-y-4">
          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Filter menu by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#E2D9CA] bg-[#F2ECE1] p-1.5"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#161210] text-white'
                      : 'text-[#574E46] hover:text-[#161210]'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`ml-1.5 tabular-nums text-[11px] ${
                      active ? 'text-[#F5B82E]' : 'text-[#574E46]/75'
                    }`}
                  >
                    ({categoryCounts[cat]})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + Dietary + Sort Row */}
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:max-w-xs">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#574E46]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, fries, coffee..."
                aria-label="Search menu items"
                className="w-full rounded-lg border border-[#E2D9CA] bg-white py-2 pl-9 pr-3 text-sm text-[#161210] placeholder:text-[#574E46]/60 focus:border-[#C8321B] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="group"
                aria-label="Dietary filter"
                className="flex items-center gap-1 rounded-lg border border-[#E2D9CA] bg-[#F2ECE1] p-1"
              >
                {(['All', 'Non-Veg', 'Veg'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={dietary === option}
                    onClick={() => setDietary(option)}
                    className={`rounded-md px-3 py-1.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      dietary === option
                        ? option === 'Veg'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-[#C8321B] text-white'
                        : 'text-[#574E46] hover:text-[#161210]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <div className="relative inline-flex items-center">
                <ArrowUpDown
                  className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#574E46]"
                  aria-hidden="true"
                />
                <select
                  aria-label="Sort menu items by price"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="rounded-lg border border-[#E2D9CA] bg-white py-2 pl-8 pr-3 text-xs font-bold text-[#161210] focus:border-[#C8321B] focus:outline-none cursor-pointer"
                >
                  <option value="default">Featured Order</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Grid Results */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-[#E2D9CA] bg-white px-6 py-16 text-center">
            <h2 className="font-display text-3xl font-bold text-[#161210]">No matching items</h2>
            <p className="mt-2 max-w-md text-sm text-[#574E46]">
              Try clearing your search or switching back to all categories to view every smashburger,
              Fryger, and side.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#C8321B] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#A92713] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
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
        )}
      </div>
    </div>
  );
}
