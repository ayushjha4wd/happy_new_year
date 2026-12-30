import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { LittleThingItem, LittleThingMotif, SiteConfig } from '../config/siteConfig';

interface LittleThingsChapterProps {
  content: SiteConfig['littleThings'];
}

const TONE_MAP: Record<LittleThingItem['tone'], { ring: string; glow: string; stroke: string; dot: string }> = {
  champagne: {
    ring: 'border-champagne-300/50',
    glow: 'shadow-[0_0_40px_rgba(230,199,146,0.34)]',
    stroke: '#F3D9A4',
    dot: 'bg-champagne-300',
  },
  rose: {
    ring: 'border-mutedRose-300/50',
    glow: 'shadow-[0_0_40px_rgba(201,149,155,0.36)]',
    stroke: '#EBD3D5',
    dot: 'bg-mutedRose-300',
  },
  lavender: {
    ring: 'border-lavender-300/50',
    glow: 'shadow-[0_0_40px_rgba(169,159,196,0.36)]',
    stroke: '#DBD4EA',
    dot: 'bg-lavender-300',
  },
  ivory: {
    ring: 'border-ivory-100/45',
    glow: 'shadow-[0_0_38px_rgba(246,240,230,0.28)]',
    stroke: '#F6F0E6',
    dot: 'bg-ivory-100',
  },
};

function MotifGlyph({ motif, stroke }: { motif: LittleThingMotif; stroke: string }) {
  switch (motif) {
    case 'crescent':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
          <path
            d="M25.5 7.5A13 13 0 1 0 32.5 27a10.5 10.5 0 1 1-7-19.5Z"
            stroke={stroke}
            strokeWidth="1.25"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="29" cy="12" r="1.2" fill={stroke} />
        </svg>
      );
    case 'flower':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
          <circle cx="20" cy="20" r="2.2" fill={stroke} />
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="20"
              cy="11.5"
              rx="3.2"
              ry="6"
              stroke={stroke}
              strokeWidth="1.15"
              transform={`rotate(${deg} 20 20)`}
            />
          ))}
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
          <path
            d="M20 5 L22.8 17.2 L35 20 L22.8 22.8 L20 35 L17.2 22.8 L5 20 L17.2 17.2 Z"
            stroke={stroke}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'ring':
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
          <circle cx="20" cy="20" r="12" stroke={stroke} strokeWidth="1.1" strokeDasharray="2 4" />
          <circle cx="20" cy="20" r="6" stroke={stroke} strokeWidth="1.2" />
          <circle cx="20" cy="8" r="1.8" fill={stroke} />
        </svg>
      );
    case 'star':
    default:
      return (
        <svg viewBox="0 0 40 40" className="w-8 h-8" fill="none">
          <circle cx="20" cy="20" r="3" fill={stroke} />
          <line x1="20" y1="6" x2="20" y2="34" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
          <line x1="6" y1="20" x2="34" y2="20" stroke={stroke} strokeWidth="1.1" strokeLinecap="round" />
          <line x1="11" y1="11" x2="29" y2="29" stroke={stroke} strokeWidth="0.8" opacity="0.65" strokeLinecap="round" />
          <line x1="29" y1="11" x2="11" y2="29" stroke={stroke} strokeWidth="0.8" opacity="0.65" strokeLinecap="round" />
        </svg>
      );
  }
}

