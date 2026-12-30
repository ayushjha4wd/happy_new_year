export type LittleThingMotif = 'star' | 'crescent' | 'flower' | 'spark' | 'ring';

export interface LittleThingItem {
  id: string;
  label: string;
  message: string;
  motif: LittleThingMotif;
  /** Percentage coordinates within the floating field (desktop layout). */
  x: number;
  y: number;
  size: 'sm' | 'md' | 'lg';
  tone: 'champagne' | 'rose' | 'lavender' | 'ivory';
}

export interface WishItem {
  id: string;
  title: string;
  detail: string;
  ring: 1 | 2 | 3;
  angleDeg: number;
  tone: 'champagne' | 'rose' | 'lavender' | 'ivory';
}

export interface ChapterVisibility {
  thought: boolean;
  littleThings: boolean;
  intentions: boolean;
  possibilities: boolean;
  note: boolean;
  beginning: boolean;
}

export interface SiteConfig {
  senderName: string;
  yearLabel: string;
  themeTagline: string;
  palette: {
    midnight: string;
    champagne: string;
    mutedRose: string;
    ivory: string;
    lavender: string;
  };
  animations: {
    enabled: boolean;
    customCursor: boolean;
    shootingStars: boolean;
  };
  music: {
    enabled: boolean;
    ambientVolume: number;
    spotifyEmbedUrl: string;
    spotifyUrl: string;
    spotifyTitle: string;
    spotifyArtist: string;
    youtubeWatchUrl: string;
  };
  chapters: ChapterVisibility;
  opening: {
    lineOne: string;
    lineTwo: string;
    ctaLabel: string;
    hint: string;
  };
  thought: {
    eyebrow: string;
    lineOne: string;
    lineTwo: string;
    caption: string;
  };
  littleThings: {
    eyebrow: string;
    heading: string;
    instruction: string;
    items: LittleThingItem[];
  };
  intentions: {
    eyebrow: string;
    heading: string;
    lines: string[];
    closingNote: string;
  };
  possibilities: {
    eyebrow: string;
    heading: string;
    instruction: string;
    centerLabel: string;
    wishes: WishItem[];
  };
  note: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
    signaturePrefix: string;
    surpriseLabel: string;
    surpriseMessage: string;
  };
  beginning: {
    eyebrow: string;
    stanzas: string[];
    messageParagraphs: string[];
    headline: string;
    wishLine: string;
    signoffPrefix: string;
    replayLabel: string;
  };
}

