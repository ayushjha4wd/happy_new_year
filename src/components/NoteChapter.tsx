import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface NoteChapterProps {
  content: SiteConfig['note'];
  senderName: string;
}

export function NoteChapter({ content, senderName }: NoteChapterProps) {
  const [surpriseOpen, setSurpriseOpen] = useState(false);

  return (
    <section
      id="note"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 sm:px-10 py-28 overflow-hidden"
    >
      {/* Candlelight soft warm halo behind stationery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[480px] rounded-full blur-[130px] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(243,217,164,0.45) 0%, rgba(201,149,155,0.2) 50%, transparent 72%)',
        }}
      />

      <div className="relative z-10 max-w-3xl w-full flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-4 mb-12"
        >
          <span className="h-px w-8 bg-champagne-300/45" />
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-300/85">
            {content.eyebrow}
          </p>
          <span className="h-px w-8 bg-champagne-300/45" />
        </motion.div>

        {/* Warm ivory editorial letter sheet */}
        <motion.article
          initial={{ opacity: 0, y: 34, rotate: -0.8 }}
          whileInView={{ opacity: 1, y: 0, rotate: -0.4 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full paper-surface text-midnight-900 rounded-sm px-7 sm:px-14 py-12 sm:py-16 shadow-[0_32px_90px_rgba(0,0,0,0.52)] border border-champagne-500/30"
        >
          {/* Minimalist embossed corner hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-5 border border-midnight-900/[0.08]"
          />

          <div className="relative z-10 flex flex-col gap-7">
            <div className="flex items-center justify-between gap-4 border-b border-midnight-900/10 pb-5">
              <h2 className="font-serif italic text-2xl sm:text-3xl text-midnight-900">
                {content.heading}
              </h2>
              <span className="w-9 h-9 rounded-full border border-mutedRose-400/50 flex items-center justify-center font-serif text-sm text-mutedRose-500 shrink-0">
                {senderName.charAt(0).toUpperCase() || 'A'}
              </span>
            </div>

            <div className="flex flex-col gap-6 max-w-prose">
              {content.paragraphs.map((paragraph, idx) => (
                <p
                  key={`${idx}-${paragraph.slice(0, 12)}`}
                  className="font-serif text-xl sm:text-[1.45rem] leading-[1.7] text-midnight-900/88"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="pt-6 flex items-end justify-end">
              <p className="font-hand text-3xl sm:text-4xl text-midnight-900/90">
                {content.signaturePrefix} {senderName}
              </p>
            </div>
          </div>
        </motion.article>

        {/* Subtle optional hidden surprise trigger */}
        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={() => setSurpriseOpen((prev) => !prev)}
            aria-expanded={surpriseOpen}
            className="group inline-flex items-center gap-2 rounded-full border border-ivory-100/15 bg-midnight-900/40 px-5 py-2 text-[11px] uppercase tracking-[0.22em] text-champagne-200/75 hover:border-champagne-300/45 hover:text-champagne-200 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 transition-transform duration-500 group-hover:rotate-12" />
            <span>{surpriseOpen ? 'Close postscript' : content.surpriseLabel}</span>
          </button>

          <AnimatePresence>
            {surpriseOpen && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="max-w-lg text-center font-hand text-2xl sm:text-[1.7rem] leading-snug text-champagne-200/90 px-4"
              >
                {content.surpriseMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
