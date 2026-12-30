import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { HeroRose } from './FloralArt';
import type { SiteConfig } from '../config/siteConfig';

interface OpeningRoseProps {
  content: SiteConfig['opening'];
  onDiscover: () => void;
}

export function OpeningRose({ content, onDiscover }: OpeningRoseProps) {
  const [bloomed, setBloomed] = useState(false);

  const handleClick = () => {
    setBloomed(true);
    onDiscover();
  };

  return (
    <section
      id="opening"
      className="relative min-h-[92vh] sm:min-h-screen flex flex-col items-center justify-center px-6 py-16 text-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 50% 34%, #5C142D 0%, #350B1B 46%, #1B040D 100%)',
      }}
    >
      {/* Dramatic velvet vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, transparent 25%, rgba(16,2,8,0.68) 100%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center gap-4 sm:gap-5">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.15 }}
          className="font-script text-3xl sm:text-4xl text-champagne-200/95 tracking-wide"
        >
          {content.invitation}
        </motion.p>

        {/* Single Blooming Red Rose */}
        <motion.button
          type="button"
          onClick={handleClick}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Bloom the rose and discover your surprise"
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne-300/50 rounded-full"
        >
          <HeroRose bloomed={bloomed} />
        </motion.button>

        <div className="space-y-3 mt-1">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-normal text-3xl sm:text-5xl leading-tight text-warmIvory-50 text-balance"
          >
            {content.lineOne}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 1.45, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif italic text-xl sm:text-2xl text-blush-200/90 leading-snug"
          >
            {content.lineTwo}
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 2.05 }}
          className="pt-3"
        >
          <button
            type="button"
            onClick={handleClick}
            className="group inline-flex items-center gap-3 rounded-full border border-champagne-400/55 bg-wine-900/55 backdrop-blur-sm px-9 py-3.5 text-xs uppercase tracking-[0.26em] text-champagne-200 shadow-[0_12px_40px_rgba(0,0,0,0.45)] transition-all duration-500 hover:bg-crimson-600/45 hover:border-champagne-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-champagne-300"
          >
            <span>{content.ctaLabel}</span>
            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-500 group-hover:translate-y-0.5" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}
