import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Plus, RotateCcw } from 'lucide-react';
import { MENU_ITEMS, type MenuItem } from '../data/oskData';

interface HeroBurgerBuilderProps {
  onAdd: (item: MenuItem) => void;
}

type DietChoice = 'Non-Veg' | 'Veg';

type PattyId =
  | 'chicken-smash'
  | 'pork-smash'
  | 'crispy-fryger'
  | 'crispy-veg'
  | 'aloo-tikki';

type FlavourId = 'osk-sauce' | 'smoky-bbq' | 'fiery-hot' | 'chutney-mayo';

type ToppingId = 'cheddar' | 'onions' | 'slaw-tomato' | 'fried-egg' | 'chicken-ham';

interface PattyOption {
  id: PattyId;
  label: string;
  shortLabel: string;
  diet: DietChoice;
  note: string;
  fill: string;
  accentFill: string;
  shape: 'smash' | 'fryger' | 'veg' | 'tikki';
}

interface FlavourOption {
  id: FlavourId;
  label: string;
  color: string;
  note: string;
}

interface ToppingOption {
  id: ToppingId;
  label: string;
  nonVegOnly?: boolean;
}

const PATTY_OPTIONS: PattyOption[] = [
  {
    id: 'chicken-smash',
    label: 'Chicken Smash Patty',
    shortLabel: 'Chicken Smash',
    diet: 'Non-Veg',
    note: '450°F lacy Maillard sear',
    fill: '#5B2E1A',
    accentFill: '#3A1A0D',
    shape: 'smash',
  },
  {
    id: 'pork-smash',
    label: 'Smashed Pork Patty',
    shortLabel: 'Smashed Pork',
    diet: 'Non-Veg',
    note: 'Cast-iron crusted Guwahati favorite',
    fill: '#421E14',
    accentFill: '#291009',
    shape: 'smash',
  },
  {
    id: 'crispy-fryger',
    label: 'Crispy Fryger Fillet',
    shortLabel: 'Crispy Fryger',
    diet: 'Non-Veg',
    note: 'Extra-crunchy buttermilk chicken',
    fill: '#C97B23',
    accentFill: '#8F4D0F',
    shape: 'fryger',
  },
  {
    id: 'crispy-veg',
    label: 'Crispy Veg Patty',
    shortLabel: 'Crispy Veg',
    diet: 'Veg',
    note: 'Golden herbed crunch patty',
    fill: '#9C6B28',
    accentFill: '#4C7A34',
    shape: 'veg',
  },
  {
    id: 'aloo-tikki',
    label: 'Spiced Aloo Tikki',
    shortLabel: 'Aloo Tikki',
    diet: 'Veg',
    note: 'Street-gourmet crisp potato patty',
    fill: '#B87A2B',
    accentFill: '#7D4E15',
    shape: 'tikki',
  },
];

const FLAVOUR_OPTIONS: FlavourOption[] = [
  {
    id: 'osk-sauce',
    label: 'OSK House Sauce',
    color: '#E05A2B',
    note: 'Tangy, smoky signature dressing',
  },
  {
    id: 'smoky-bbq',
    label: 'Smoky BBQ Glaze',
    color: '#6E2614',
    note: 'Sweet-smoky charred glaze',
  },
  {
    id: 'fiery-hot',
    label: 'Fiery OSK Hot',
    color: '#C8321B',
    note: 'Bold red chili heat',
  },
  {
    id: 'chutney-mayo',
    label: 'Chutney-Mayo',
    color: '#88A646',
    note: 'Creamy spiced herb mayo',
  },
];

const TOPPING_OPTIONS: ToppingOption[] = [
  { id: 'cheddar', label: 'Melted Cheddar' },
  { id: 'onions', label: 'Caramelized Onions' },
  { id: 'slaw-tomato', label: 'Slaw & Tomato' },
  { id: 'fried-egg', label: 'Fried Egg', nonVegOnly: true },
  { id: 'chicken-ham', label: 'Chicken Ham', nonVegOnly: true },
];

