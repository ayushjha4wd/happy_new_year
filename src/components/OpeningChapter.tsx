import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { Countdown } from './Countdown';
import type { SiteConfig } from '../config/siteConfig';

interface OpeningChapterProps {
  opening: SiteConfig['opening'];
  countdownTargetIso: string;
  themeTagline: string;
  onBegin: () => void;
}

export function OpeningChapter({
  opening,
  countdownTargetIso,
  themeTagline,
  onBegin,
}: OpeningChapterProps) {
  return (
    <section
      id="opening"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 py-24 text-center overflow-hidden"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[520px] rounded-full opacity-35 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(169,159,196,0.34) 0%, rgba(201,149,155,0.18) 42%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-44 bg-gradient-to-t from-midnight-950 to-transparent"
      />

      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-[11px] uppercase tracking-[0.3em] text-champagne-300/75 mb-10"
        >
          A New Page · 2027
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-normal text-4xl sm:text-6xl md:text-[4.6rem] leading-[1.08] text-ivory-50 text-balance"
        >
          {opening.lineOne}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7 font-serif italic text-xl sm:text-2xl md:text-[1.95rem] leading-relaxed text-lavender-200/90 max-w-2xl text-pretty"
        >
          {opening.lineTwo}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 2.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <Countdown targetIso={countdownTargetIso} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 2.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 flex flex-col items-center gap-6"
        >
          <button
            type="button"
            onClick={onBegin}
            className="group inline-flex items-center gap-3 rounded-full border border-champagne-300/45 bg-midnight-900/40 px-9 py-3.5 text-xs uppercase tracking-[0.26em] text-champagne-200 backdrop-blur-sm transition-all duration-500 hover:border-champagne-200 hover:bg-champagne-300/12 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
          >
            <span>{opening.ctaLabel}</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
          </button>

          <p className="text-[11px] tracking-[0.18em] text-ivory-100/40">
            {opening.hint}
          </p>
        </motion.div>
      </div>

      {/* Whispered theme line anchored near the bottom */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 3.1 }}
        className="relative z-10 mt-16 md:mt-24 max-w-xl text-xs font-light leading-relaxed text-ivory-100/40 italic"
      >
        “{themeTagline}”
      </motion.p>
    </section>
  );
}
