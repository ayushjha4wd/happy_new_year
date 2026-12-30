import { motion } from 'framer-motion';
import type { SiteConfig } from '../config/siteConfig';

interface IntentionsChapterProps {
  content: SiteConfig['intentions'];
}

export function IntentionsChapter({ content }: IntentionsChapterProps) {
  return (
    <section
      id="intentions"
      className="relative min-h-screen flex items-center px-6 sm:px-10 md:px-16 py-32 overflow-hidden text-midnight-900"
      style={{
        background:
          'linear-gradient(180deg, #EDE4D8 0%, #F7F1E7 42%, #F3E9E2 78%, #E7DCD5 100%)',
      }}
    >
      {/* Subtle warm editorial sun-wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full opacity-45 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(201,149,155,0.38) 0%, rgba(230,199,146,0.28) 50%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="h-px w-10 bg-mutedRose-500/50" />
          <p className="text-[11px] uppercase tracking-[0.26em] text-mutedRose-500">
            {content.eyebrow}
          </p>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-3xl sm:text-4xl md:text-5xl text-midnight-900/80 mb-14 md:mb-20 max-w-2xl"
        >
          {content.heading}
        </motion.h2>

        {/* Minimalist magazine lines with numbered marginalia */}
        <div className="border-t border-midnight-900/12">
          {content.lines.map((line, idx) => (
            <motion.div
              key={`${idx}-${line.slice(0, 12)}`}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: 0.85,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-8 md:py-10 border-b border-midnight-900/12 items-baseline"
            >
              <span className="md:col-span-2 text-xs tracking-[0.24em] text-mutedRose-500 tabular-nums">
                0{idx + 1}
              </span>
              <p
                className={`md:col-span-10 font-serif text-2xl sm:text-4xl md:text-[2.6rem] leading-[1.2] ${
                  idx === content.lines.length - 1
                    ? 'italic text-midnight-900 font-medium'
                    : 'text-midnight-900/88 font-normal'
                }`}
              >
                {line}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-12 font-hand text-2xl sm:text-3xl text-mutedRose-500 text-right"
        >
          {content.closingNote}
        </motion.p>
      </div>
    </section>
  );
}
