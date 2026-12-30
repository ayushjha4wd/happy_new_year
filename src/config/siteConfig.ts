export type FloralKind = 'rose' | 'camellia' | 'peony' | 'blossom' | 'bud';
export type WishObjectKind =
  | 'rose'
  | 'star'
  | 'butterfly'
  | 'lantern'
  | 'petal'
  | 'crescent'
  | 'spark';
export type MagicObjectKind = 'rose' | 'star' | 'heart' | 'butterfly' | 'comet';

export interface LittleThingFloral {
  id: string;
  label: string;
  thought: string;
  kind: FloralKind;
  x: number;
  y: number;
  tint: 'crimson' | 'rose' | 'blush' | 'gold';
}

export interface WishObject {
  id: string;
  wish: string;
  kind: WishObjectKind;
  x: number;
  y: number;
}

export interface MagicSurprise {
  id: string;
  label: string;
  kind: MagicObjectKind;
  eyebrow: string;
  message: string;
  accent: string;
}

export interface ChapterFlags {
  hero: boolean;
  thought: boolean;
  littleThings: boolean;
  note: boolean;
  wishes: boolean;
  magic: boolean;
  possibilities: boolean;
  finale: boolean;
}

export interface SiteConfig {
  creatorName: string;
  yearLabel: string;
  countdownTargetIso: string;
  palette: {
    wine: string;
    burgundy: string;
    crimson: string;
    dustyRose: string;
    blush: string;
    champagne: string;
    ivory: string;
  };
  effects: {
    petals: boolean;
    goldParticles: boolean;
  };
  chapters: ChapterFlags;
  opening: {
    lineOne: string;
    lineTwo: string;
    invitation: string;
    ctaLabel: string;
  };
  hero: {
    heading: string;
    secondaryHeading: string;
    supportingMessage: string;
    creatorCredit: string;
  };
  thought: {
    eyebrow: string;
    lines: string[];
  };
  littleThings: {
    eyebrow: string;
    heading: string;
    hint: string;
    items: LittleThingFloral[];
  };
  note: {
    eyebrow: string;
    heading: string;
    greeting: string;
    paragraphs: string[];
    closing: string;
    signoff: string;
  };
  wishes: {
    eyebrow: string;
    heading: string;
    hint: string;
    items: WishObject[];
  };
  magic: {
    eyebrow: string;
    heading: string;
    hint: string;
    items: MagicSurprise[];
  };
  possibilities: {
    eyebrow: string;
    lines: string[];
  };
  finale: {
    intro: string;
    lines: string[];
    headline: string;
    finalMessage: string;
    signoffLine: string;
    replayLabel: string;
  };
}

export const STORAGE_KEY = 'little_romance_2027_config_v1';