export const STORAGE_KEY = 'beautiful_beginning_2027_config_v1';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  senderName: 'Ayush',
  yearLabel: '2027',
  themeTagline:
    "Some beginnings don't need a grand announcement. Sometimes, they just need a beautiful moment.",
  palette: {
    midnight: '#0B1020',
    champagne: '#E6C792',
    mutedRose: '#C9959B',
    ivory: '#F6F0E6',
    lavender: '#A99FC4',
  },
  animations: {
    enabled: true,
    customCursor: true,
    shootingStars: true,
  },
  music: {
    enabled: true,
    ambientVolume: 0.45,
    spotifyEmbedUrl:
      'https://open.spotify.com/embed/track/56zZ48jdyY2oDXHVnwg5Di?utm_source=generator&theme=0',
    spotifyUrl: 'https://open.spotify.com/track/56zZ48jdyY2oDXHVnwg5Di',
    spotifyTitle: 'Tum Hi Ho',
    spotifyArtist: 'Arijit Singh · Aashiqui 2',
    youtubeWatchUrl: 'https://www.youtube.com/watch?v=IJq0yyWug1k',
  },
  chapters: {
    thought: true,
    littleThings: true,
    intentions: true,
    possibilities: true,
    note: true,
    beginning: true,
  },
  opening: {
    lineOne: 'Every year brings a new beginning...',
    lineTwo: 'And sometimes, the most beautiful beginnings are the unexpected ones.',
    ctaLabel: "Let's Begin",
    hint: 'Click anywhere on the sky to send a shooting star',
  },
  thought: {
    eyebrow: 'Chapter I — A Little Thought',
    lineOne: 'Among all the things a new year brings...',
    lineTwo: 'Sometimes, a new person becomes a rather beautiful thought.',
    caption: 'Quietly written, without rush or noise.',
  },
  littleThings: {
    eyebrow: 'Chapter II — Little Things Matter',
    heading: 'Small moments worth noticing',
    instruction: 'Select each glowing light drifting across the sky to reveal a quiet thought.',
    items: [
      {
        id: 'lt-1',
        label: 'Conversations',
        message: 'Good conversations can make ordinary days special.',
        motif: 'spark',
        x: 18,
        y: 28,
        size: 'lg',
        tone: 'champagne',
      },
      {
        id: 'lt-2',
        label: 'Warmth',
        message: 'A genuine smile is always worth appreciating.',
        motif: 'flower',
        x: 74,
        y: 24,
        size: 'md',
        tone: 'rose',
      },
      {
        id: 'lt-3',
        label: 'Curiosity',
        message: 'Sometimes getting to know someone is the nicest surprise.',
        motif: 'crescent',
        x: 49,
        y: 52,
        size: 'lg',
        tone: 'lavender',
      },
      {
        id: 'lt-4',
        label: 'Kindness',
        message: 'Kindness never goes unnoticed.',
        motif: 'star',
        x: 24,
        y: 74,
        size: 'md',
        tone: 'ivory',
      },
      {
        id: 'lt-5',
        label: 'Patience',
        message: 'Beautiful connections deserve time.',
        motif: 'ring',
        x: 78,
        y: 70,
        size: 'lg',
        tone: 'champagne',
      },
    ],
  },
  intentions: {
    eyebrow: 'Chapter III — No Expectations, Just Good Intentions',
    heading: 'An unhurried kind of beginning',
    lines: [
      'Not everything needs to be figured out immediately.',
      'Some things are better when they happen naturally.',
      'Good conversations, mutual respect, genuine smiles and a little curiosity...',
      "Sometimes that's a lovely place to begin.",
    ],
    closingNote: 'No pressure, no script — just genuine warmth.',
  },
  possibilities: {
    eyebrow: 'Chapter IV — A Year Full of Possibilities',
    heading: 'Quiet wishes drifting into 2027',
    instruction: 'Touch any star in orbit to read the wish it carries for your year.',
    centerLabel: '2027',
    wishes: [
      {
        id: 'w-1',
        title: 'More reasons to smile',
        detail: 'Light moments that linger well past the evening.',
        ring: 1,
        angleDeg: 325,
        tone: 'champagne',
      },
      {
        id: 'w-2',
        title: 'New opportunities',
        detail: 'Open doors that match everything you care about.',
        ring: 1,
        angleDeg: 145,
        tone: 'ivory',
      },
      {
        id: 'w-3',
        title: 'Dreams becoming reality',
        detail: 'Steady progress on the goals you keep close.',
        ring: 2,
        angleDeg: 262,
        tone: 'lavender',
      },
      {
        id: 'w-4',
        title: 'Peaceful days',
        detail: 'Calm mornings, unhurried tea, and quiet clarity.',
        ring: 2,
        angleDeg: 205,
        tone: 'rose',
      },
      {
        id: 'w-5',
        title: 'Unexpected happiness',
        detail: 'Gentle surprises on the most ordinary Tuesdays.',
        ring: 2,
        angleDeg: 45,
        tone: 'champagne',
      },
      {
        id: 'w-6',
        title: 'Beautiful experiences',
        detail: 'Places, stories, and evenings worth remembering.',
        ring: 3,
        angleDeg: 95,
        tone: 'ivory',
      },
      {
        id: 'w-7',
        title: 'Personal growth',
        detail: 'Becoming even more proud of the person you are.',
        ring: 3,
        angleDeg: 175,
        tone: 'lavender',
      },
      {
        id: 'w-8',
        title: 'Genuine connections',
        detail: 'People who listen warmly and value who you are.',
        ring: 3,
        angleDeg: 355,
        tone: 'rose',
      },
    ],
  },
  note: {
    eyebrow: 'Chapter V — A Little Note',
    heading: 'Just a little note for you...',
    paragraphs: [
      "I don't know what this new year has planned, but I genuinely hope it brings you everything you've been working towards and many beautiful moments you haven't even imagined yet.",
      'Keep smiling, keep growing and never stop being yourself.',
    ],
    signaturePrefix: '—',
    surpriseLabel: 'A quiet postscript',
    surpriseMessage:
      'P.S. Whenever a conversation feels effortless, it is usually worth having one more. Wishing you the gentlest start to 2027.',
  },
  beginning: {
    eyebrow: 'Final Chapter — Maybe This Is The Beginning',
    stanzas: ['New year.', 'New possibilities.', 'Perhaps a beautiful beginning.'],
    messageParagraphs: [
      "I don't know what tomorrow holds, and that's perfectly okay.",
      "But I'd be happy to know you a little better, share a few more conversations and see where this journey naturally takes us.",
      'No expectations. No rush. Just a genuine wish for something beautiful.',
    ],
    headline: 'HAPPY NEW YEAR 2027',
    wishLine: 'May this year be kind to you.',
    signoffPrefix: 'With warm wishes,',
    replayLabel: 'Return to the night sky',
  },
};
