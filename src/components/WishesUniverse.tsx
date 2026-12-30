import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WishGlyph } from './FloralArt';
import type { SiteConfig } from '../config/siteConfig';

interface WishesUniverseProps {
  content: SiteConfig['wishes'];
}

export function WishesUniverse({ content }: WishesUniverseProps) {
  const [selectedId, setSelectedId] = useState<string>(content.items[0]?.id ?? '');
  const selected =
    content.items.find((item) => item.id === selectedId) ?? content.items[0] ?? null;

  return (
    <section
      id="wishes"
      className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-16 py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #2D0917 0%, #441025 52%, #2B0816 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full blur-[140px] opacity-28"
        style={{
          background:
            'radial-gradient(circle, rgba(216,183,121,0.36) 0%, rgba(214,154,169,0.22) 48%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-10">
        <div className="text-center flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-champagne-300/85">
            <span className="h-px w-8 bg-champagne-400/45" />
            <span>{content.eyebrow}</span>
            <span className="h-px w-8 bg-champagne-400/45" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-warmIvory-50">
            {content.heading}
          </h2>
          <p className="text-sm text-blush-200/72 max-w-lg">{content.hint}</p>
        </div>

        {/* Desktop airy floating wishes sky */}
        <div className="relative hidden md:block w-full h-[460px]">
          {/* Centered active wish halo */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 max-w-md w-full px-6 text-center pointer-events-none">
            <AnimatePresence mode="wait">
              {selected && (
                <motion.div
                  key={selected.id}
                  initial={{ opacity: 0, scale: 0.96, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96, y: -8 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="py-6 px-7 rounded-full border border-champagne-400/30 bg-wine-950/65 backdrop-blur-md shadow-[0_0_60px_rgba(216,183,121,0.18)]"
                >
                  <p className="text-[10px] uppercase tracking-[0.28em] text-champagne-300/80 mb-2">
                    Wish for 2027
                  </p>
                  <p className="font-serif italic text-2xl sm:text-3xl text-warmIvory-50 leading-snug">
                    {selected.wish}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 7 floating roses, stars, butterflies, lanterns */}
          {content.items.map((item, idx) => {
            const active = item.id === selectedId;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                onMouseEnter={() => setSelectedId(item.id)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                animate={{ y: [0, idx % 2 === 0 ? -9 : 9, 0] }}
                transition={{
                  duration: 4.8 + idx * 0.6,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.15 }}
                aria-label={`Reveal wish ${idx + 1}: ${item.wish}`}
                aria-pressed={active}
                className="absolute -translate-x-1/2 -translate-y-1/2 z-20 focus-visible:outline-none"
              >
                <span
                  className={`w-16 h-16 rounded-full border flex items-center justify-center backdrop-blur-sm transition-all duration-400 ${
                    active
                      ? 'border-champagne-200 bg-crimson-600/45 shadow-[0_0_38px_rgba(245,228,190,0.45)] scale-110'
                      : 'border-blush-200/20 bg-wine-950/50 hover:border-champagne-400/55'
                  }`}
                >
                  <WishGlyph kind={item.kind} />
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile organic wish cluster + centered reveal */}
        <div className="flex md:hidden flex-col items-center gap-8">
          <div className="flex flex-wrap justify-center gap-4">
            {content.items.map((item, idx) => {
              const active = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedId(item.id)}
                  aria-label={`Reveal wish ${idx + 1}`}
                  aria-pressed={active}
                  className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${
                    active
                      ? 'border-champagne-200 bg-crimson-600/45 shadow-[0_0_26px_rgba(245,228,190,0.4)]'
                      : 'border-blush-200/20 bg-wine-950/50'
                  }`}
                >
                  <WishGlyph kind={item.kind} />
                </button>
              );
            })}
          </div>
          {selected && (
            <div className="text-center px-4 py-5 border-y border-champagne-400/25 max-w-md">
              <p className="font-serif italic text-2xl text-warmIvory-50">
                {selected.wish}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
