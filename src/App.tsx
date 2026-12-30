import { useEffect, useMemo, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useSiteConfig } from './hooks/useSiteConfig';
import { AtmosphereLayer } from './components/AtmosphereLayer';
import { NavigationBar, type NavChapter } from './components/NavigationBar';
import { OpeningRose } from './components/OpeningRose';
import { HeroGarden } from './components/HeroGarden';
import { ThoughtChapter } from './components/ThoughtChapter';
import { LittleThingsGarden } from './components/LittleThingsGarden';
import { NoteLetter } from './components/NoteLetter';
import { WishesUniverse } from './components/WishesUniverse';
import { MagicChapter } from './components/MagicChapter';
import { PossibilitiesSection } from './components/PossibilitiesSection';
import { SunriseFinale } from './components/SunriseFinale';
import { CustomizeDrawer } from './components/CustomizeDrawer';

export default function App() {
  const { config, updateConfig, resetConfig } = useSiteConfig();
  const [activeId, setActiveId] = useState('opening');
  const [editorOpen, setEditorOpen] = useState(false);
  const [burstSignal, setBurstSignal] = useState(0);

  const navChapters = useMemo<NavChapter[]>(() => {
    const list: NavChapter[] = [{ id: 'opening', label: 'Opening' }];
    if (config.chapters.hero) list.push({ id: 'hero', label: 'New Year' });
    if (config.chapters.thought) list.push({ id: 'thought', label: 'Thought' });
    if (config.chapters.littleThings)
      list.push({ id: 'little-things', label: 'Little Things' });
    if (config.chapters.note) list.push({ id: 'note', label: 'Note' });
    if (config.chapters.wishes) list.push({ id: 'wishes', label: 'Wishes' });
    if (config.chapters.magic) list.push({ id: 'magic', label: 'Magic' });
    if (config.chapters.possibilities)
      list.push({ id: 'possibilities', label: 'Possibilities' });
    if (config.chapters.finale) list.push({ id: 'finale', label: 'Beginning' });
    return list;
  }, [config.chapters]);

  useEffect(() => {
    const elements = navChapters
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!elements.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { threshold: [0.2, 0.45, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navChapters]);

  const handleDiscover = () => {
    setBurstSignal((n) => n + 1);
    const target = navChapters[1]?.id ?? 'hero';
    window.setTimeout(() => {
      document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
    }, 950);
  };

  const handleReplay = () => {
    document.getElementById('opening')?.scrollIntoView({ behavior: 'smooth' });
  };

  const creator = config.creatorName.trim() || 'Ayush';

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-wine-950 text-warmIvory-100">
        <AtmosphereLayer
          petalsEnabled={config.effects.petals}
          goldParticlesEnabled={config.effects.goldParticles}
          burstSignal={burstSignal}
        />

        <div aria-hidden="true" className="velvet-grain fixed inset-0 z-[3]" />

        <NavigationBar
          chapters={navChapters}
          activeId={activeId}
          yearLabel={config.yearLabel}
        />

        <main className="relative z-10">
          <OpeningRose content={config.opening} onDiscover={handleDiscover} />

          {config.chapters.hero && (
            <HeroGarden
              content={config.hero}
              countdownTargetIso={config.countdownTargetIso}
              petalsEnabled={config.effects.petals}
            />
          )}

          {config.chapters.thought && <ThoughtChapter content={config.thought} />}

          {config.chapters.littleThings && (
            <LittleThingsGarden content={config.littleThings} />
          )}

          {config.chapters.note && (
            <NoteLetter content={config.note} creatorName={creator} />
          )}

          {config.chapters.wishes && <WishesUniverse content={config.wishes} />}

          {config.chapters.magic && <MagicChapter content={config.magic} />}

          {config.chapters.possibilities && (
            <PossibilitiesSection content={config.possibilities} />
          )}

          {config.chapters.finale && (
            <SunriseFinale
              content={config.finale}
              creatorName={creator}
              petalsEnabled={config.effects.petals}
              onReplay={handleReplay}
              onOpenEditor={() => setEditorOpen(true)}
            />
          )}
        </main>

        <CustomizeDrawer
          open={editorOpen}
          config={config}
          onUpdate={updateConfig}
          onReset={resetConfig}
          onClose={() => setEditorOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