export const DEFAULT_SITE_CONFIG: SiteConfig = {
  creatorName: 'Ayush',
  yearLabel: '2027',
  countdownTargetIso: '2027-01-01T00:00:00',
  palette: {
    wine: '#350B1B',
    burgundy: '#5C142D',
    crimson: '#8F2444',
    dustyRose: '#D69AA9',
    blush: '#F0C9D1',
    champagne: '#D8B779',
    ivory: '#FFF5ED',
  },
  effects: {
    petals: true,
    goldParticles: true,
  },
  chapters: {
    hero: true,
    thought: true,
    littleThings: true,
    note: true,
    wishes: true,
    magic: true,
    possibilities: true,
    finale: true,
  },
  opening: {
    lineOne: 'Some things are better expressed in little moments...',
    lineTwo: 'And this little surprise is one of them.',
    invitation: 'A Little Something For You',
    ctaLabel: 'Discover Your Surprise',
  },
  hero: {
    heading: 'Happy New Year 2027 ❤️',
    secondaryHeading:
      'Some beginnings are unexpected. Some people make them beautiful.',
    supportingMessage:
      "Here's a little wish, a little smile and a little something made especially for you.",
    creatorCredit: 'A little surprise by Ayush.',
  },
  thought: {
    eyebrow: 'A Little Thought',
    lines: [
      'Sometimes, you meet someone...',
      'And without any grand reason...',
      'They bring a little extra warmth to an ordinary day.',
      'Some conversations make you smile a little longer.',
      'Some people simply make you curious to know them better.',
    ],
  },
  littleThings: {
    eyebrow: 'The Little Things',
    heading: 'In a quiet rose garden',
    hint: 'Touch each blossom to reveal the thought folded inside.',
    items: [
      {
        id: 'fl-1',
        label: 'A Smile',
        thought: 'Some smiles stay in your thoughts longer than expected.',
        kind: 'rose',
        x: 18,
        y: 30,
        tint: 'crimson',
      },
      {
        id: 'fl-2',
        label: 'Conversations',
        thought: 'A beautiful conversation can make an ordinary day special.',
        kind: 'peony',
        x: 76,
        y: 26,
        tint: 'blush',
      },
      {
        id: 'fl-3',
        label: 'Kindness',
        thought: 'Kindness has its own kind of beauty.',
        kind: 'camellia',
        x: 49,
        y: 48,
        tint: 'rose',
      },
      {
        id: 'fl-4',
        label: 'Simplicity',
        thought: 'Sometimes the simplest moments become the sweetest ones.',
        kind: 'blossom',
        x: 24,
        y: 74,
        tint: 'gold',
      },
      {
        id: 'fl-5',
        label: 'Curiosity',
        thought: 'Getting to know someone can be a beautiful adventure.',
        kind: 'bud',
        x: 78,
        y: 72,
        tint: 'crimson',
      },
    ],
  },
  note: {
    eyebrow: 'A Little Note From Ayush',
    heading: 'A Little Note From Me...',
    greeting: 'Hey You,',
    paragraphs: [
      'I wanted to make something a little different for this New Year.',
      'I may not have the perfect words, but I genuinely hope this year brings you happiness, success, peaceful days and countless reasons to smile.',
      "It's nice when someone unexpectedly becomes a beautiful thought in your day.",
      "I'd love to know you better, share some lovely conversations and create a few beautiful moments along the way.",
      'No rush, no expectations. Just a genuine wish for something nice to begin.',
    ],
    closing: 'Happy New Year 2027.',
    signoff: 'With warm wishes,',
  },
  wishes: {
    eyebrow: 'Little Wishes, Big Dreams',
    heading: 'Seven wishes carried by light',
    hint: 'Select any floating rose, star, or butterfly to read its wish.',
    items: [
      {
        id: 'wi-1',
        wish: 'May your smile never lose its brightness.',
        kind: 'rose',
        x: 14,
        y: 24,
      },
      {
        id: 'wi-2',
        wish: 'May your dreams come closer every day.',
        kind: 'star',
        x: 48,
        y: 16,
      },
      {
        id: 'wi-3',
        wish: 'May you find happiness in little things.',
        kind: 'butterfly',
        x: 82,
        y: 26,
      },
      {
        id: 'wi-4',
        wish: 'May life surprise you with beautiful opportunities.',
        kind: 'lantern',
        x: 26,
        y: 54,
      },
      {
        id: 'wi-5',
        wish: 'May you always have peace in your heart.',
        kind: 'crescent',
        x: 70,
        y: 52,
      },
      {
        id: 'wi-6',
        wish: 'May you become everything you dream of being.',
        kind: 'spark',
        x: 20,
        y: 80,
      },
      {
        id: 'wi-7',
        wish: 'May this year be full of lovely surprises.',
        kind: 'petal',
        x: 78,
        y: 79,
      },
    ],
  },
  magic: {
    eyebrow: 'A Little Magic',
    heading: 'Pick A Little Something',
    hint: 'Each keepsake holds a small surprise — tap one to unfold it.',
    items: [
      {
        id: 'mg-rose',
        label: 'A glowing rose',
        kind: 'rose',
        eyebrow: 'Admiration',
        message:
          'You have a rare way of standing out softly — without ever having to try.',
        accent: '#D69AA9',
      },
      {
        id: 'mg-star',
        label: 'A golden star',
        kind: 'star',
        eyebrow: 'A quiet compliment',
        message:
          'Talking to you has genuinely been one of my favourite parts of ending 2026.',
        accent: '#E8CC95',
      },
      {
        id: 'mg-heart',
        label: 'An illuminated heart',
        kind: 'heart',
        eyebrow: 'Warmth',
        message:
          'No grand speeches — just sincere warmth and a quiet hope to see you smile today.',
        accent: '#E6B2BE',
      },
      {
        id: 'mg-butterfly',
        label: 'A glowing butterfly',
        kind: 'butterfly',
        eyebrow: 'Possibility',
        message:
          'Here is to a few more lovely conversations and effortless afternoons in 2027.',
        accent: '#F5E4BE',
      },
      {
        id: 'mg-comet',
        label: 'A tiny shooting star',
        kind: 'comet',
        eyebrow: 'Make a wish',
        message:
          'Close your eyes for a second and keep one wish just for yourself. May 2027 answer it gently.',
        accent: '#D8B779',
      },
    ],
  },
  possibilities: {
    eyebrow: 'No Rush, Just Possibilities',
    lines: [
      "I don't know what the future has planned.",
      'But I believe beautiful things deserve a chance to unfold naturally.',
      'Good conversations, genuine smiles and little moments...',
      "Sometimes, that's a lovely place to begin.",
    ],
  },
  finale: {
    intro: 'One more thing before you go...',
    lines: [
      'I hope 2027 gives you more happiness than you imagined.',
      'More beautiful mornings.',
      'More reasons to smile.',
      'More dreams coming true.',
      'And perhaps a few unexpected moments that turn into beautiful memories.',
    ],
    headline: 'HAPPY NEW YEAR 2027 ❤️',
    finalMessage: 'Maybe this is the beginning of something beautiful.',
    signoffLine: 'With warm wishes and a little affection,',
    replayLabel: 'Begin again from the rose',
  },
};
