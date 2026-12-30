import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { SiteConfig, WishItem } from '../config/siteConfig';

interface PossibilitiesChapterProps {
  content: SiteConfig['possibilities'];
}

const RING_RADII: Record<WishItem['ring'], number> = {
  1: 24,
  2: 35,
  3: 45,
};

const TONE_HEX: Record<WishItem['tone'], string> = {
  champagne: '#F3D9A4',
  rose: '#D9B1B6',
  lavender: '#C2B8D8',
  ivory: '#F6F0E6',
};

export function PossibilitiesChapter({ content }: PossibilitiesChapterProps) {
  const [activeId, setActiveId] = useState<string>(content.wishes[0]?.id ?? '');
  const activeWish =
    content.wishes.find((w) => w.id === activeId) ?? content.wishes[0] ?? null;

  return (
    <section
      id="possibilities"
      className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-16 md:pr-28 py-28 overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #0D1225 0%, #141932 50%, #0E1327 100%)',
      }}
    >
      {/* Subtle twilight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full blur-[140px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(230,199,146,0.34) 0%, rgba(169,159,196,0.28) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-14 items-center">
        {/* Editorial title & active wish reading space */}
        <div className="lg:col-span-5 flex flex-col gap-8">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-champagne-300/45" />
              <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-300/85">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl font-light text-ivory-50 leading-tight">
              {content.heading}
            </h2>
            <p className="mt-4 text-sm text-ivory-100/55 leading-relaxed">
              {content.instruction}
            </p>
          </div>

          <div className="min-h-[128px] pt-6 border-t border-ivory-100/12">
            <AnimatePresence mode="wait">
              {activeWish && (
                <motion.div
                  key={activeWish.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span
                    className="inline-block w-2 h-2 rounded-full mb-4"
                    style={{
                      backgroundColor: TONE_HEX[activeWish.tone],
                      boxShadow: `0 0 14px ${TONE_HEX[activeWish.tone]}`,
                    }}
                  />
                  <h3 className="font-serif italic text-3xl sm:text-4xl text-ivory-50 mb-3">
                    {activeWish.title}
                  </h3>
                  <p className="text-sm sm:text-base text-lavender-200/80 leading-relaxed max-w-md">
                    {activeWish.detail}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile/quick accessible wish selector dots (no rectangular cards) */}
          <div className="flex flex-wrap gap-x-5 gap-y-2.5 lg:hidden">
            {content.wishes.map((wish) => {
              const isActive = wish.id === activeId;
              return (
                <button
                  key={wish.id}
                  type="button"
                  onClick={() => setActiveId(wish.id)}
                  className={`inline-flex items-center gap-2 text-xs transition-colors ${
                    isActive ? 'text-champagne-200' : 'text-ivory-100/50'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: isActive
                        ? TONE_HEX[wish.tone]
                        : 'rgba(246,240,230,0.28)',
                    }}
                  />
                  <span>{wish.title}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Celestial Orbital Universe */}
        <div className="lg:col-span-7 flex items-center justify-center">
          <div className="relative w-full max-w-[540px] aspect-square">
            {/* Rotating concentric rings */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <circle
                cx="50"
                cy="50"
                r="22"
                fill="none"
                stroke="rgba(230,199,146,0.22)"
                strokeWidth="0.25"
                strokeDasharray="1 1.6"
                className="orbit-ring-slow origin-center"
              />
              <circle
                cx="50"
                cy="50"
                r="34"
                fill="none"
                stroke="rgba(169,159,196,0.22)"
                strokeWidth="0.25"
                className="orbit-ring-reverse origin-center"
              />
              <circle
                cx="50"
                cy="50"
                r="45"
                fill="none"
                stroke="rgba(201,149,155,0.18)"
                strokeWidth="0.25"
                strokeDasharray="0.8 2"
                className="orbit-ring-slow origin-center"
              />

              {/* Active star tether line to center */}
              {activeWish &&
                (() => {
                  const r = RING_RADII[activeWish.ring];
                  const rad = (activeWish.angleDeg * Math.PI) / 180;
                  const x = 50 + Math.cos(rad) * r;
                  const y = 50 + Math.sin(rad) * r;
                  return (
                    <line
                      x1="50"
                      y1="50"
                      x2={x}
                      y2={y}
                      stroke={TONE_HEX[activeWish.tone]}
                      strokeWidth="0.3"
                      strokeOpacity="0.65"
                    />
                  );
                })()}
            </svg>

            {/* Luminous center star (2027) */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 sm:w-28 sm:h-28 rounded-full border border-champagne-300/40 bg-midnight-900/75 backdrop-blur-md flex flex-col items-center justify-center shadow-[0_0_60px_rgba(230,199,146,0.22)]">
              <span className="font-serif text-2xl sm:text-3xl tracking-wider text-champagne-200">
                {content.centerLabel}
              </span>
              <span className="text-[9px] uppercase tracking-[0.26em] text-ivory-100/50 mt-0.5">
                Wishes
              </span>
            </div>

            {/* Orbiting wish stars */}
            {content.wishes.map((wish) => {
              const r = RING_RADII[wish.ring];
              const rad = (wish.angleDeg * Math.PI) / 180;
              const leftPct = 50 + Math.cos(rad) * r;
              const topPct = 50 + Math.sin(rad) * r;
              const isActive = wish.id === activeId;
              const color = TONE_HEX[wish.tone];

              return (
                <button
                  key={wish.id}
                  type="button"
                  onClick={() => setActiveId(wish.id)}
                  onMouseEnter={() => setActiveId(wish.id)}
                  style={{ left: `${leftPct}%`, top: `${topPct}%` }}
                  aria-label={`Wish: ${wish.title}`}
                  aria-pressed={isActive}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center p-2 focus-visible:outline-none"
                >
                  <span
                    className={`rounded-full transition-all duration-300 flex items-center justify-center ${
                      isActive ? 'w-5 h-5' : 'w-3.5 h-3.5 group-hover:w-4.5 group-hover:h-4.5'
                    }`}
                    style={{
                      backgroundColor: color,
                      boxShadow: isActive
                        ? `0 0 28px ${color}, 0 0 8px #FFF`
                        : `0 0 14px ${color}`,
                    }}
                  />
                  <span
                    className={`hidden sm:block absolute top-8 whitespace-nowrap text-[10px] tracking-[0.12em] transition-opacity duration-300 ${
                      isActive
                        ? 'opacity-100 text-champagne-200'
                        : 'opacity-50 group-hover:opacity-95 text-ivory-100'
                    }`}
                  >
                    {wish.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
