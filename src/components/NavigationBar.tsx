import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export interface NavChapter {
  id: string;
  label: string;
}

interface NavigationBarProps {
  chapters: NavChapter[];
  activeId: string;
  yearLabel: string;
}

export function NavigationBar({
  chapters,
  activeId,
  yearLabel,
}: NavigationBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLight = activeId === 'thought' || activeId === 'magic';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: string) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 px-4 md:px-8' : 'py-5 px-4 md:px-10'
        }`}
      >
        <div
          className={`max-w-6xl mx-auto flex items-center justify-between gap-4 rounded-full px-5 py-2.5 border transition-all duration-500 ${
            isLight
              ? 'bg-warmIvory-50/75 text-wine-900 border-wine-900/12 backdrop-blur-md shadow-sm'
              : scrolled
                ? 'bg-wine-950/70 text-warmIvory-100 border-champagne-400/22 backdrop-blur-md shadow-lg shadow-black/25'
                : 'bg-transparent text-warmIvory-100 border-transparent'
          }`}
        >
          <button
            type="button"
            onClick={() => jumpTo('opening')}
            className="flex items-center gap-2.5 focus-visible:outline-none"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLight ? 'bg-crimson-600' : 'bg-champagne-300'
              }`}
            />
            <span className="font-serif text-lg tracking-wider">{yearLabel}</span>
            <span
              className={`hidden sm:inline text-[10px] uppercase tracking-[0.26em] ${
                isLight ? 'text-wine-900/60' : 'text-champagne-200/70'
              }`}
            >
              A Little Romance
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open chapter menu"
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.22em] border transition-colors ${
              isLight
                ? 'border-wine-900/15 text-wine-900 hover:bg-wine-900/5'
                : 'border-champagne-400/28 text-champagne-200 hover:bg-wine-800/50'
            }`}
          >
            <span className="hidden sm:inline">Chapters</span>
            <Menu className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      {/* Subtle right-side chapter rail on desktop */}
      <nav
        aria-label="Chapters"
        className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5"
      >
        {chapters.map((chapter) => {
          const active = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              aria-label={`Go to ${chapter.label}`}
              aria-current={active ? 'location' : undefined}
              className="group flex items-center gap-2.5 focus-visible:outline-none"
            >
              <span
                className={`text-[9px] uppercase tracking-[0.22em] transition-opacity duration-300 ${
                  active
                    ? isLight
                      ? 'opacity-100 text-crimson-600'
                      : 'opacity-100 text-champagne-200'
                    : isLight
                      ? 'opacity-0 group-hover:opacity-75 text-wine-900'
                      : 'opacity-0 group-hover:opacity-75 text-warmIvory-100'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? isLight
                      ? 'w-2 h-2 bg-crimson-600'
                      : 'w-2 h-2 bg-champagne-300 shadow-[0_0_10px_rgba(232,204,149,0.85)]'
                    : isLight
                      ? 'w-1.5 h-1.5 bg-wine-900/25 group-hover:bg-crimson-600/60'
                      : 'w-1.5 h-1.5 bg-warmIvory-100/28 group-hover:bg-champagne-300/70'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Chapter menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-wine-950/94 backdrop-blur-xl flex flex-col justify-between p-8 sm:p-14"
          >
            <div className="flex items-center justify-between max-w-4xl mx-auto w-full">
              <span className="font-serif text-2xl text-champagne-200">
                Happy New Year {yearLabel}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close chapter menu"
                className="w-10 h-10 rounded-full border border-champagne-400/30 flex items-center justify-center text-warmIvory-100 hover:border-champagne-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4 max-w-4xl mx-auto w-full">
              {chapters.map((chapter, idx) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpTo(chapter.id)}
                  className="text-left flex items-baseline gap-5 group"
                >
                  <span className="text-xs text-champagne-400/65 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className={`font-serif text-3xl sm:text-5xl transition-colors ${
                      chapter.id === activeId
                        ? 'text-champagne-200 italic'
                        : 'text-warmIvory-100/80 group-hover:text-blush-200'
                    }`}
                  >
                    {chapter.label}
                  </span>
                </button>
              ))}
            </div>

            <p className="max-w-4xl mx-auto w-full text-xs tracking-[0.2em] uppercase text-warmIvory-100/40">
              A little surprise crafted with warmth.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
