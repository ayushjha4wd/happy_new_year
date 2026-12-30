import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MagicObjectGlyph } from './FloralArt';
import type { SiteConfig } from '../config/siteConfig';

interface MagicChapterProps {
  content: SiteConfig['magic'];
}

export function MagicChapter({ content }: MagicChapterProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const selected = content.items.find((i) => i.id === selectedId) ?? null;

  return (
    <section
      id="magic"
      className="relative min-h-[92vh] flex flex-col items-center justify-center px-6 sm:px-10 py-28 overflow-hidden text-wine-900"
      style={{
        background:
          'linear-gradient(180deg, #F0C9D1 0%, #F7E1E4 48%, #FFF5ED 100%)',
      }}
    >
      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col items-center text-center gap-12">
        <div className="flex flex-col items-center gap-4">
          <div className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.28em] text-crimson-600">
            <span className="h-px w-8 bg-crimson-600/45" />
            <span>{content.eyebrow}</span>
            <span className="h-px w-8 bg-crimson-600/45" />
          </div>
          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-medium text-wine-900">
            {content.heading}
          </h2>
          <p className="text-sm sm:text-base text-wine-900/70 max-w-md">
            {content.hint}
          </p>
        </div>

        {/* 5 visually distinct interactive keepsake emblems */}
        <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-10">
          {content.items.map((item, idx) => {
            const active = item.id === selectedId;
            return (
              <motion.button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                whileHover={{ y: -8, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                animate={{
                  y: active ? -6 : [0, idx % 2 === 0 ? -5 : 5, 0],
                }}
                transition={{
                  duration: 3.8 + idx * 0.4,
                  repeat: active ? 0 : Infinity,
                  ease: 'easeInOut',
                }}
                aria-label={item.label}
                aria-pressed={active}
                className="group flex flex-col items-center gap-3 focus-visible:outline-none"
              >
                <span
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center border transition-all duration-500 ${
                    active
                      ? 'bg-wine-900 border-champagne-400 shadow-[0_20px_50px_rgba(92,20,45,0.42)]'
                      : 'bg-wine-900/88 border-wine-900/20 shadow-[0_14px_34px_rgba(92,20,45,0.24)] group-hover:border-champagne-400'
                  }`}
                >
                  <MagicObjectGlyph kind={item.kind} active={active} />
                </span>
                <span
                  className={`text-[11px] uppercase tracking-[0.2em] transition-colors ${
                    active
                      ? 'text-crimson-600 font-semibold'
                      : 'text-wine-900/65 group-hover:text-wine-900'
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Surprise message reveal */}
        <div className="min-h-[140px] flex items-center justify-center w-full max-w-2xl">
          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={selected.id}
                initial={{ opacity: 0, y: 16, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.97 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="px-6 py-6 border-y border-crimson-600/25 w-full"
              >
                <p className="text-[10px] uppercase tracking-[0.3em] text-crimson-600 mb-3">
                  {selected.eyebrow}
                </p>
                <p className="font-hand text-3xl sm:text-4xl text-wine-900 leading-snug">
                  “{selected.message}”
                </p>
              </motion.div>
            ) : (
              <motion.p
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="font-serif italic text-xl text-wine-900/50"
              >
                Choose any glowing keepsake above...
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
