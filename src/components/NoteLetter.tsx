import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface NoteLetterProps {
  content: SiteConfig['note'];
  creatorName: string;
}

export function NoteLetter({ content, creatorName }: NoteLetterProps) {
  const [replayKey, setReplayKey] = useState(0);

  return (
    <section
      id="note"
      className="relative flex flex-col items-center justify-center px-6 sm:px-10 py-16 sm:py-20 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 20% 30%, rgba(216,183,121,0.16) 0%, transparent 45%), radial-gradient(circle at 82% 72%, rgba(143,36,68,0.45) 0%, transparent 50%), #280713',
      }}
    >
      {/* Candlelight halos flanking the handwritten letter */}
      <div
        aria-hidden="true"
        className="candle-glow pointer-events-none absolute left-[8%] top-[28%] w-72 h-72 rounded-full blur-[95px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245,228,190,0.48) 0%, rgba(216,183,121,0.18) 55%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="candle-glow pointer-events-none absolute right-[8%] bottom-[22%] w-64 h-64 rounded-full blur-[90px]"
        style={{
          animationDelay: '1.8s',
          background:
            'radial-gradient(circle, rgba(240,201,209,0.4) 0%, rgba(143,36,68,0.22) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-3xl w-full flex flex-col items-center">
        <div className="flex items-center gap-4 mb-6 sm:mb-8">
          <span className="h-px w-8 bg-champagne-400/50" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-300/85">
            {content.eyebrow}
          </p>
          <span className="h-px w-8 bg-champagne-400/50" />
        </div>

        {/* Luxury warm ivory handwritten letter */}
        <article className="relative w-full letter-paper text-wine-900 rounded-sm px-6 sm:px-12 py-9 sm:py-12 shadow-[0_34px_90px_rgba(0,0,0,0.58)] border border-champagne-400/45 -rotate-[0.4deg]">
          {/* Crimson wax seal badge */}
          <div
            aria-hidden="true"
            className="absolute -top-6 right-8 sm:right-12 w-12 h-12 rounded-full flex items-center justify-center shadow-[0_10px_28px_rgba(53,11,27,0.45)] border-2 border-champagne-300/80"
            style={{
              background:
                'radial-gradient(circle at 35% 30%, #A63053 0%, #5C142D 78%, #350B1B 100%)',
            }}
          >
            <span className="font-serif text-lg text-champagne-200">
              {creatorName.charAt(0).toUpperCase() || 'A'}
            </span>
          </div>

          {/* Inner invitation border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 border border-wine-900/10"
          />

          <div key={replayKey} className="relative z-10 flex flex-col gap-4 sm:gap-5">
            <h2 className="font-script text-4xl sm:text-5xl text-crimson-600 border-b border-wine-900/10 pb-3">
              {content.heading}
            </h2>

            <motion.p
              initial={{ opacity: 0, x: -6 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.7 }}
              className="font-hand text-3xl sm:text-4xl text-wine-900"
            >
              {content.greeting}
            </motion.p>

            {/* Progressive letter-writing feel */}
            <div className="flex flex-col gap-3.5 max-w-prose">
              {content.paragraphs.map((para, idx) => (
                <motion.p
                  key={`${replayKey}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.1 + idx * 0.14,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="font-hand text-[1.45rem] sm:text-[1.72rem] leading-[1.55] text-wine-900/90"
                >
                  {para}
                </motion.p>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.7,
                delay: 0.15 + content.paragraphs.length * 0.14,
              }}
              className="pt-6 border-t border-wine-900/10 flex flex-col gap-1.5"
            >
              <p className="font-serif italic text-2xl sm:text-3xl text-crimson-600">
                {content.closing}
              </p>
              <p className="font-hand text-2xl sm:text-3xl text-wine-900/85 mt-2">
                {content.signoff}
              </p>
              <p className="font-script text-5xl sm:text-6xl text-crimson-600 leading-none">
                {creatorName} ❤️
              </p>
            </motion.div>
          </div>
        </article>

        <button
          type="button"
          onClick={() => setReplayKey((k) => k + 1)}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-champagne-400/25 bg-wine-900/45 px-5 py-2 text-[11px] uppercase tracking-[0.22em] text-champagne-200/80 hover:border-champagne-300/60 hover:text-champagne-200 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Replay writing</span>
        </button>
      </div>
    </section>
  );
}
