import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';
import type { ChapterFlags, SiteConfig } from '../config/siteConfig';

interface CustomizeDrawerProps {
  open: boolean;
  config: SiteConfig;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

const CHAPTER_TOGGLES: Array<{ key: keyof ChapterFlags; label: string }> = [
  { key: 'hero', label: 'Hero — New Beginning' },
  { key: 'thought', label: 'A Little Thought' },
  { key: 'littleThings', label: 'The Little Things' },
  { key: 'note', label: 'A Little Note' },
  { key: 'wishes', label: 'Little Wishes, Big Dreams' },
  { key: 'magic', label: 'Pick A Little Something' },
  { key: 'possibilities', label: 'No Rush, Just Possibilities' },
  { key: 'finale', label: 'Sunrise Finale' },
];

export function CustomizeDrawer({
  open,
  config,
  onUpdate,
  onReset,
  onClose,
}: CustomizeDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="fixed inset-0 z-[80] bg-wine-950/75 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Personalize messages and settings"
            className="w-full max-w-md h-full bg-wine-900 border-l border-champagne-400/25 flex flex-col shadow-2xl"
          >
            <header className="flex items-center justify-between px-6 py-5 border-b border-warmIvory-100/10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-300/80">
                  Creator Controls
                </p>
                <h2 className="font-serif text-2xl text-warmIvory-50">
                  Personalize Experience
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close personalization panel"
                className="w-9 h-9 rounded-full border border-warmIvory-100/15 flex items-center justify-center text-warmIvory-100/75 hover:text-warmIvory-50"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-7 text-sm">
              {/* Creator name only — never asks for recipient's name */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="cfg-creator"
                  className="text-[11px] uppercase tracking-[0.22em] text-champagne-300/85"
                >
                  Created By
                </label>
                <input
                  id="cfg-creator"
                  type="text"
                  value={config.creatorName}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      creatorName: e.target.value,
                    }))
                  }
                  className="rounded-lg bg-wine-950/75 border border-warmIvory-100/15 px-3.5 py-2 text-warmIvory-50 focus:outline-none focus:border-champagne-300/60"
                />
              </div>

              {/* Letter editor */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="cfg-letter"
                  className="text-[11px] uppercase tracking-[0.22em] text-champagne-300/85"
                >
                  Handwritten Letter (one paragraph per line)
                </label>
                <textarea
                  id="cfg-letter"
                  rows={5}
                  value={config.note.paragraphs.join('\n')}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      note: {
                        ...prev.note,
                        paragraphs: e.target.value.split('\n'),
                      },
                    }))
                  }
                  className="rounded-lg bg-wine-950/75 border border-warmIvory-100/15 px-3.5 py-2 text-warmIvory-50 leading-relaxed focus:outline-none focus:border-champagne-300/60"
                />
              </div>

              {/* Floral thoughts */}
              <div className="flex flex-col gap-2.5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-300/85">
                  The Little Things (Floral Thoughts)
                </p>
                {config.littleThings.items.map((item, idx) => (
                  <div key={item.id} className="flex flex-col gap-1">
                    <span className="text-[11px] text-blush-200/70">
                      {item.label}
                    </span>
                    <input
                      type="text"
                      value={item.thought}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.littleThings.items];
                          next[idx] = { ...next[idx], thought: e.target.value };
                          return {
                            ...prev,
                            littleThings: { ...prev.littleThings, items: next },
                          };
                        })
                      }
                      className="rounded-lg bg-wine-950/75 border border-warmIvory-100/15 px-3 py-1.5 text-warmIvory-50 focus:outline-none focus:border-champagne-300/60"
                    />
                  </div>
                ))}
              </div>

              {/* Wishes */}
              <div className="flex flex-col gap-2.5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-300/85">
                  Wishes
                </p>
                {config.wishes.items.map((item, idx) => (
                  <input
                    key={item.id}
                    type="text"
                    value={item.wish}
                    onChange={(e) =>
                      onUpdate((prev) => {
                        const next = [...prev.wishes.items];
                        next[idx] = { ...next[idx], wish: e.target.value };
                        return {
                          ...prev,
                          wishes: { ...prev.wishes, items: next },
                        };
                      })
                    }
                    className="rounded-lg bg-wine-950/75 border border-warmIvory-100/15 px-3 py-1.5 text-warmIvory-50 focus:outline-none focus:border-champagne-300/60"
                  />
                ))}
              </div>

              {/* Atmosphere toggles */}
              <div className="flex flex-col gap-2">
                <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-300/85">
                  Atmosphere
                </p>
                <label className="flex items-center justify-between py-1.5 text-warmIvory-100/85 cursor-pointer">
                  <span>Falling Rose Petals</span>
                  <input
                    type="checkbox"
                    checked={config.effects.petals}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        effects: { ...prev.effects, petals: e.target.checked },
                      }))
                    }
                    className="accent-[#D8B779] w-4 h-4 rounded"
                  />
                </label>
                <label className="flex items-center justify-between py-1.5 text-warmIvory-100/85 cursor-pointer">
                  <span>Golden Particles</span>
                  <input
                    type="checkbox"
                    checked={config.effects.goldParticles}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        effects: {
                          ...prev.effects,
                          goldParticles: e.target.checked,
                        },
                      }))
                    }
                    className="accent-[#D8B779] w-4 h-4 rounded"
                  />
                </label>
              </div>

              {/* Chapter visibility */}
              <div className="flex flex-col gap-1.5">
                <p className="text-[11px] uppercase tracking-[0.22em] text-champagne-300/85">
                  Chapters
                </p>
                {CHAPTER_TOGGLES.map((ch) => (
                  <label
                    key={ch.key}
                    className="flex items-center justify-between py-1.5 border-b border-warmIvory-100/5 text-warmIvory-100/80 cursor-pointer"
                  >
                    <span>{ch.label}</span>
                    <input
                      type="checkbox"
                      checked={config.chapters[ch.key]}
                      onChange={(e) =>
                        onUpdate((prev) => ({
                          ...prev,
                          chapters: {
                            ...prev.chapters,
                            [ch.key]: e.target.checked,
                          },
                        }))
                      }
                      className="accent-[#D8B779] w-4 h-4 rounded"
                    />
                  </label>
                ))}
              </div>
            </div>

            <footer className="px-6 py-4 border-t border-warmIvory-100/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 rounded-full border border-warmIvory-100/20 px-4 py-2 text-xs text-warmIvory-100/70 hover:text-warmIvory-50 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset defaults
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-champagne-400/20 border border-champagne-300/55 px-5 py-2 text-xs uppercase tracking-[0.2em] text-champagne-200 hover:bg-champagne-400/30 transition-colors"
              >
                Done
              </button>
            </footer>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
