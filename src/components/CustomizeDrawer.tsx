import { AnimatePresence, motion } from 'framer-motion';
import { RotateCcw, X } from 'lucide-react';
import type { ChapterVisibility, SiteConfig } from '../config/siteConfig';

interface CustomizeDrawerProps {
  open: boolean;
  config: SiteConfig;
  onUpdate: (updater: (prev: SiteConfig) => SiteConfig) => void;
  onReset: () => void;
  onClose: () => void;
}

const CHAPTER_LABELS: Array<{ key: keyof ChapterVisibility; label: string }> = [
  { key: 'thought', label: 'I · A Little Thought' },
  { key: 'littleThings', label: 'II · Little Things Matter' },
  { key: 'intentions', label: 'III · Good Intentions' },
  { key: 'possibilities', label: 'IV · Possibilities' },
  { key: 'note', label: 'V · A Little Note' },
  { key: 'beginning', label: 'VI · Sunrise Finale' },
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
          className="fixed inset-0 z-[80] bg-midnight-950/70 backdrop-blur-sm flex justify-end"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Personalize messages and settings"
            className="w-full max-w-md h-full bg-midnight-900 border-l border-champagne-300/20 flex flex-col shadow-2xl"
          >
            <header className="flex items-center justify-between px-6 py-5 border-b border-ivory-100/10">
              <div>
                <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-300/80">
                  Configuration
                </p>
                <h2 className="font-serif text-2xl text-ivory-50">
                  Edit Experience
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close editor"
                className="w-9 h-9 rounded-full border border-ivory-100/15 flex items-center justify-center text-ivory-100/75 hover:text-ivory-50"
              >
                <X className="w-4 h-4" />
              </button>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-7 text-sm">
              {/* Sender signature (never asks for recipient name) */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="cfg-sender-name"
                  className="text-[11px] uppercase tracking-[0.2em] text-champagne-300/80"
                >
                  Signed By
                </label>
                <input
                  id="cfg-sender-name"
                  type="text"
                  value={config.senderName}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      senderName: e.target.value,
                    }))
                  }
                  className="rounded-lg bg-midnight-950/70 border border-ivory-100/15 px-3.5 py-2 text-ivory-50 focus:outline-none focus:border-champagne-300/60"
                />
              </div>

              {/* Little Note paragraphs */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="cfg-note-body"
                  className="text-[11px] uppercase tracking-[0.2em] text-champagne-300/80"
                >
                  A Little Note (one paragraph per line)
                </label>
                <textarea
                  id="cfg-note-body"
                  rows={4}
                  value={config.note.paragraphs.join('\n')}
                  onChange={(e) => {
                    const lines = e.target.value.split('\n');
                    onUpdate((prev) => ({
                      ...prev,
                      note: { ...prev.note, paragraphs: lines },
                    }));
                  }}
                  className="rounded-lg bg-midnight-950/70 border border-ivory-100/15 px-3.5 py-2 text-ivory-50 leading-relaxed focus:outline-none focus:border-champagne-300/60"
                />
              </div>

              {/* Little Things messages */}
              <div className="flex flex-col gap-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-300/80">
                  Little Things Messages
                </p>
                {config.littleThings.items.map((item, idx) => (
                  <div key={item.id} className="flex flex-col gap-1">
                    <span className="text-[11px] text-lavender-200/70">
                      {item.label}
                    </span>
                    <input
                      type="text"
                      value={item.message}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const nextItems = [...prev.littleThings.items];
                          nextItems[idx] = {
                            ...nextItems[idx],
                            message: e.target.value,
                          };
                          return {
                            ...prev,
                            littleThings: {
                              ...prev.littleThings,
                              items: nextItems,
                            },
                          };
                        })
                      }
                      className="rounded-lg bg-midnight-950/70 border border-ivory-100/15 px-3 py-1.5 text-ivory-50 focus:outline-none focus:border-champagne-300/60"
                    />
                  </div>
                ))}
              </div>

              {/* Chapter visibility */}
              <div className="flex flex-col gap-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-300/80">
                  Visible Chapters
                </p>
                {CHAPTER_LABELS.map((ch) => (
                  <label
                    key={ch.key}
                    className="flex items-center justify-between py-1.5 border-b border-ivory-100/5 text-ivory-100/80 cursor-pointer"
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
                      className="accent-[#E6C792] w-4 h-4 rounded"
                    />
                  </label>
                ))}
              </div>

              {/* Motion & ambience preferences */}
              <div className="flex flex-col gap-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-champagne-300/80">
                  Atmosphere
                </p>
                <label className="flex items-center justify-between py-1.5 text-ivory-100/80 cursor-pointer">
                  <span>Shooting Stars</span>
                  <input
                    type="checkbox"
                    checked={config.animations.shootingStars}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        animations: {
                          ...prev.animations,
                          shootingStars: e.target.checked,
                        },
                      }))
                    }
                    className="accent-[#E6C792] w-4 h-4 rounded"
                  />
                </label>
                <label className="flex items-center justify-between py-1.5 text-ivory-100/80 cursor-pointer">
                  <span>Custom Desktop Cursor</span>
                  <input
                    type="checkbox"
                    checked={config.animations.customCursor}
                    onChange={(e) =>
                      onUpdate((prev) => ({
                        ...prev,
                        animations: {
                          ...prev.animations,
                          customCursor: e.target.checked,
                        },
                      }))
                    }
                    className="accent-[#E6C792] w-4 h-4 rounded"
                  />
                </label>
              </div>
            </div>

            <footer className="px-6 py-4 border-t border-ivory-100/10 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-2 rounded-full border border-ivory-100/20 px-4 py-2 text-xs text-ivory-100/70 hover:text-ivory-50 hover:border-ivory-100/40 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset defaults
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-champagne-300/15 border border-champagne-300/50 px-5 py-2 text-xs uppercase tracking-[0.18em] text-champagne-200 hover:bg-champagne-300/25 transition-colors"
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
