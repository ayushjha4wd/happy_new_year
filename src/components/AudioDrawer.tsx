import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Pause, Play, Volume2, X } from 'lucide-react';
import type { SiteConfig } from '../config/siteConfig';

interface AudioDrawerProps {
  open: boolean;
  musicConfig: SiteConfig['music'];
  ambientPlaying: boolean;
  ambientVolume: number;
  onToggleAmbient: () => void;
  onVolumeChange: (val: number) => void;
  onPauseAmbientForSpotify: () => void;
  onClose: () => void;
}

export function AudioDrawer({
  open,
  musicConfig,
  ambientPlaying,
  ambientVolume,
  onToggleAmbient,
  onVolumeChange,
  onPauseAmbientForSpotify,
  onClose,
}: AudioDrawerProps) {
  const [mode, setMode] = useState<'ambient' | 'song'>('ambient');
  const [spotifyMounted, setSpotifyMounted] = useState(false);

  const selectMode = (next: 'ambient' | 'song') => {
    setMode(next);
    if (next === 'song') {
      setSpotifyMounted(true);
      onPauseAmbientForSpotify();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          aria-label="Sound and music controls"
          className="fixed bottom-5 right-5 z-[60] w-[min(360px,calc(100vw-2.5rem))] rounded-2xl border border-champagne-300/25 bg-midnight-900/92 backdrop-blur-xl p-5 shadow-[0_24px_64px_rgba(0,0,0,0.55)]"
        >
          <div className="flex items-center justify-between gap-3 mb-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.26em] text-champagne-300/80">
                Soundscape
              </p>
              <p className="font-serif text-xl text-ivory-50">
                {mode === 'ambient' ? 'Midnight Horizon' : musicConfig.spotifyTitle}
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sound drawer"
              className="w-8 h-8 rounded-full border border-ivory-100/15 flex items-center justify-center text-ivory-100/70 hover:text-ivory-50 hover:border-champagne-300/40 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 mb-4" role="tablist" aria-label="Audio source">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'ambient'}
              onClick={() => selectMode('ambient')}
              className={`flex-1 rounded-full py-1.5 text-xs tracking-wide border transition-colors ${
                mode === 'ambient'
                  ? 'border-champagne-300/60 bg-champagne-300/15 text-champagne-200'
                  : 'border-ivory-100/15 text-ivory-100/55 hover:text-ivory-100'
              }`}
            >
              Ambient Sky
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'song'}
              onClick={() => selectMode('song')}
              className={`flex-1 rounded-full py-1.5 text-xs tracking-wide border transition-colors ${
                mode === 'song'
                  ? 'border-champagne-300/60 bg-champagne-300/15 text-champagne-200'
                  : 'border-ivory-100/15 text-ivory-100/55 hover:text-ivory-100'
              }`}
            >
              {musicConfig.spotifyTitle}
            </button>
          </div>

          {mode === 'ambient' ? (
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
                  Soft generated chords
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
                  aria-label="Ambient music volume"
                  className="w-full accent-[#E6C792] h-1 bg-ivory-100/15 rounded-full cursor-pointer"
                />
              </label>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              <p className="text-xs text-lavender-200/75">
                {musicConfig.spotifyArtist}
              </p>
              <div className="rounded-xl overflow-hidden bg-midnight-950 border border-ivory-100/10 min-h-[152px]">
                {spotifyMounted && (
                  <iframe
                    src={musicConfig.spotifyEmbedUrl}
                    title={`${musicConfig.spotifyTitle} — ${musicConfig.spotifyArtist}`}
                    width="100%"
                    height="152"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                    allowFullScreen
                  />
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] text-ivory-100/60 pt-1">
                <a
                  href={musicConfig.spotifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-champagne-200 transition-colors"
                >
                  Spotify <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={musicConfig.youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-mutedRose-300 hover:text-champagne-200 transition-colors"
                >
                  Full song on YouTube <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
