import { useEffect, useState } from 'react';

interface CountdownProps {
  targetIso: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  arrived: boolean;
}

function getTimeLeft(targetIso: string): TimeLeft {
  const target = new Date(targetIso).getTime();
  const diff = target - Date.now();
  if (Number.isNaN(target) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    arrived: false,
  };
}

function pad(value: number): string {
  return String(value).padStart(2, '0');
}

export function Countdown({ targetIso }: CountdownProps) {
  const [time, setTime] = useState<TimeLeft>(() => getTimeLeft(targetIso));

  useEffect(() => {
    setTime(getTimeLeft(targetIso));
    const timer = window.setInterval(() => {
      setTime(getTimeLeft(targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetIso]);

  if (time.arrived) {
    return (
      <div className="inline-flex items-center gap-3 py-2 border-y border-champagne-300/30 px-6">
        <span className="w-1.5 h-1.5 rounded-full bg-champagne-300" />
        <p className="font-serif italic text-xl sm:text-2xl text-champagne-200 tracking-wide">
          Welcome, 2027
        </p>
        <span className="w-1.5 h-1.5 rounded-full bg-champagne-300" />
      </div>
    );
  }

  const units = [
    { label: 'Days', value: pad(time.days) },
    { label: 'Hours', value: pad(time.hours) },
    { label: 'Minutes', value: pad(time.minutes) },
    { label: 'Seconds', value: pad(time.seconds) },
  ];

  return (
    <div
      role="timer"
      aria-live="off"
      aria-label="Countdown to New Year 2027"
      className="flex flex-col items-center gap-3"
    >
      <div className="flex items-center divide-x divide-ivory-100/12 border-y border-ivory-100/12 py-3 sm:py-4">
        {units.map((unit) => (
          <div
            key={unit.label}
            className="flex flex-col items-center px-4 sm:px-7 min-w-[68px] sm:min-w-[92px]"
          >
            <span className="font-serif font-light text-3xl sm:text-5xl text-champagne-200 tabular-nums leading-none tracking-wider">
              {unit.value}
            </span>
            <span className="mt-2 text-[9px] sm:text-[10px] uppercase tracking-[0.26em] text-ivory-100/50">
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
