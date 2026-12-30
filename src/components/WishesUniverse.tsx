import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { WishGlyph } from './FloralArt';
import type { SiteConfig } from '../config/siteConfig';

interface WishesUniverseProps {
  content: SiteConfig['wishes'];
}

export function WishesUniverse({ content }: WishesUniverseProps) {
  const [index, setIndex] = useState(0);
  const total = content.items.length;
  const selected = content.items[index] ?? null;

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  return (
    <section
      id="wishes"
      className="relative flex flex-col justify-center px-6 sm:px-10 md:px-16 py-16 sm:py-20 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #2D0917 0%, #441025 52%, #2B0816 100%)',
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center gap-8 sm:gap-10">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-champagne-300/85">
            <span className="h-px w-8 bg-champagne-400/45" />
            <span>{content.eyebrow}</span>
            <span className="h-px w-8 bg-champagne-400/45" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-warmIvory-50">
            {content.heading}
          </h2>
          <p className="text-sm text-blush-200/72 max-w-md">{content.hint}</p>
        </div>

        {/* Calm, balanced selector strip (no chaotic overlapping nodes) */}
        <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-5">
          {content.items.map((item, idx) => {
            const active = idx === index;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setIndex(idx)}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Reveal wish ${idx + 1}: ${item.wish}`}
                aria-pressed={active}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full border flex items-center justify-center transition-all duration-300 focus-visible:outline-none ${
                  active
                    ? 'border-champagne-200 bg-crimson-600/45 shadow-[0_0_28px_rgba(245,228,190,0.34)] scale-105'
                    : 'border-blush-200/20 bg-wine-950/50 hover:border-champagne-400/55'
                }`}
              >
                <WishGlyph kind={item.kind} />
              </motion.button>
            );
          })}
        </div>

        {/* Single focused wish reveal with subtle Prev / Next controls */}
        <div className="w-full max-w-2xl flex items-center justify-between gap-4 border-y border-champagne-400/22 py-6 px-2 sm:px-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous wish"
            className="w-9 h-9 rounded-full border border-champagne-400/28 flex items-center justify-center text-champagne-200/80 hover:border-champagne-200 hover:bg-wine-800/50 transition-colors shrink-0"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex-1 min-h-[96px] flex items-center justify-center px-2">
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center gap-2.5"
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] text-champagne-300/80 tabular-nums">
                    Wish 0{index + 1} / 0{total}
                  </p>
                  <p className="font-serif italic text-2xl sm:text-3xl text-warmIvory-50 leading-snug">
                    {selected.wish}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next wish"
            className="w-9 h-9 rounded-full border border-champagne-400/28 flex items-center justify-center text-champagne-200/80 hover:border-champagne-200 hover:bg-wine-800/50 transition-colors shrink-0"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
