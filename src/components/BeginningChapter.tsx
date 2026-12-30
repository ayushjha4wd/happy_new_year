import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface BeginningChapterProps {
  content: SiteConfig['beginning'];
  senderName: string;
  onReplay: () => void;
}

export function BeginningChapter({
  content,
  senderName,
  onReplay,
}: BeginningChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end end'],
  });

  // Cinematic sunrise progression tied to scroll
  const sunY = useTransform(scrollYProgress, [0.05, 0.88], ['58%', '8%']);
  const sunScale = useTransform(scrollYProgress, [0.05, 0.88], [0.82, 1.18]);
  const daylightOpacity = useTransform(scrollYProgress, [0.05, 0.65], [0.18, 1]);
  const mountainFarY = useTransform(scrollYProgress, [0, 1], [38, 0]);
  const mountainNearY = useTransform(scrollYProgress, [0, 1], [62, 0]);

  return (
    <section
      ref={sectionRef}
      id="beginning"
      className="relative min-h-[125vh] flex flex-col items-center justify-center px-6 sm:px-10 py-32 text-center overflow-hidden bg-midnight-950"
    >
      {/* Night sky base transitioning smoothly into warm golden sunrise */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: daylightOpacity }}
        className="pointer-events-none absolute inset-0"
      >
        <div
          className="w-full h-full"
          style={{
            background:
              'linear-gradient(180deg, #161C34 0%, #3E3356 26%, #9B6E7A 54%, #DEB086 78%, #F8E4BE 100%)',
          }}
        />
      </motion.div>

      {/* Rising golden sun (outer wrapper centers without conflicting with Framer transform) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center overflow-hidden"
      >
        <motion.div
          style={{ y: sunY, scale: sunScale }}
          className="w-[380px] h-[380px] sm:w-[580px] sm:h-[580px] rounded-full translate-y-1/3"
        >
          <div
            className="w-full h-full rounded-full blur-[28px]"
            style={{
              background:
                'radial-gradient(circle, rgba(255,248,229,0.94) 0%, rgba(243,217,164,0.72) 28%, rgba(230,174,124,0.28) 54%, transparent 72%)',
            }}
          />
        </motion.div>
      </div>

      {/* Distant layered horizon silhouettes */}
      <motion.svg
        aria-hidden="true"
        style={{ y: mountainFarY }}
        viewBox="0 0 1440 280"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-44 sm:h-64 opacity-70"
      >
        <path
          d="M0 170 Q240 90 480 155 T960 128 T1440 165 L1440 280 L0 280 Z"
          fill="#2B223C"
        />
      </motion.svg>
      <motion.svg
        aria-hidden="true"
        style={{ y: mountainNearY }}
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-36 sm:h-52 opacity-90"
      >
        <path
          d="M0 145 Q310 78 650 140 T1240 112 L1440 135 L1440 240 L0 240 Z"
          fill="#101324"
        />
      </motion.svg>

      {/* Editorial final narrative */}
      <div className="relative z-10 max-w-3xl mx-auto flex flex-col items-center gap-12 pt-8 pb-24">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9 }}
          className="text-[11px] uppercase tracking-[0.28em] text-ivory-50/80"
        >
          {content.eyebrow}
        </motion.p>

        {/* Three poetic beat lines */}
        <div className="flex flex-col items-center gap-4">
          {content.stanzas.map((line, idx) => (
            <motion.p
              key={`${idx}-${line}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.45 }}
              transition={{
                duration: 0.95,
                delay: idx * 0.25,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`font-serif leading-tight ${
                idx === content.stanzas.length - 1
                  ? 'italic text-3xl sm:text-5xl text-champagne-200 drop-shadow-[0_4px_24px_rgba(11,16,32,0.55)]'
                  : 'text-2xl sm:text-4xl text-ivory-50/90'
              }`}
            >
              {line}
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 max-w-2xl text-base sm:text-lg font-light leading-relaxed text-ivory-50/92 drop-shadow-[0_2px_14px_rgba(11,16,32,0.55)]"
        >
          {content.messageParagraphs.map((para, idx) => (
            <p key={`${idx}-${para.slice(0, 10)}`}>{para}</p>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 pt-10 border-t border-ivory-50/25 w-full max-w-xl flex flex-col items-center gap-4"
        >
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl tracking-[0.08em] text-ivory-50 drop-shadow-[0_4px_26px_rgba(11,16,32,0.5)]">
            {content.headline}
          </h2>
          <p className="font-serif italic text-xl sm:text-2xl text-ivory-50/90">
            {content.wishLine}
          </p>
          <p className="mt-3 font-hand text-3xl sm:text-4xl text-champagne-200 drop-shadow-[0_2px_14px_rgba(11,16,32,0.6)]">
            {content.signoffPrefix} {senderName} ❤️
          </p>
        </motion.div>

        <motion.button
          type="button"
          onClick={onReplay}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0, delay: 0.7 }}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-ivory-50/35 bg-midnight-950/35 backdrop-blur-sm px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] text-ivory-50/90 hover:bg-midnight-950/55 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{content.replayLabel}</span>
        </motion.button>
      </div>
    </section>
  );
}
