import { useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useSiteConfig } from './hooks/useSiteConfig';
import { AmbientAudioEngine } from './utils/ambientAudio';
import { StarfieldCanvas } from './components/StarfieldCanvas';
import { CustomCursor } from './components/CustomCursor';
import { NavigationBar, type NavChapter } from './components/NavigationBar';
import { OpeningChapter } from './components/OpeningChapter';
import { ThoughtChapter } from './components/ThoughtChapter';
import { LittleThingsChapter } from './components/LittleThingsChapter';
import { IntentionsChapter } from './components/IntentionsChapter';
import { PossibilitiesChapter } from './components/PossibilitiesChapter';
import { NoteChapter } from './components/NoteChapter';
import { BeginningChapter } from './components/BeginningChapter';
import { AudioDrawer } from './components/AudioDrawer';
import { CustomizeDrawer } from './components/CustomizeDrawer';

export default function App() {
  const { config, updateConfig, resetConfig } = useSiteConfig();
  const [activeId, setActiveId] = useState('opening');
  const [audioOpen, setAudioOpen] = useState(false);
  const [customizeOpen, setCustomizeOpen] = useState(false);
  const [ambientPlaying, setAmbientPlaying] = useState(false);
  const [shootSignal, setShootSignal] = useState(0);
  const [shootOrigin, setShootOrigin] = useState<{ x: number; y: number } | null>(null);

  const audioRef = useRef<AmbientAudioEngine | null>(null);

  useEffect(() => {
    const engine = new AmbientAudioEngine();
    audioRef.current = engine;
    return () => {
      engine.destroy();
      audioRef.current = null;
    };
  }, []);

  const navChapters = useMemo<NavChapter[]>(() => {
    const list: NavChapter[] = [{ id: 'opening', label: 'Opening' }];
    if (config.chapters.thought) list.push({ id: 'thought', label: 'Thought' });
    if (config.chapters.littleThings)
      list.push({ id: 'little-things', label: 'Little Things' });
    if (config.chapters.intentions)
      list.push({ id: 'intentions', label: 'Intentions' });
    if (config.chapters.possibilities)
      list.push({ id: 'possibilities', label: 'Possibilities' });
    if (config.chapters.note) list.push({ id: 'note', label: 'Note' });
    if (config.chapters.beginning)
      list.push({ id: 'beginning', label: 'Beginning' });
    return list;
  }, [config.chapters]);

  useEffect(() => {
    const ids = navChapters.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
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
      { threshold: [0.25, 0.5, 0.7] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [navChapters]);

  const handleToggleAmbient = () => {
    const engine = audioRef.current;
    if (!engine) return;
    if (engine.isPlaying()) {
      engine.stop();
      setAmbientPlaying(false);
    } else {
      engine.start(config.music.ambientVolume);
      setAmbientPlaying(true);
    }
  };

  const handleVolumeChange = (val: number) => {
    updateConfig((prev) => ({
      ...prev,
      music: { ...prev.music, ambientVolume: val },
    }));
    audioRef.current?.setVolume(val);
  };

  const handlePauseAmbientForSpotify = () => {
    audioRef.current?.stop();
    setAmbientPlaying(false);
  };

  const handleBegin = () => {
    setShootOrigin({
      x: window.innerWidth * 0.25,
      y: window.innerHeight * 0.22,
    });
    setShootSignal((s) => s + 1);
    const nextChapter = navChapters[1]?.id ?? 'thought';
    document.getElementById(nextChapter)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReplay = () => {
    document.getElementById('opening')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSkyClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest('button, a, input, textarea, select, aside')) return;
    if (!config.animations.shootingStars) return;
    setShootOrigin({ x: e.clientX, y: e.clientY });
    setShootSignal((s) => s + 1);
  };

  const sender = config.senderName.trim() || 'Ayush';

  return (
    <MotionConfig reducedMotion="user">
      <div
        onClick={handleSkyClick}
        className="relative min-h-screen bg-midnight-950 text-ivory-100"
      >
        <StarfieldCanvas
          shootingStarsEnabled={config.animations.shootingStars}
          animationsEnabled={config.animations.enabled}
          triggerSignal={shootSignal}
          spawnOrigin={shootOrigin}
        />

        <div aria-hidden="true" className="grain-overlay fixed inset-0 z-[1]" />

        <CustomCursor enabled={config.animations.customCursor} />

        <NavigationBar
          chapters={navChapters}
          activeId={activeId}
          yearLabel={config.yearLabel}
          musicPlaying={ambientPlaying}
          onOpenAudio={() => setAudioOpen((o) => !o)}
          onOpenCustomize={() => setCustomizeOpen(true)}
        />

        <main className="relative z-10">
          <OpeningChapter
            opening={config.opening}
            themeTagline={config.themeTagline}
            onBegin={handleBegin}
          />

          {config.chapters.thought && (
            <ThoughtChapter content={config.thought} />
          )}

          {config.chapters.littleThings && (
            <LittleThingsChapter content={config.littleThings} />
          )}

          {config.chapters.intentions && (
            <IntentionsChapter content={config.intentions} />
          )}

          {config.chapters.possibilities && (
            <PossibilitiesChapter content={config.possibilities} />
          )}

          {config.chapters.note && (
            <NoteChapter content={config.note} senderName={sender} />
          )}

          {config.chapters.beginning && (
            <BeginningChapter
              content={config.beginning}
              senderName={sender}
              onReplay={handleReplay}
            />
          )}
        </main>

        <AudioDrawer
          open={audioOpen}
          musicConfig={config.music}
          ambientPlaying={ambientPlaying}
          ambientVolume={config.music.ambientVolume}
          onToggleAmbient={handleToggleAmbient}
          onVolumeChange={handleVolumeChange}
          onPauseAmbientForSpotify={handlePauseAmbientForSpotify}
          onClose={() => setAudioOpen(false)}
        />

        <CustomizeDrawer
          open={customizeOpen}
          config={config}
          onUpdate={updateConfig}
          onReset={resetConfig}
          onClose={() => setCustomizeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