export function LittleThingsChapter({ content }: LittleThingsChapterProps) {
  const [selectedId, setSelectedId] = useState<string | null>(content.items[0]?.id ?? null);
  const [discovered, setDiscovered] = useState<string[]>(
    content.items[0]?.id ? [content.items[0].id] : []
  );

  const selected = content.items.find((i) => i.id === selectedId) ?? null;

  const handleSelect = (id: string) => {
    setSelectedId(id);
    setDiscovered((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  return (
    <section
      id="little-things"
      className="relative min-h-screen flex flex-col justify-center px-6 sm:px-10 md:px-16 py-28 overflow-hidden"
    >
      {/* Ambient dusty lavender nebula */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[540px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(169,159,196,0.45) 0%, rgba(201,149,155,0.22) 45%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto w-full flex flex-col gap-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-5">
              <span className="h-px w-10 bg-lavender-300/50" />
              <p className="text-[11px] uppercase tracking-[0.26em] text-lavender-200/85">
                {content.eyebrow}
              </p>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light text-ivory-50 leading-tight">
              {content.heading}
            </h2>
            <p className="mt-4 text-sm sm:text-base text-ivory-100/60 max-w-lg leading-relaxed">
              {content.instruction}
            </p>
          </div>

          <p className="text-xs uppercase tracking-[0.22em] text-champagne-300/80 tabular-nums shrink-0">
            {discovered.length} / {content.items.length} discovered
          </p>
        </div>

        {/* Desktop floating constellation field (unconventional, no cards) */}
        <div className="relative hidden md:block w-full h-[460px] rounded-full border border-ivory-100/[0.06] bg-midnight-900/20">
          {/* Delicate connecting thread lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none opacity-25"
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
                  stroke="#E6C792"
                  strokeWidth="0.16"
                  strokeDasharray="1 1.6"
                />
              );
            })}
          </svg>

          {content.items.map((item, idx) => {
            const tone = TONE_MAP[item.tone];
            const isActive = item.id === selectedId;
            const isSeen = discovered.includes(item.id);
            const sizeCls =
              item.size === 'lg' ? 'w-24 h-24' : item.size === 'md' ? 'w-20 h-20' : 'w-16 h-16';

            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                style={{ left: `${item.x}%`, top: `${item.y}%` }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-3 focus-visible:outline-none"
                animate={{
                  y: [0, idx % 2 === 0 ? -9 : 9, 0],
                }}
                transition={{
                  duration: 6 + idx * 0.9,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Reveal note: ${item.label}`}
                aria-pressed={isActive}
              >
                <span
                  className={`${sizeCls} rounded-full border backdrop-blur-md flex items-center justify-center transition-all duration-500 ${
                    isActive
                      ? `${tone.ring} ${tone.glow} bg-ivory-100/[0.08] scale-110`
                      : 'border-ivory-100/20 bg-midnight-900/50 hover:border-champagne-300/50'
                  }`}
                >
                  <MotifGlyph motif={item.motif} stroke={tone.stroke} />
                </span>
                <span
                  className={`flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    isActive
                      ? 'text-champagne-200'
                      : isSeen
                        ? 'text-ivory-100/70'
                        : 'text-ivory-100/45 group-hover:text-ivory-100/80'
                  }`}
                >
                  <span
                    className={`w-1 h-1 rounded-full ${
                      isSeen ? tone.dot : 'bg-ivory-100/30'
                    }`}
                  />
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Mobile organic floating cluster (no rigid card boxes) */}
        <div className="flex md:hidden flex-wrap justify-center gap-6 py-4">
          {content.items.map((item) => {
            const tone = TONE_MAP[item.tone];
            const isActive = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                aria-pressed={isActive}
                className="flex flex-col items-center gap-2 focus-visible:outline-none"
              >
                <span
                  className={`w-16 h-16 rounded-full border backdrop-blur-md flex items-center justify-center transition-all ${
                    isActive
                      ? `${tone.ring} ${tone.glow} bg-ivory-100/[0.08] scale-105`
                      : 'border-ivory-100/20 bg-midnight-900/50'
                  }`}
                >
                  <MotifGlyph motif={item.motif} stroke={tone.stroke} />
                </span>
                <span
                  className={`text-[10px] uppercase tracking-[0.18em] ${
                    isActive ? 'text-champagne-200' : 'text-ivory-100/60'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Floating editorial whisper reveal */}
        <div className="min-h-[120px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {selected && (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 14, filter: 'blur(4px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="relative max-w-2xl text-center px-6 py-6 border-y border-champagne-300/25"
              >
                <p className="text-[10px] uppercase tracking-[0.28em] text-mutedRose-300 mb-3">
                  {selected.label}
                </p>
                <p className="font-serif italic text-2xl sm:text-3xl md:text-4xl text-ivory-50 leading-snug">
                  “{selected.message}”
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedId(null)}
                  aria-label="Hide revealed message"
                  className="hidden sm:inline-flex absolute right-0 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full items-center justify-center text-ivory-100/35 hover:text-champagne-200 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
