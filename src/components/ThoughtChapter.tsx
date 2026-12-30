import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { SiteConfig } from '../config/siteConfig';

interface ThoughtChapterProps {
  content: SiteConfig['thought'];
}

export function ThoughtChapter({ content }: ThoughtChapterProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const glowX = useTransform(scrollYProgress, [0, 1], ['-18%', '18%']);
  const headingY = useTransform(scrollYProgress, [0, 1], [36, -36]);

  return (
    <section
      ref={sectionRef}
      id="thought"
      className="relative min-h-[100vh] flex items-center px-6 sm:px-10 md:px-16 py-28 overflow-hidden"
    >
      {/* Moving warm champagne light leak */}
      <motion.div
        aria-hidden="true"
        style={{ x: glowX }}
        className="pointer-events-none absolute top-1/3 left-1/4 w-[620px] h-[420px] rounded-full blur-[120px] opacity-30"
      >
        <div
          className="w-full h-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(243,217,164,0.45) 0%, rgba(201,149,155,0.22) 48%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Delicate celestial arc decoration */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 800"
        className="pointer-events-none absolute -right-48 top-1/2 -translate-y-1/2 w-[560px] h-[560px] md:w-[760px] md:h-[760px] opacity-[0.14]"
      >
        <circle
          cx="400"
          cy="400"
          r="290"
          fill="none"
          stroke="#E6C792"
          strokeWidth="0.8"
          strokeDasharray="3 8"
        />
        <circle
          cx="400"
          cy="400"
          r="360"
          fill="none"
          stroke="#A99FC4"
          strokeWidth="0.6"
        />
        <circle cx="195" cy="195" r="3" fill="#F3D9A4" />
      </svg>

      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-4 mb-12 md:mb-16"
        >
          <span className="h-px w-12 bg-champagne-300/45" />
          <p className="text-[11px] uppercase tracking-[0.26em] text-champagne-300/80">
            {content.eyebrow}
          </p>
        </motion.div>

        <motion.div style={{ y: headingY }} className="space-y-8 md:space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="font-serif font-light text-4xl sm:text-6xl md:text-7xl lg:text-[5.5rem] leading-[1.06] text-ivory-100/90 max-w-4xl"
          >
            {content.lineOne}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 1.1, delay: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="md:ml-[18%] font-serif italic font-medium text-4xl sm:text-6xl md:text-7xl lg:text-[5.4rem] leading-[1.05] champagne-sheen max-w-4xl"
          >
            {content.lineTwo}
          </motion.p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0, delay: 0.4 }}
          className="mt-16 md:mt-24 pt-6 border-t border-ivory-100/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs tracking-wide text-ivory-100/50"
        >
          <span className="font-hand text-xl text-champagne-200/80 tracking-normal">
            {content.caption}
          </span>
          <span className="uppercase tracking-[0.22em]">Midnight · 2027</span>
        </motion.div>
      </div>
    </section>
  );
}
