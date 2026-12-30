import { AnimatePresence, motion } from 'framer-motion';
import { Pause, Play, Volume2, X } from 'lucide-react';

interface AudioDrawerProps {
  open: boolean;
  ambientPlaying: boolean;
  ambientVolume: number;
  onToggleAmbient: () => void;
  onVolumeChange: (val: number) => void;
  onClose: () => void;
}

export function AudioDrawer({
  open,
  ambientPlaying,
  ambientVolume,
  onToggleAmbient,
  onVolumeChange,
  onClose,
}: AudioDrawerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Ambient sound controls"
          className="fixed bottom-5 right-5 z-[60] w-[min(320px,calc(100vw-2.5rem))] rounded-2xl border border-champagne-300/25 bg-midnight-900/92 backdrop-blur-xl p-5 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-300/80">
                Ambient Sound
              </p>
              <p className="font-serif text-xl text-ivory-50">
                Midnight Horizon
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sound controls"
              className="w-8 h-8 rounded-full border border-ivory-100/15 flex items-center justify-center text-ivory-100/70 hover:text-ivory-50 hover:border-champagne-300/40 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex flex-col gap-4 pt-1">
            <div className="flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={onToggleAmbient}
                className="inline-flex items-center gap-2.5 rounded-full border border-champagne-300/45 bg-champagne-300/12 px-5 py-2 text-xs uppercase tracking-[0.2em] text-champagne-200 hover:bg-champagne-300/20 transition-colors"
              >
                {ambientPlaying ? (
                  <>
                    <Pause className="w-3.5 h-3.5" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    <span>Play</span>
                  </>
                )}
              </button>
              <span className="text-[11px] text-ivory-100/45">
                Soft night chords
              </span>
            </div>

            <label className="flex items-center gap-3 text-ivory-100/60">
              <Volume2 className="w-4 h-4 shrink-0" />
              <input
                type="range"
                min={0}
                max={100}
                value={Math.round(ambientVolume * 100)}
                onChange={(e) => onVolumeChange(Number(e.target.value) / 100)}
                aria-label="Ambient sound volume"
                className="w-full accent-[#E6C792] h-1 bg-ivory-100/15 rounded-full cursor-pointer"
              />
            </label>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
