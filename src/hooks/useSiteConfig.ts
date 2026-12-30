import { useCallback, useEffect, useState } from 'react';
import {
  DEFAULT_SITE_CONFIG,
  STORAGE_KEY,
  type SiteConfig,
} from '../config/siteConfig';

function cloneDefaults(): SiteConfig {
  return JSON.parse(JSON.stringify(DEFAULT_SITE_CONFIG)) as SiteConfig;
}

function loadConfig(): SiteConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw) as Partial<SiteConfig>;
    const base = cloneDefaults();

    return {
      ...base,
      ...parsed,
      palette: { ...base.palette, ...parsed.palette },
      effects: { ...base.effects, ...parsed.effects },
      chapters: { ...base.chapters, ...parsed.chapters },
      opening: { ...base.opening, ...parsed.opening },
      hero: { ...base.hero, ...parsed.hero },
      thought: {
        ...base.thought,
        ...parsed.thought,
        lines: parsed.thought?.lines?.length ? parsed.thought.lines : base.thought.lines,
      },
      littleThings: {
        ...base.littleThings,
        ...parsed.littleThings,
        items: parsed.littleThings?.items?.length
          ? parsed.littleThings.items
          : base.littleThings.items,
      },
      note: {
        ...base.note,
        ...parsed.note,
        paragraphs: parsed.note?.paragraphs?.length
          ? parsed.note.paragraphs
          : base.note.paragraphs,
      },
      wishes: {
        ...base.wishes,
        ...parsed.wishes,
        items: parsed.wishes?.items?.length ? parsed.wishes.items : base.wishes.items,
      },
      magic: {
        ...base.magic,
        ...parsed.magic,
        items: parsed.magic?.items?.length ? parsed.magic.items : base.magic.items,
      },
      possibilities: {
        ...base.possibilities,
        ...parsed.possibilities,
        lines: parsed.possibilities?.lines?.length
          ? parsed.possibilities.lines
          : base.possibilities.lines,
      },
      finale: {
        ...base.finale,
        ...parsed.finale,
        lines: parsed.finale?.lines?.length ? parsed.finale.lines : base.finale.lines,
      },
    };
  } catch {
    return cloneDefaults();
  }
}

export function useSiteConfig() {
  const [config, setConfig] = useState<SiteConfig>(() => loadConfig());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota or private-mode errors.
    }
  }, [config]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--wine', config.palette.wine);
    root.style.setProperty('--burgundy', config.palette.burgundy);
    root.style.setProperty('--crimson', config.palette.crimson);
    root.style.setProperty('--dusty-rose', config.palette.dustyRose);
    root.style.setProperty('--blush', config.palette.blush);
    root.style.setProperty('--champagne', config.palette.champagne);
    root.style.setProperty('--ivory', config.palette.ivory);
  }, [config.palette]);

  const updateConfig = useCallback((updater: (prev: SiteConfig) => SiteConfig) => {
    setConfig((prev) => updater(prev));
  }, []);

  const resetConfig = useCallback(() => {
    setConfig(cloneDefaults());
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors.
    }
  }, []);

  return { config, updateConfig, resetConfig };
}
