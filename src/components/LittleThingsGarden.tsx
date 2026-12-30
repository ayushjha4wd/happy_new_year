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

  const active = content.items.find((i) => i.id === activeId) ?? content.items[0] ?? null;

  const selectFloral = (id: string) => {
    setActiveId(id);
    setSeen((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section
      id="little-things"
      className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-16 py-28 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(92,20,45,0.85) 0%, #2B0815 62%, #1C050D 100%)',
      }}
    >
      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-champagne-400/50" />
              <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-300/85">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-normal text-warmIvory-50 leading-tight">
              {content.heading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-blush-200/72 max-w-lg">
              {content.hint}
            </p>
          </div>

          <span className="text-[11px] uppercase tracking-[0.24em] text-champagne-300/80 tabular-nums shrink-0">
            {seen.length} / {content.items.length} blossoms opened
          </span>
        </div>

        {/* Desktop organic floating garden field (zero rectangular cards) */}
        <div className="relative hidden md:block w-full h-[350px] rounded-full border border-champagne-400/15 bg-wine-900/25">
          {/* Fine golden garden threads */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-20"
          >
            {content.items.map((item, idx) => {
              const next = content.items[(idx + 1) % content.items.length];
              return (
                <line
                  key={`${item.id}-${next.id}`}
                  x1={item.x}
                  y1={item.y}
                  x2={next.x}
                  y2={next.y}
                  stroke="#D8B779"
                  strokeWidth="0.18"
                  strokeDasharray="1 1.8"
                />
              );
            })}
          </svg>

          {content.items.map((item, idx) => {
            const color = TINT_COLOR[item.tint];
            const isActive = item.id === activeId;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => selectFloral(item.id)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                animate={{ y: [0, idx % 2 === 0 ? -8 : 8, 0] }}
                transition={{
                  duration: 5.5 + idx * 0.8,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.96 }}
                aria-label={`Touch blossom: ${item.label}`}
                aria-pressed={isActive}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2.5 focus-visible:outline-none"
              >
                <span
                  className={`w-24 h-24 rounded-full border backdrop-blur-sm flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? 'border-champagne-300/70 bg-wine-800/70 shadow-[0_0_46px_rgba(216,183,121,0.38)]'
                      : 'border-blush-200/20 bg-wine-950/55 hover:border-champagne-400/50'
                  }`}
                >
                  <FloralEmblem kind={item.kind} color={color} />
                </span>
                <span
                  className={`text-[11px] uppercase tracking-[0.22em] transition-colors ${
                    isActive
                      ? 'text-champagne-200'
                      : 'text-warmIvory-100/55 group-hover:text-blush-200'
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile organic cluster */}
        <div className="flex md:hidden flex-wrap justify-center gap-5 py-2">
          {content.items.map((item) => {
            const color = TINT_COLOR[item.tint];
            const isActive = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectFloral(item.id)}
                aria-pressed={isActive}
                className="flex flex-col items-center gap-2"
              >
                <span
                  className={`w-20 h-20 rounded-full border flex items-center justify-center transition-all ${
                    isActive
                      ? 'border-champagne-300/70 bg-wine-800/75 shadow-[0_0_32px_rgba(216,183,121,0.35)]'
                      : 'border-blush-200/20 bg-wine-950/55'
                  }`}
                >
                  <FloralEmblem kind={item.kind} color={color} />
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.2em] ${
                    isActive ? 'text-champagne-200' : 'text-warmIvory-100/60'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Editorial floral whisper reveal */}
        <div className="min-h-[116px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {active && (
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(3px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-2xl text-center px-6 py-5 border-y border-champagne-400/28"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-dustyRose-300 mb-3">
                  {active.label}
                </p>
                <p className="font-serif italic text-2xl sm:text-4xl text-warmIvory-50 leading-snug">
                  “{active.thought}”
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
