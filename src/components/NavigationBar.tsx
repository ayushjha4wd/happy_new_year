import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Music2, SlidersHorizontal, VolumeX, X } from 'lucide-react';

export interface NavChapter {
  id: string;
  label: string;
}

interface NavigationBarProps {
  chapters: NavChapter[];
  activeId: string;
  yearLabel: string;
  musicPlaying: boolean;
  onOpenAudio: () => void;
  onOpenCustomize: () => void;
}

export function NavigationBar({
  chapters,
  activeId,
  yearLabel,
  musicPlaying,
  onOpenAudio,
  onOpenCustomize,
}: NavigationBarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isLightSection = activeId === 'intentions';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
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
          className={`max-w-6xl mx-auto flex items-center justify-between gap-4 rounded-full px-4 md:px-6 py-2.5 transition-all duration-500 border ${
            isLightSection
              ? 'bg-ivory-50/75 text-midnight-900 border-midnight-900/10 backdrop-blur-md shadow-sm'
              : scrolled
                ? 'bg-midnight-900/65 text-ivory-100 border-champagne-400/20 backdrop-blur-md shadow-lg shadow-black/20'
                : 'bg-transparent text-ivory-100 border-transparent'
          }`}
        >
          <button
            type="button"
            onClick={() => jumpTo('opening')}
            className="flex items-center gap-2.5 text-left group focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-champagne-300 rounded-full px-1"
          >
            <span
              className={`inline-block w-1.5 h-1.5 rounded-full transition-colors ${
                isLightSection ? 'bg-mutedRose-500' : 'bg-champagne-300'
              }`}
            />
            <span className="font-serif text-lg tracking-wider">
              {yearLabel}
            </span>
            <span
              className={`hidden sm:inline text-[11px] uppercase tracking-editorial transition-opacity ${
                isLightSection ? 'text-midnight-900/60' : 'text-ivory-100/55'
              }`}
            >
              A Beautiful Beginning
            </span>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenAudio}
              aria-label="Open sound and music controls"
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs tracking-wide transition-colors border ${
                isLightSection
                  ? 'border-midnight-900/15 hover:bg-midnight-900/5 text-midnight-900'
                  : 'border-champagne-400/25 hover:bg-champagne-400/10 text-champagne-200'
              }`}
            >
              {musicPlaying ? (
                <Music2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 opacity-80" />
              )}
              <span className="hidden sm:inline">
                {musicPlaying ? 'Sound On' : 'Sound'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenCustomize}
              aria-label="Personalize messages and settings"
              className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs tracking-wide transition-colors border ${
                isLightSection
                  ? 'border-midnight-900/15 hover:bg-midnight-900/5 text-midnight-900'
                  : 'border-ivory-100/20 hover:bg-ivory-100/10 text-ivory-100/85'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Edit</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open chapter menu"
              className={`md:hidden inline-flex items-center justify-center w-8 h-8 rounded-full border transition-colors ${
                isLightSection
                  ? 'border-midnight-900/15 text-midnight-900'
                  : 'border-ivory-100/20 text-ivory-100'
              }`}
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Quiet vertical chapter rail on desktop */}
      <nav
        aria-label="Chapters"
        className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-4"
      >
        {chapters.map((chapter) => {
          const active = chapter.id === activeId;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              className="group flex items-center gap-3 focus-visible:outline-none"
              aria-label={`Go to ${chapter.label}`}
              aria-current={active ? 'location' : undefined}
            >
              <span
                className={`text-[10px] uppercase tracking-editorial transition-all duration-300 ${
                  active
                    ? isLightSection
                      ? 'opacity-100 text-midnight-900'
                      : 'opacity-100 text-champagne-200'
                    : isLightSection
                      ? 'opacity-0 group-hover:opacity-75 text-midnight-900'
                      : 'opacity-0 group-hover:opacity-75 text-ivory-100'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? isLightSection
                      ? 'w-2 h-2 bg-midnight-900 shadow-[0_0_0_4px_rgba(16,22,43,0.12)]'
                      : 'w-2 h-2 bg-champagne-300 shadow-[0_0_12px_rgba(243,217,164,0.8)]'
                    : isLightSection
                      ? 'w-1.5 h-1.5 bg-midnight-900/25 group-hover:bg-midnight-900/60'
                      : 'w-1.5 h-1.5 bg-ivory-100/25 group-hover:bg-champagne-300/70'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile full-height translucent menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-midnight-950/92 backdrop-blur-xl flex flex-col justify-between p-8 md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl text-champagne-200">
                {yearLabel}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close chapter menu"
                className="w-10 h-10 rounded-full border border-ivory-100/20 flex items-center justify-center text-ivory-100"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-5">
              {chapters.map((chapter, idx) => (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => jumpTo(chapter.id)}
                  className="text-left flex items-baseline gap-4 group"
                >
                  <span className="text-xs text-champagne-400/70 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className={`font-serif text-3xl transition-colors ${
                      chapter.id === activeId
                        ? 'text-champagne-200 italic'
                        : 'text-ivory-100/80 group-hover:text-champagne-200'
                    }`}
                  >
                    {chapter.label}
                  </span>
                </button>
              ))}
            </div>

            <p className="text-xs text-ivory-100/45 tracking-wide">
              Quietly crafted for a new year.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
