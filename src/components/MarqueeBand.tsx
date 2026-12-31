import { MARQUEE_ITEMS } from '../data/brand';

export function MarqueeBand() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      aria-label="Calipho highlights"
      className="relative overflow-hidden border-y border-white/10 bg-gradient-to-r from-[#8A00C0] via-[#7F0075] to-[#8A00C0] py-4"
    >
      <div className="flex w-max animate-calipho-marquee items-center gap-10">
        {repeated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex items-center gap-10 whitespace-nowrap"
          >
            <span className="font-display text-xs font-semibold tracking-[0.2em] text-white uppercase sm:text-sm">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-[2px] bg-[#42D687] opacity-90"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
