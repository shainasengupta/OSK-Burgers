import { useState } from 'react';
import { Minus, Plus, Check } from 'lucide-react';
import type { MenuItem } from '../data/oskData';

interface MenuCardProps {
  item: MenuItem;
  quantity: number;
  onAdd: (item: MenuItem) => void;
  onUpdateQty: (id: string, delta: number) => void;
}

function EditorialSvgPlate({ variant, name }: { variant?: MenuItem['svgVariant']; name: string }) {
  const isHot = variant === 'veg-hot' || variant === 'value-chicken';
  const isBbq = variant === 'veg-bbq';
  const accent = isHot ? '#C8321B' : isBbq ? '#B45309' : '#161210';

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center bg-[#F2ECE1] px-6 text-center"
      aria-label={`${name} illustration`}
    >
      <svg
        viewBox="0 0 180 124"
        className="h-32 w-44 overflow-visible"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Top brioche dome — lifts on card hover */}
        <g className="transition-transform duration-300 ease-out group-hover:-translate-y-2.5 group-hover:-rotate-2 origin-center">
          <path
            d="M36 52C36 30 60 20 90 20C120 20 144 30 144 52H36Z"
            stroke={accent}
            strokeWidth="2.5"
            fill="#F5B82E"
          />
          <circle cx="68" cy="34" r="1.8" fill="#161210" />
          <circle cx="90" cy="30" r="1.8" fill="#161210" />
          <circle cx="112" cy="35" r="1.8" fill="#161210" />
        </g>

        {/* Crisp slaw / lettuce wave — floats slightly up */}
        <g className="transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <path
            d="M32 60C44 54 56 66 68 60C80 54 92 66 104 60C116 54 128 66 148 60"
            stroke="#15803D"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>

        {/* Melted cheddar drape */}
        <g className="transition-transform duration-300 ease-out group-hover:translate-y-0.5">
          <path d="M40 66H140L122 76L98 67L74 77L40 66Z" fill="#C8321B" />
        </g>

        {/* Patty */}
        <g className="transition-transform duration-300 ease-out group-hover:translate-y-1.5">
          <rect x="34" y="74" width="112" height="14" rx="7" fill="#3B2314" stroke="#161210" strokeWidth="2" />
        </g>

        {/* Bottom toasted heel — settles down */}
        <g className="transition-transform duration-300 ease-out group-hover:translate-y-2.5">
          <path
            d="M38 92H142V98C142 103.523 137.523 108 132 108H48C42.4772 108 38 103.523 38 98V92Z"
            stroke={accent}
            strokeWidth="2.5"
            fill="#F5B82E"
          />
        </g>
      </svg>
      <span className="mt-2 text-[11px] font-bold tracking-wider uppercase text-[#574E46]">
        Made Fresh on Order
      </span>
    </div>
  );
}

export function MenuCard({ item, quantity, onAdd, onUpdateQty }: MenuCardProps) {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const handleAddClick = () => {
    onAdd(item);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 650);
  };

  const isVeg = item.dietary === 'Veg';

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#E2D9CA] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#161210]">
      {/* Uniform 4:3 Visual Header */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F2ECE1]">
        {item.image && !imgError ? (
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.03]"
            loading="lazy"
          />
        ) : (
          <EditorialSvgPlate variant={item.svgVariant} name={item.name} />
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          {/* Clean unboxed metadata row — zero pill clutter */}
          <div className="flex items-center justify-between gap-2 text-xs text-[#574E46]">
            <div className="flex items-center gap-2">
              <span
                className={`inline-flex h-3.5 w-3.5 items-center justify-center rounded-[3px] border ${
                  isVeg ? 'border-emerald-700' : 'border-[#C8321B]'
                }`}
                aria-hidden="true"
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isVeg ? 'bg-emerald-700' : 'bg-[#C8321B]'
                  }`}
                />
              </span>
              <span className="font-medium">{item.category}</span>
              <span aria-hidden="true">·</span>
              <span>{item.dietary}</span>
            </div>
            {item.highlightNote && (
              <span className="font-bold text-[#C8321B] whitespace-nowrap">
                {item.highlightNote}
              </span>
            )}
          </div>

          <h3 className="mt-2 font-sans text-lg font-bold leading-snug text-[#161210]">
            {item.name}
          </h3>

          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#574E46]">
            {item.description}
          </p>
        </div>

        {/* Footer: Tabular Price & Add/Stepper Action */}
        <div className="mt-5 flex items-center justify-between border-t border-[#E2D9CA] pt-4">
          <div className="flex flex-col">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#574E46]">
              Price
            </span>
            <span className="tabular-nums font-sans text-lg font-bold text-[#161210]">
              ₹{item.price}
            </span>
          </div>

          {quantity > 0 ? (
            <div className="inline-flex items-center gap-2 rounded-lg border-2 border-[#161210] bg-[#FAF7F0] p-1">
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, -1)}
                aria-label={`Remove one ${item.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-md text-[#161210] hover:bg-[#E2D9CA] transition-colors cursor-pointer"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[1.5rem] text-center tabular-nums text-sm font-bold text-[#161210]">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => onUpdateQty(item.id, 1)}
                aria-label={`Add one more ${item.name}`}
                className="flex h-8 w-8 items-center justify-center rounded-md bg-[#C8321B] text-white hover:bg-[#A92713] transition-colors cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAddClick}
              className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C8321B] ${
                justAdded
                  ? 'bg-[#F5B82E] text-[#161210]'
                  : 'bg-[#161210] text-white hover:bg-[#C8321B] active:scale-[0.98]'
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
                  <span>Add to Bag</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