function matchOskMenuItem(
  diet: DietChoice,
  patty: PattyId,
  flavour: FlavourId,
  toppings: ToppingId[]
): MenuItem {
  const byId = (id: string) => MENU_ITEMS.find((m) => m.id === id) ?? MENU_ITEMS[0];

  if (diet === 'Veg') {
    if (patty === 'aloo-tikki') {
      return byId('aloo-tikki-burger');
    }
    if (flavour === 'fiery-hot') {
      return byId('hot-mess-veg');
    }
    if (flavour === 'smoky-bbq') {
      return byId('bbq-veg');
    }
    if (toppings.length <= 1 && !toppings.includes('cheddar')) {
      return byId('classic-value-veg');
    }
    return byId('classic-veg');
  }

  // Non-Veg matches
  if (patty === 'pork-smash') {
    return byId('smashed-pork-burger');
  }
  if (patty === 'crispy-fryger') {
    if (flavour === 'fiery-hot') {
      return byId('spicy-fryger');
    }
    return byId('signature-fryger');
  }
  // Chicken Smash combinations
  if (flavour === 'smoky-bbq') {
    return byId('bbq-chicken-smash');
  }
  if (toppings.includes('fried-egg') && toppings.includes('chicken-ham')) {
    return byId('osk-special-smash');
  }
  if (toppings.includes('chicken-ham')) {
    return byId('ham-cheese-chicken-smash');
  }
  if (toppings.includes('fried-egg')) {
    return byId('osk-special-smash');
  }
  if (toppings.includes('onions') && toppings.includes('cheddar')) {
    return byId('oklahoma-smash');
  }
  return byId('chicken-cheese-smash');
}

