import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { RoseRain } from './RoseRain';
import type { SiteConfig } from '../config/siteConfig';

interface SunriseFinaleProps {
  content: SiteConfig['finale'];
  creatorName: string;
  petalsEnabled: boolean;
  onReplay: () => void;
  onOpenEditor: () => void;
}

export function SunriseFinale({
  content,
  creatorName,
  petalsEnabled,
  onReplay,
  onOpenEditor,
}: SunriseFinaleProps) {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end end'],
  });

  const sunriseOpacity = useTransform(scrollYProgress, [0.05, 0.65], [0.22, 1]);
  const sunY = useTransform(scrollYProgress, [0.05, 0.88], ['52%', '4%']);
  const sunScale = useTransform(scrollYProgress, [0.05, 0.88], [0.8, 1.15]);

  return (
    <section
      ref={ref}
      id="finale"
      className="relative min-h-[88vh] flex flex-col items-center justify-center px-6 sm:px-10 py-20 sm:py-24 text-center overflow-hidden bg-wine-950"
    >
      {/* Rose garden sky melting into warm golden sunrise */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: sunriseOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(180deg, #350B1B 0%, #6A1B38 26%, #B46A7D 52%, #DFAA7C 76%, #F8E3B8 100%)',
          }}
        />
      </motion.div>

      {/* Scoped rain of roses across the sunrise finale */}
      <RoseRain enabled={petalsEnabled} density="gentle" />

      {/* Dead-center rising golden sun (flex wrapper avoids transform conflict) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden"
      >
        <motion.div
          style={{ y: sunY, scale: sunScale }}
          className="w-[380px] h-[380px] sm:w-[600px] sm:h-[600px] rounded-full translate-y-1/3"
        >
          <div
            className="w-full h-full rounded-full blur-[28px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,250,234,0.96) 0%, rgba(245,220,166,0.75) 30%, rgba(216,162,118,0.28) 56%, transparent 72%)',
            }}
          />
        </motion.div>
      </div>

      {/* Layered rose garden horizon hills */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-40 sm:h-56 opacity-80"
      >
        <path
          d="M0 145 Q280 78 580 138 T1180 112 L1440 130 L1440 240 L0 240 Z"
          fill="#4A1228"
        />
        <path
          d="M0 175 Q340 115 720 172 T1440 148 L1440 240 L0 240 Z"
          fill="#220611"
        />
      </svg>

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-6 sm:gap-7 pb-10">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="text-[11px] uppercase tracking-[0.3em] text-champagne-200/90"
        >
          {content.intro}
        </motion.p>

        <div className="flex flex-col gap-2.5">
          {content.lines.map((line, idx) => (
            <motion.p
              key={`${idx}-${line.slice(0, 10)}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.9,
                delay: idx * 0.16,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-serif text-xl sm:text-3xl text-warmIvory-50/95 leading-snug drop-shadow-[0_2px_14px_rgba(33,6,16,0.45)]"
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.05, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="mt-3 pt-7 border-t border-warmIvory-50/28 w-full max-w-2xl flex flex-col items-center gap-3"
        >
          <h2 className="font-serif font-medium text-4xl sm:text-6xl tracking-[0.06em] text-warmIvory-50 drop-shadow-[0_4px_26px_rgba(33,6,16,0.5)]">
            {content.headline}
          </h2>
          <p className="font-serif italic text-2xl sm:text-3xl text-champagne-200 drop-shadow-[0_2px_16px_rgba(33,6,16,0.55)]">
            {content.finalMessage}
          </p>
          <div className="mt-3 flex flex-col items-center gap-1">
            <p className="font-hand text-2xl sm:text-3xl text-warmIvory-50/90">
              {content.signoffLine}
            </p>
            <p className="font-script text-5xl sm:text-6xl text-champagne-200 drop-shadow-[0_3px_18px_rgba(33,6,16,0.6)]">
              {creatorName} ❤️
            </p>
          </div>
        </motion.div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReplay}
            className="inline-flex items-center gap-2 rounded-full border border-warmIvory-50/35 bg-wine-950/40 backdrop-blur-sm px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] text-warmIvory-50/90 hover:bg-wine-950/60 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{content.replayLabel}</span>
          </button>
        </div>

        {/* Discreet creator-only personalize trigger kept separate from visitor experience */}
        <button
          type="button"
          onClick={onOpenEditor}
          aria-label="Open creator personalization panel"
          className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-wine-900/20 bg-wine-950/35 backdrop-blur-sm px-4 py-1.5 text-[10px] uppercase tracking-[0.24em] text-warmIvory-50/80 hover:bg-wine-950/55 hover:text-champagne-200 transition-colors"
        >
          <SlidersHorizontal className="w-3 h-3" />
          <span>Personalize</span>
        </button>
      </div>
    </section>
  );
}
