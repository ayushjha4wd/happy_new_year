import { motion } from 'framer-motion';
import type { SiteConfig } from '../config/siteConfig';

interface PossibilitiesSectionProps {
  content: SiteConfig['possibilities'];
}

export function PossibilitiesSection({ content }: PossibilitiesSectionProps) {
  return (
    <section
      id="possibilities"
      className="relative min-h-[92vh] flex items-center px-6 sm:px-10 md:px-16 py-28 overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 75% 28%, rgba(216,183,121,0.14) 0%, transparent 44%), radial-gradient(circle at 22% 76%, rgba(143,36,68,0.48) 0%, transparent 48%), #350B1B',
      }}
    >
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col gap-12">
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-champagne-400/50" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-champagne-300/85">
            {content.eyebrow}
          </p>
        </div>

        <div className="border-t border-champagne-400/18">
          {content.lines.map((line, idx) => (
            <motion.div
              key={`${idx}-${line.slice(0, 10)}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.9,
                delay: idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-7 sm:py-9 border-b border-champagne-400/18 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
            >
              <span className="sm:col-span-2 text-xs tracking-[0.24em] text-champagne-400/65 tabular-nums">
                0{idx + 1}
              </span>
              <p
                className={`sm:col-span-10 font-serif leading-snug ${
                  idx === content.lines.length - 1
                    ? 'italic text-3xl sm:text-5xl text-champagne-200'
                    : 'text-2xl sm:text-4xl text-warmIvory-100/90'
                }`}
              >
                {line}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