export function HeroBurgerBuilder({ onAdd }: HeroBurgerBuilderProps) {
  const [diet, setDiet] = useState<DietChoice>('Non-Veg');
  const [pattyId, setPattyId] = useState<PattyId>('chicken-smash');
  const [flavourId, setFlavourId] = useState<FlavourId>('osk-sauce');
  const [toppings, setToppings] = useState<ToppingId[]>([
    'cheddar',
    'onions',
    'slaw-tomato',
    'fried-egg',
    'chicken-ham',
  ]);
  const [sequenceStage, setSequenceStage] = useState<number>(0);
  const [replaySeed, setReplaySeed] = useState<number>(0);
  const [justAdded, setJustAdded] = useState(false);

  // Automatic moving bun-to-crown build sequence on load & on Replay
  useEffect(() => {
    setSequenceStage(1); // Bottom bun arrives immediately
    const timers: number[] = [
      window.setTimeout(() => setSequenceStage(2), 340),  // Patty drops
      window.setTimeout(() => setSequenceStage(3), 680),  // Cheese & Onions / Ham
      window.setTimeout(() => setSequenceStage(4), 1020), // Slaw, Egg & Flavour Sauce
      window.setTimeout(() => setSequenceStage(5), 1380), // Top Sesame Crown seals the burger
    ];
    return () => {
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, [replaySeed]);

  const availablePatties = useMemo(
    () => PATTY_OPTIONS.filter((p) => p.diet === diet),
    [diet]
  );

  const selectedPatty =
    PATTY_OPTIONS.find((p) => p.id === pattyId) ?? availablePatties[0];
  const selectedFlavour =
    FLAVOUR_OPTIONS.find((f) => f.id === flavourId) ?? FLAVOUR_OPTIONS[0];

  const matchedItem = useMemo(
    () => matchOskMenuItem(diet, pattyId, flavourId, toppings),
    [diet, pattyId, flavourId, toppings]
  );

  const handleDietChange = (nextDiet: DietChoice) => {
    setDiet(nextDiet);
    if (nextDiet === 'Veg') {
      setPattyId('crispy-veg');
      setToppings((prev) =>
        prev.filter((t) => t !== 'fried-egg' && t !== 'chicken-ham')
      );
      if (flavourId === 'osk-sauce') {
        setFlavourId('osk-sauce');
      }
    } else {
      setPattyId('chicken-smash');
      setToppings(['cheddar', 'onions', 'slaw-tomato', 'fried-egg', 'chicken-ham']);
      setFlavourId('osk-sauce');
    }
    setReplaySeed((s) => s + 1);
  };

  const toggleTopping = (id: ToppingId) => {
    setToppings((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    // Ensure burger is fully visible when user customizes mid-sequence
    setSequenceStage(5);
  };

  const handleReplay = () => {
    setReplaySeed((s) => s + 1);
  };

  const handleAddMatched = () => {
    onAdd(matchedItem);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 900);
  };

  const activeLayerLabels = useMemo(() => {
    const list: string[] = ['Toasted Brioche Bun', selectedPatty.shortLabel];
    if (toppings.includes('cheddar')) list.push('Melted Cheddar');
    if (toppings.includes('onions')) list.push('Caramelized Onions');
    if (toppings.includes('chicken-ham') && diet === 'Non-Veg') list.push('Chicken Ham');
    if (toppings.includes('slaw-tomato')) list.push('Slaw & Tomato');
    if (toppings.includes('fried-egg') && diet === 'Non-Veg') list.push('Fried Egg');
    list.push(selectedFlavour.label);
    return list;
  }, [selectedPatty, toppings, diet, selectedFlavour]);

  const stageLabel =
    sequenceStage <= 1
      ? 'Step 1 · Toasted Brioche Heel'
      : sequenceStage === 2
        ? `Step 2 · ${selectedPatty.shortLabel}`
        : sequenceStage === 3
          ? 'Step 3 · Cheese & Savories'
          : sequenceStage === 4
            ? `Step 4 · ${selectedFlavour.label}`
            : 'Ready to Serve · Fresh Off The Griddle';

  return (
    <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border-2 border-[#161210] bg-white">
      {/* Top Interactive Moving Stage */}
      <div className="relative overflow-hidden border-b-2 border-[#161210] bg-[#F2ECE1] px-5 pt-4 pb-5">
        {/* Graphic dot backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-35"
          style={{
            backgroundImage: 'radial-gradient(#161210 0.8px, transparent 0.8px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Stage Header Row */}
        <div className="relative z-10 flex items-center justify-between gap-3 text-xs">
          <span className="font-bold uppercase tracking-wider text-[#C8321B]">
            {stageLabel}
          </span>
          <button
            type="button"
            onClick={handleReplay}
            className="inline-flex items-center gap-1 rounded-md border border-[#161210] bg-white px-2.5 py-1 text-[11px] font-bold text-[#161210] hover:bg-[#161210] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Replay Sequence</span>
          </button>
        </div>

        {/* Live Animated Moving Burger Stack */}
        <div className="relative z-10 mx-auto mt-2 flex h-[225px] w-full max-w-[300px] items-end justify-center pb-3">
          {/* Subtle rising griddle steam once crown lands */}
          {sequenceStage >= 5 && (
            <div aria-hidden="true" className="pointer-events-none absolute top-1 flex gap-6">
              {[0, 1, 2].map((idx) => (
                <motion.svg
                  key={idx}
                  width="14"
                  height="28"
                  viewBox="0 0 14 28"
                  fill="none"
                  animate={{ y: [4, -10, 4], opacity: [0.15, 0.55, 0.15] }}
                  transition={{
                    duration: 2.3 + idx * 0.35,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.35,
                  }}
                >
                  <path
                    d="M7 26C3 19 11 13 7 6C5 3 7 1 8 1"
                    stroke="#C8321B"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </motion.svg>
              ))}
            </div>
          )}

          {/* Plate shadow */}
          <motion.div
            aria-hidden="true"
            animate={{ scaleX: sequenceStage >= 5 ? [0.96, 1.03, 0.96] : 1 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bottom-2 h-4 w-56 rounded-full bg-[#161210]/20 blur-[4px]"
          />

          {/* Flex-col-reverse so layers stack naturally from bottom bun upward */}
          <motion.div
            key={replaySeed}
            animate={
              sequenceStage >= 5
                ? { y: [0, -5, 0] }
                : { y: 0 }
            }
            transition={
              sequenceStage >= 5
                ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                : { duration: 0.2 }
            }
            className="relative flex flex-col-reverse items-center"
          >
            {/* 1. Bottom Toasted Brioche Heel (Always Starts Here) */}
            {sequenceStage >= 1 && (
              <motion.div
                initial={{ x: -120, opacity: 0, rotate: -6 }}
                animate={{ x: 0, opacity: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="relative z-[1]"
              >
                <svg width="218" height="34" viewBox="0 0 218 34" fill="none">
                  <path
                    d="M16 5H202V17C202 25 193 30 180 30H38C25 30 16 25 16 17V5Z"
                    fill="#E9A33A"
                    stroke="#161210"
                    strokeWidth="3"
                  />
                  <path d="M21 10H197" stroke="#F8D27A" strokeWidth="3.5" strokeLinecap="round" />
                </svg>
              </motion.div>
            )}

            {/* 2. Chosen Meat or Veg Patty */}
            <AnimatePresence mode="popLayout">
              {sequenceStage >= 2 && (
                <motion.div
                  key={selectedPatty.id}
                  initial={{ y: -90, opacity: 0, scaleX: 0.85, scaleY: 1.25 }}
                  animate={{ y: 0, opacity: 1, scaleX: 1, scaleY: 1 }}
                  exit={{ y: -40, opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20 }}
                  className="relative z-[2] -mb-2.5"
                >
                  {selectedPatty.shape === 'smash' && (
                    <svg width="236" height="34" viewBox="0 0 236 34" fill="none">
                      <path
                        d="M8 18C12 10 24 8 36 9H200C214 8 226 12 228 18C230 24 218 28 206 27C192 29 178 26 164 27C144 29 124 26 106 28C84 29 62 25 42 27C26 29 6 25 8 18Z"
                        fill={selectedPatty.fill}
                        stroke="#161210"
                        strokeWidth="3"
                      />
                      <path d="M36 18H92" stroke={selectedPatty.accentFill} strokeWidth="3" strokeLinecap="round" />
                      <path d="M132 19H196" stroke={selectedPatty.accentFill} strokeWidth="3" strokeLinecap="round" />
                    </svg>
                  )}
                  {selectedPatty.shape === 'fryger' && (
                    <svg width="232" height="40" viewBox="0 0 232 40" fill="none">
                      <path
                        d="M14 22C12 13 24 7 42 9C58 5 78 7 96 6C116 4 138 6 158 8C178 6 202 8 214 15C224 21 218 32 202 33C184 35 162 32 140 34C116 36 90 32 66 34C42 35 16 31 14 22Z"
                        fill={selectedPatty.fill}
                        stroke="#161210"
                        strokeWidth="3"
                      />
                      <circle cx="62" cy="19" r="3" fill={selectedPatty.accentFill} />
                      <circle cx="112" cy="22" r="3.5" fill={selectedPatty.accentFill} />
                      <circle cx="164" cy="18" r="3" fill={selectedPatty.accentFill} />
                      <circle cx="188" cy="24" r="2.5" fill={selectedPatty.accentFill} />
                    </svg>
                  )}
                  {(selectedPatty.shape === 'veg' || selectedPatty.shape === 'tikki') && (
                    <svg width="224" height="34" viewBox="0 0 224 34" fill="none">
                      <rect
                        x="14"
                        y="6"
                        width="196"
                        height="22"
                        rx="11"
                        fill={selectedPatty.fill}
                        stroke="#161210"
                        strokeWidth="3"
                      />
                      <circle cx="56" cy="17" r="3" fill={selectedPatty.accentFill} />
                      <circle cx="96" cy="15" r="2.6" fill="#E5A61C" />
                      <circle cx="132" cy="18" r="3" fill={selectedPatty.accentFill} />
                      <circle cx="168" cy="16" r="2.6" fill="#E5A61C" />
                    </svg>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* 3A. Melted Cheddar Cheese */}
            <AnimatePresence>
              {sequenceStage >= 3 && toppings.includes('cheddar') && (
                <motion.div
                  key="cheddar"
                  initial={{ y: -70, opacity: 0, scaleY: 0.7 }}
                  animate={{ y: 0, opacity: 1, scaleY: 1 }}
                  exit={{ y: -28, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                  className="relative z-[3] -mb-4"
                >
                  <svg width="226" height="32" viewBox="0 0 226 32" fill="none">
                    <path
                      d="M14 7H212L196 22L168 13L136 28L102 14L66 26L38 14L14 7Z"
                      fill="#F5B82E"
                      stroke="#161210"
                      strokeWidth="2.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 3B. Caramelized Brown-Butter Onions */}
            <AnimatePresence>
              {sequenceStage >= 3 && toppings.includes('onions') && (
                <motion.div
                  key="onions"
                  initial={{ y: -65, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.04 }}
                  className="relative z-[4] -mb-2.5"
                >
                  <svg width="206" height="20" viewBox="0 0 206 20" fill="none">
                    <path
                      d="M18 12C34 5 52 15 70 10C88 5 106 16 126 10C146 4 166 15 188 10"
                      stroke="#A45A2A"
                      strokeWidth="6.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M18 12C34 5 52 15 70 10C88 5 106 16 126 10C146 4 166 15 188 10"
                      stroke="#F5B82E"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 3C. Chicken Ham / Bacon (Non-Veg Only) */}
            <AnimatePresence>
              {sequenceStage >= 3 && diet === 'Non-Veg' && toppings.includes('chicken-ham') && (
                <motion.div
                  key="chicken-ham"
                  initial={{ y: -70, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 22, delay: 0.07 }}
                  className="relative z-[5] -mb-2.5"
                >
                  <svg width="214" height="22" viewBox="0 0 214 22" fill="none">
                    <path
                      d="M16 11C32 6 58 14 84 9C112 5 138 14 164 10C180 7 192 10 198 13C192 18 172 18 150 17C122 16 94 18 66 17C40 16 20 17 16 11Z"
                      fill="#D96B6B"
                      stroke="#161210"
                      strokeWidth="2.6"
                    />
                    <path d="M44 12H86" stroke="#F7BABA" strokeWidth="2.2" strokeLinecap="round" />
                    <path d="M126 13H168" stroke="#F7BABA" strokeWidth="2.2" strokeLinecap="round" />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 4A. Crisp Slaw, Lettuce & Tomato */}
            <AnimatePresence>
              {sequenceStage >= 4 && toppings.includes('slaw-tomato') && (
                <motion.div
                  key="slaw-tomato"
                  initial={{ y: -72, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 290, damping: 21 }}
                  className="relative z-[6] -mb-3"
                >
                  <svg width="224" height="28" viewBox="0 0 224 28" fill="none">
                    <rect x="30" y="6" width="76" height="10" rx="5" fill="#C8321B" stroke="#161210" strokeWidth="2.4" />
                    <rect x="118" y="6" width="76" height="10" rx="5" fill="#C8321B" stroke="#161210" strokeWidth="2.4" />
                    <path
                      d="M14 19C28 11 40 24 54 17C68 10 82 24 96 17C110 10 124 24 138 17C152 10 166 24 180 17C192 11 202 20 210 17"
                      stroke="#1F8A4C"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                    <path
                      d="M14 19C28 11 40 24 54 17C68 10 82 24 96 17C110 10 124 24 138 17C152 10 166 24 180 17C192 11 202 20 210 17"
                      stroke="#161210"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 4B. Runny Griddle Fried Egg (Non-Veg Only) */}
            <AnimatePresence>
              {sequenceStage >= 4 && diet === 'Non-Veg' && toppings.includes('fried-egg') && (
                <motion.div
                  key="fried-egg"
                  initial={{ y: -76, opacity: 0, scale: 0.9 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 290, damping: 21, delay: 0.05 }}
                  className="relative z-[7] -mb-3"
                >
                  <svg width="196" height="28" viewBox="0 0 196 28" fill="none">
                    <path
                      d="M18 17C22 8 50 6 98 6C146 6 174 8 178 17C180 23 152 24 98 22C44 24 16 23 18 17Z"
                      fill="#FFFFFF"
                      stroke="#161210"
                      strokeWidth="2.6"
                    />
                    <ellipse cx="98" cy="14" rx="28" ry="9" fill="#F5B82E" stroke="#161210" strokeWidth="2.2" />
                    <ellipse cx="90" cy="12" rx="7" ry="2.5" fill="#FFF4C8" />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 4C. Chosen OSK Flavour Sauce Drizzle */}
            <AnimatePresence mode="popLayout">
              {sequenceStage >= 4 && (
                <motion.div
                  key={selectedFlavour.id}
                  initial={{ y: -64, opacity: 0, scaleX: 0.6 }}
                  animate={{ y: 0, opacity: 1, scaleX: 1 }}
                  exit={{ opacity: 0, scaleX: 0.7 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                  className="relative z-[8] -mb-2.5"
                >
                  <svg width="204" height="22" viewBox="0 0 204 22" fill="none">
                    <path
                      d="M16 10C30 4 46 16 64 10C82 4 98 17 118 10C138 3 158 16 188 9"
                      stroke={selectedFlavour.color}
                      strokeWidth="9"
                      strokeLinecap="round"
                    />
                    <path
                      d="M16 10C30 4 46 16 64 10C82 4 98 17 118 10C138 3 158 16 188 9"
                      stroke="#161210"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>

            {/* 5. Top Toasted Sesame Brioche Crown */}
            <AnimatePresence>
              {sequenceStage >= 5 && (
                <motion.div
                  key="crown"
                  initial={{ y: -115, opacity: 0, rotate: -7 }}
                  animate={{ y: 0, opacity: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 250, damping: 19 }}
                  className="relative z-[9] -mb-2"
                >
                  <svg width="222" height="66" viewBox="0 0 222 66" fill="none">
                    <path
                      d="M14 54C14 20 52 5 111 5C170 5 208 20 208 54C208 58.5 202 61 195 61H27C20 61 14 58.5 14 54Z"
                      fill="#EB9F34"
                      stroke="#161210"
                      strokeWidth="3.2"
                    />
                    <path
                      d="M42 36C49 20 74 14 106 14"
                      stroke="#F8D27A"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                    />
                    <ellipse cx="70" cy="31" rx="4.5" ry="2.2" transform="rotate(-18 70 31)" fill="#FAF7F0" stroke="#161210" strokeWidth="1.3" />
                    <ellipse cx="102" cy="21" rx="4.5" ry="2.2" transform="rotate(6 102 21)" fill="#FAF7F0" stroke="#161210" strokeWidth="1.3" />
                    <ellipse cx="134" cy="26" rx="4.5" ry="2.2" transform="rotate(18 134 26)" fill="#FAF7F0" stroke="#161210" strokeWidth="1.3" />
                    <ellipse cx="160" cy="38" rx="4.5" ry="2.2" transform="rotate(24 160 38)" fill="#FAF7F0" stroke="#161210" strokeWidth="1.3" />
                    <ellipse cx="94" cy="40" rx="4.5" ry="2.2" transform="rotate(-8 94 40)" fill="#FAF7F0" stroke="#161210" strokeWidth="1.3" />
                    <ellipse cx="128" cy="43" rx="4.5" ry="2.2" transform="rotate(10 128 43)" fill="#FAF7F0" stroke="#161210" strokeWidth="1.3" />
                  </svg>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Clean unboxed ingredient summary line */}
        <p className="relative z-10 mt-1 text-center text-[11px] font-medium text-[#574E46] line-clamp-1">
          {activeLayerLabels.join(' · ')}
        </p>
      </div>

      {/* Interactive OSK Ingredient Picker Controls */}
      <div className="space-y-4 p-5">
        {/* Row 1: Meat or Veg Switch + Patty Selector */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#574E46]">
              1. Meat or Veg &amp; OSK Patty
            </span>
            <div
              role="group"
              aria-label="Choose Non-Veg or Veg"
              className="flex items-center gap-1 rounded-md border border-[#E2D9CA] bg-[#F2ECE1] p-0.5"
            >
              {(['Non-Veg', 'Veg'] as const).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleDietChange(option)}
                  className={`rounded px-2.5 py-1 text-[11px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    diet === option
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
          </div>

          <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {availablePatties.map((p) => {
              const active = p.id === pattyId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPattyId(p.id);
                    setSequenceStage(5);
                  }}
                  className={`rounded-lg border px-2.5 py-2 text-left text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#161210] bg-[#161210] text-white'
                      : 'border-[#E2D9CA] bg-[#FAF7F0] text-[#161210] hover:border-[#161210]'
                  }`}
                >
                  <span className="block truncate">{p.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 2: Flavour / House Sauce */}
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#574E46]">
            2. Choose OSK Flavour Sauce
          </span>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {FLAVOUR_OPTIONS.map((flav) => {
              const active = flav.id === flavourId;
              return (
                <button
                  key={flav.id}
                  type="button"
                  onClick={() => {
                    setFlavourId(flav.id);
                    setSequenceStage(5);
                  }}
                  className={`rounded-lg border px-2.5 py-1.5 text-left text-xs font-bold transition-colors cursor-pointer ${
                    active
                      ? 'border-[#C8321B] bg-[#C8321B] text-white'
                      : 'border-[#E2D9CA] bg-[#FAF7F0] text-[#161210] hover:border-[#161210]'
                  }`}
                >
                  <span className="block truncate">{flav.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Row 3: Ingredients & Toppings */}
        <div>
          <span className="block text-[11px] font-bold uppercase tracking-wider text-[#574E46]">
            3. Stack Ingredients
          </span>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TOPPING_OPTIONS.filter((t) => !(diet === 'Veg' && t.nonVegOnly)).map((t) => {
              const checked = toppings.includes(t.id);
              return (
                <button
                  key={t.id}
                  type="button"
                  aria-pressed={checked}
                  onClick={() => toggleTopping(t.id)}
                  className={`inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer ${
                    checked
                      ? 'border-[#161210] bg-[#F5B82E] text-[#161210]'
                      : 'border-[#E2D9CA] bg-white text-[#574E46] hover:border-[#161210] hover:text-[#161210]'
                  }`}
                >
                  {checked && <Check className="h-3 w-3 shrink-0" aria-hidden="true" />}
                  <span>{t.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Matched OSK Menu Preview — Shows What You'll Actually Be Served */}
        <div className="flex items-center justify-between gap-3 rounded-xl border-2 border-[#161210] bg-[#FAF7F0] p-3.5">
          <div className="flex items-center gap-3 min-w-0">
            {matchedItem.image && (
              <img
                src={matchedItem.image}
                alt={matchedItem.name}
                referrerPolicy="no-referrer"
                className="h-12 w-12 rounded-lg border border-[#161210] object-cover shrink-0"
              />
            )}
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#C8321B]">
                OSK Menu Match · Served Fresh
              </p>
              <p className="truncate font-sans text-sm font-bold text-[#161210]">
                {matchedItem.name}
              </p>
              <p className="tabular-nums text-xs font-bold text-[#574E46]">
                ₹{matchedItem.price} · {matchedItem.dietary}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddMatched}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2.5 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
              justAdded
                ? 'bg-[#F5B82E] text-[#161210]'
                : 'bg-[#C8321B] text-white hover:bg-[#A92713] active:scale-[0.97]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Added</span>
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Add ₹{matchedItem.price}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
