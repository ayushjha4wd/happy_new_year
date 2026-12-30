import { motion } from 'framer-motion';
import { Countdown } from './Countdown';
import { RoseRain } from './RoseRain';
import type { SiteConfig } from '../config/siteConfig';

interface HeroGardenProps {
  content: SiteConfig['hero'];
  countdownTargetIso: string;
  petalsEnabled: boolean;
}

export function HeroGarden({
  content,
  countdownTargetIso,
  petalsEnabled,
}: HeroGardenProps) {
  return (
    <section
      id="hero"
      className="relative min-h-[82vh] flex flex-col items-center justify-center px-6 sm:px-10 py-20 sm:py-24 text-center overflow-hidden"
      style={{
        background:
          'radial-gradient(circle at 22% 28%, rgba(143,36,68,0.52) 0%, transparent 46%), radial-gradient(circle at 78% 24%, rgba(216,183,121,0.18) 0%, transparent 38%), linear-gradient(180deg, #270713 0%, #3E0D20 48%, #2B0815 100%)',
      }}
    >
      {/* Scoped rain of roses in the Hero night garden */}
      <RoseRain enabled={petalsEnabled} density="lush" />

      {/* Glowing nocturnal garden bokeh */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[16%] left-[14%] w-56 h-56 rounded-full bg-champagne-400/12 blur-[70px]" />
        <div className="absolute top-[22%] right-[12%] w-64 h-64 rounded-full bg-dustyRose-400/18 blur-[80px]" />
        <div className="absolute bottom-[18%] left-[38%] w-72 h-72 rounded-full bg-crimson-600/24 blur-[90px]" />
      </div>

      {/* Delicate rose-garden silhouette along bottom edge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-32 sm:h-44 opacity-60"
      >
        <path
          d="M0 155 Q160 110 320 148 T680 132 T1060 145 T1440 120 L1440 220 L0 220 Z"
          fill="#1B040D"
        />
        <g fill="#4E1025" opacity="0.72">
          <circle cx="140" cy="150" r="24" />
          <circle cx="185" cy="162" r="18" />
          <circle cx="1260" cy="144" r="26" />
          <circle cx="1310" cy="158" r="20" />
          <circle cx="380" cy="176" r="17" />
          <circle cx="1050" cy="170" r="19" />
        </g>
        <g fill="#8F2444" opacity="0.5">
          <circle cx="140" cy="148" r="11" />
          <circle cx="1260" cy="142" r="12" />
          <circle cx="1050" cy="168" r="8" />
        </g>
      </svg>

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center gap-5 sm:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85 }}
          className="inline-flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] text-champagne-300/85"
        >
          <span className="h-px w-8 bg-champagne-300/50" />
          <span>A Beautiful New Beginning</span>
          <span className="h-px w-8 bg-champagne-300/50" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif font-medium text-5xl sm:text-7xl md:text-[5.2rem] leading-[1.04] text-balance"
        >
          <span className="gold-shimmer">
            {content.heading.replace(/\s*❤️\s*$/, '')}
          </span>
          {content.heading.includes('❤️') && (
            <span className="inline-block ml-3 text-crimson-400 align-middle text-[0.72em]">
              ❤️
            </span>
          )}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif italic text-2xl sm:text-3xl md:text-[2.1rem] text-blush-200 max-w-3xl leading-snug text-pretty"
        >
          {content.secondaryHeading}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.95, delay: 0.35 }}
          className="text-sm sm:text-base font-light text-warmIvory-100/78 max-w-2xl leading-relaxed text-balance"
        >
          {content.supportingMessage}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.9, delay: 0.45 }}
          className="mt-2"
        >
          <Countdown targetIso={countdownTargetIso} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.55 }}
          className="font-script text-3xl sm:text-4xl text-champagne-200/95 mt-1"
        >
          {content.creatorCredit}
        </motion.p>
      </div>
    </section>
  );
}
