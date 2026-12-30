import { motion } from 'framer-motion';
import type { SiteConfig } from '../config/siteConfig';

interface ThoughtChapterProps {
  content: SiteConfig['thought'];
}

export function ThoughtChapter({ content }: ThoughtChapterProps) {
  return (
    <section
      id="thought"
      className="relative min-h-screen flex items-center px-6 sm:px-10 md:px-16 py-28 overflow-hidden text-wine-900"
      style={{
        background:
          'linear-gradient(170deg, #FFF5ED 0%, #F8EAE2 52%, #ECCFD5 100%)',
      }}
    >
      {/* Soft floral shadow silhouette cast diagonally across the ivory page */}
      <svg
        aria-hidden="true"
        viewBox="0 0 500 500"
        className="pointer-events-none absolute -right-24 -top-16 w-[380px] h-[380px] sm:w-[540px] sm:h-[540px] opacity-[0.09]"
      >
        <g fill="#5C142D">
          <ellipse cx="250" cy="145" rx="46" ry="85" transform="rotate(10 250 250)" />
          <ellipse cx="250" cy="145" rx="44" ry="82" transform="rotate(82 250 250)" />
          <ellipse cx="250" cy="145" rx="44" ry="82" transform="rotate(154 250 250)" />
          <ellipse cx="250" cy="145" rx="44" ry="82" transform="rotate(226 250 250)" />
          <ellipse cx="250" cy="145" rx="44" ry="82" transform="rotate(298 250 250)" />
          <path d="M250 250 C220 330, 175 400, 120 475" stroke="#5C142D" strokeWidth="10" fill="none" />
        </g>
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.85 }}
          className="flex items-center gap-4 mb-12 md:mb-16"
        >
          <span className="h-px w-10 bg-crimson-600/45" />
          <p className="text-[11px] uppercase tracking-[0.28em] text-crimson-600">
            {content.eyebrow}
          </p>
        </motion.div>

        <div className="space-y-8 md:space-y-10">
          {content.lines.map((line, idx) => (
            <motion.p
              key={`${idx}-${line.slice(0, 10)}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{
                duration: 0.9,
                delay: idx * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`font-serif leading-[1.18] ${
                idx === content.lines.length - 1
                  ? 'italic font-medium text-3xl sm:text-5xl md:text-[3.4rem] text-crimson-600 md:ml-[10%]'
                  : idx === 0
                    ? 'text-3xl sm:text-5xl md:text-[3.3rem] text-wine-900'
                    : 'text-2xl sm:text-4xl md:text-[2.75rem] text-wine-900/82 md:ml-[4%]'
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  );
}
