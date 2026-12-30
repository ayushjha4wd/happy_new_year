import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_CONFIG,
  STORAGE_KEY,
  type SiteConfig,
} from '../config/siteConfig';

function cloneDefaults(): SiteConfig {
  return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG)) as SiteConfig;
}

function loadStoredConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    const base = cloneDefaults();

    return {
      ...base,
      ...parsed,
      palette: { ...base.palette, ...parsed.palette },
      animations: { ...base.animations, ...parsed.animations },
      music: { ...base.music, ...parsed.music },
      chapters: { ...base.chapters, ...parsed.chapters },
      opening: { ...base.opening, ...parsed.opening },
      thought: { ...base.thought, ...parsed.thought },
      littleThings: {
        ...base.littleThings,
        ...parsed.littleThings,
        items:
          Array.isArray(parsed.littleThings?.items) && parsed.littleThings.items.length > 0
            ? parsed.littleThings.items
            : base.littleThings.items,
      },
      intentions: {
        ...base.intentions,
        ...parsed.intentions,
        lines:
          Array.isArray(parsed.intentions?.lines) && parsed.intentions.lines.length > 0
            ? parsed.intentions.lines
            : base.intentions.lines,
      },
      possibilities: {
        ...base.possibilities,
        ...parsed.possibilities,
        wishes:
          Array.isArray(parsed.possibilities?.wishes) &&
          parsed.possibilities.wishes.length > 0
            ? parsed.possibilities.wishes
            : base.possibilities.wishes,
      },
      note: {
        ...base.note,
        ...parsed.note,
        paragraphs:
          Array.isArray(parsed.note?.paragraphs) && parsed.note.paragraphs.length > 0
            ? parsed.note.paragraphs
            : base.note.paragraphs,
      },
      beginning: {
        ...base.beginning,
        ...parsed.beginning,
        stanzas:
          Array.isArray(parsed.beginning?.stanzas) && parsed.beginning.stanzas.length > 0
            ? parsed.beginning.stanzas
            : base.beginning.stanzas,
        messageParagraphs:
          Array.isArray(parsed.beginning?.messageParagraphs) &&
          parsed.beginning.messageParagraphs.length > 0
            ? parsed.beginning.messageParagraphs
            : base.beginning.messageParagraphs,
      },
    };
  } catch {
    return cloneDefaults();
  }
}

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig>(() => loadStoredConfig());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore quota or private-mode errors gracefully.
    }
  }, [config]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--bg-midnight', config.palette.midnight);
    root.style.setProperty('--accent-champagne', config.palette.champagne);
    root.style.setProperty('--accent-rose', config.palette.mutedRose);
    root.style.setProperty('--accent-lavender', config.palette.lavender);
    root.style.setProperty('--ink-ivory', config.palette.ivory);
  }, [config.palette]);

  const updateConfig = useCallback((updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => updater(prev));
  }, []);

  const resetConfig = useCallback(() => {
    const fresh = cloneDefaults();
    setConfig(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  return { config, updateConfig, resetConfig };
}
