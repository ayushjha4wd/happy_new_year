import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FloralEmblem } from './FloralArt';
import type { LittleThingFloral, SiteConfig } from '../config/siteConfig';

interface LittleThingsGardenProps {
  content: SiteConfig['littleThings'];
}

const TINT_COLOR: Record<LittleThingFloral['tint'], string> = {
  crimson: '#D45A7A',
  rose: '#E2A4B4',
  blush: '#F0C9D1',
  gold: '#E8CC95',
};

export function LittleThingsGarden({ content }: LittleThingsGardenProps) {
  const [activeId, setActiveId] = useState<string>(content.items[0]?.id ?? '');
  const [seen, setSeen] = useState<string[]>(
    content.items[0]?.id ? [content.items[0].id] : []
  );

  const active =
    content.items.find((i) => i.id === activeId) ?? content.items[0] ?? null;

  const selectFloral = (id: string) => {
    setActiveId(id);
    setSeen((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section
      id="little-things"
      className="relative flex flex-col justify-center px-6 sm:px-10 md:px-16 py-16 sm:py-20 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 45%, rgba(92,20,45,0.78) 0%, #2B0815 65%, #1E050E 100%)',
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center gap-8 sm:gap-10">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-champagne-300/85">
            <span className="h-px w-8 bg-champagne-400/45" />
            <span>{content.eyebrow}</span>
            <span className="h-px w-8 bg-champagne-400/45" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl font-normal text-warmIvory-50 leading-tight">
            {content.heading}
          </h2>
          <p className="text-sm text-blush-200/72 max-w-md">{content.hint}</p>
        </div>

        {/* Clean, airy horizontal row of blossoms (no scattered clutter) */}
        <div className="relative w-full flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {content.items.map((item) => {
            const color = TINT_COLOR[item.tint];
            const isActive = item.id === activeId;
            const isSeen = seen.includes(item.id);
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => selectFloral(item.id)}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`Touch blossom: ${item.label}`}
                aria-pressed={isActive}
                className="group flex flex-col items-center gap-3 focus-visible:outline-none"
              >
                <span
                  className={`w-20 h-20 sm:w-22 sm:h-22 rounded-full border flex items-center justify-center transition-all duration-300 ${
                    isActive
                      ? 'border-champagne-300 bg-wine-800/80 shadow-[0_0_32px_rgba(216,183,121,0.3)] scale-105'
                      : 'border-blush-200/20 bg-wine-950/50 hover:border-champagne-400/50'
                  }`}
                >
                  <FloralEmblem kind={item.kind} color={color} />
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? 'text-champagne-200'
                      : isSeen
                        ? 'text-warmIvory-100/75'
                        : 'text-warmIvory-100/50 group-hover:text-blush-200'
                  }`}
                >
                  {isActive && (
                    <span className="w-1 h-1 rounded-full bg-champagne-300" />
                  )}
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Quiet reveal space */}
        <div className="min-h-[104px] w-full max-w-2xl flex flex-col items-center justify-center gap-3 border-y border-champagne-400/22 py-5 px-4">
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center gap-2.5"
              >
                <p className="font-serif italic text-2xl sm:text-3xl md:text-[2.15rem] text-warmIvory-50 leading-snug">
                  “{active.thought}”
                </p>
                <p className="text-[10px] uppercase tracking-[0.26em] text-dustyRose-300/85 tabular-nums">
                  {active.label} · {seen.length} / {content.items.length}
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
