import { motion } from 'framer-motion';
import type { FloralKind, MagicObjectKind, WishObjectKind } from '../config/siteConfig';

/** Sculpted layered crimson rose that smoothly blooms outward when `bloomed` is true. */
export function HeroRose({ bloomed }: { bloomed: boolean }) {
  const outerAngles = [0, 60, 120, 180, 240, 300];
  const midAngles = [30, 90, 150, 210, 270, 330];
  const innerAngles = [15, 87, 159, 231, 303];

  return (
    <div className="relative w-52 h-52 sm:w-64 sm:h-64 flex items-center justify-center">
      {/* Warm golden spotlight behind rose */}
      <motion.div
        aria-hidden="true"
        animate={{
          scale: bloomed ? 1.45 : 1,
          opacity: bloomed ? 0.72 : 0.42,
        }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-4 rounded-full blur-[46px]"
        style={{
          background:
            'radial-gradient(circle, rgba(216,183,121,0.52) 0%, rgba(143,36,68,0.42) 48%, transparent 72%)',
        }}
      />

      <motion.svg
        viewBox="0 0 220 220"
        className="relative z-10 w-full h-full drop-shadow-[0_22px_36px_rgba(0,0,0,0.65)]"
        animate={{ scale: bloomed ? 1.1 : 1 }}
        transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
      >
        <defs>
          <radialGradient id="roseOuter" cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#9E2748" />
            <stop offset="65%" stopColor="#5C142D" />
            <stop offset="100%" stopColor="#2E0816" />
          </radialGradient>
          <radialGradient id="roseMid" cx="50%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#C13E60" />
            <stop offset="62%" stopColor="#7C1B39" />
            <stop offset="100%" stopColor="#3F0C1F" />
          </radialGradient>
          <radialGradient id="roseInner" cx="50%" cy="30%" r="75%">
            <stop offset="0%" stopColor="#E69AAD" />
            <stop offset="48%" stopColor="#A62B4E" />
            <stop offset="100%" stopColor="#5C142D" />
          </radialGradient>
          <radialGradient id="roseCore" cx="45%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#F5E4BE" />
            <stop offset="45%" stopColor="#C65070" />
            <stop offset="100%" stopColor="#6D1633" />
          </radialGradient>
        </defs>

        {/* Subtle botanical leaves behind rose */}
        <g opacity="0.7">
          <path
            d="M110 110 C62 128, 30 162, 26 196 C62 188, 92 162, 110 110 Z"
            fill="#1E2C22"
            stroke="#D8B779"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
          <path
            d="M110 110 C158 130, 190 160, 196 192 C160 185, 128 158, 110 110 Z"
            fill="#19261E"
            stroke="#D8B779"
            strokeOpacity="0.22"
            strokeWidth="0.8"
          />
        </g>

        {/* Outer petals */}
        {outerAngles.map((deg) => (
          <motion.g
            key={`outer-${deg}`}
            style={{ transformOrigin: '110px 110px' }}
            animate={{
              rotate: bloomed ? deg + 10 : deg,
              scale: bloomed ? 1.18 : 0.92,
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M110 110 C78 96, 68 50, 110 34 C152 50, 142 96, 110 110 Z"
              fill="url(#roseOuter)"
              stroke="#D8B779"
              strokeOpacity="0.2"
              strokeWidth="0.7"
            />
          </motion.g>
        ))}

        {/* Middle velvet petals */}
        {midAngles.map((deg) => (
          <motion.g
            key={`mid-${deg}`}
            style={{ transformOrigin: '110px 110px' }}
            animate={{
              rotate: bloomed ? deg - 12 : deg,
              scale: bloomed ? 1.14 : 0.88,
            }}
            transition={{ duration: 1.2, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M110 110 C84 96, 80 62, 110 49 C140 62, 136 96, 110 110 Z"
              fill="url(#roseMid)"
              stroke="#F0C9D1"
              strokeOpacity="0.18"
              strokeWidth="0.6"
            />
          </motion.g>
        ))}

        {/* Inner rose petals */}
        {innerAngles.map((deg) => (
          <motion.g
            key={`inner-${deg}`}
            style={{ transformOrigin: '110px 110px' }}
            animate={{
              rotate: bloomed ? deg + 18 : deg,
              scale: bloomed ? 1.12 : 0.92,
            }}
            transition={{ duration: 1.1, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M110 110 C92 100, 90 74, 110 66 C130 74, 128 100, 110 110 Z"
              fill="url(#roseInner)"
            />
          </motion.g>
        ))}

        {/* Luminous bud heart */}
        <motion.circle
          cx="110"
          cy="110"
          r="15"
          fill="url(#roseCore)"
          animate={{ scale: bloomed ? 1.22 : 1 }}
          style={{ transformOrigin: '110px 110px' }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
        />
        <path
          d="M104 109 C104 103, 116 103, 115 110 C114 116, 102 117, 102 108"
          fill="none"
          stroke="#FFF5ED"
          strokeOpacity="0.52"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </motion.svg>
    </div>
  );
}

/** Refined botanical icon for Chapter "The Little Things". */
export function FloralEmblem({ kind, color }: { kind: FloralKind; color: string }) {
  switch (kind) {
    case 'rose':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          {[0, 72, 144, 216, 288].map((deg) => (
            <ellipse
              key={deg}
              cx="24"
              cy="15"
              rx="6"
              ry="9"
              fill={color}
              fillOpacity="0.28"
              stroke={color}
              strokeWidth="1"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="5" fill={color} fillOpacity="0.7" />
        </svg>
      );
    case 'peony':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M24 24 C19 18, 19 10, 24 7 C29 10, 29 18, 24 24 Z"
              fill={color}
              fillOpacity="0.22"
              stroke={color}
              strokeWidth="0.9"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="4" fill="#F5E4BE" />
        </svg>
      );
    case 'camellia':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="24"
              cy="13"
              rx="4.8"
              ry="8.5"
              stroke={color}
              strokeWidth="1.15"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="3.5" fill={color} />
        </svg>
      );
    case 'bud':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 41 C24 31, 24 26, 24 20"
            stroke="#D8B779"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          <path
            d="M24 26 C14 26, 13 13, 24 8 C35 13, 34 26, 24 26 Z"
            fill={color}
            fillOpacity="0.32"
            stroke={color}
            strokeWidth="1.1"
          />
          <path
            d="M24 35 C17 34, 15 30, 17 28 C20 29, 22 32, 24 35 Z"
            stroke="#D8B779"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
        </svg>
      );
    case 'blossom':
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          {[0, 72, 144, 216, 288].map((deg) => (
            <path
              key={deg}
              d="M24 24 C17 16, 19 8, 24 8 C29 8, 31 16, 24 24 Z"
              stroke={color}
              strokeWidth="1.1"
              fill={color}
              fillOpacity="0.18"
              transform={`rotate(${deg} 24 24)`}
            />
          ))}
          <circle cx="24" cy="24" r="2.8" fill="#FFF5ED" />
        </svg>
      );
  }
}

/** Delicate golden butterfly used in Wishes & Magic chapters. */
export function ButterflyGlyph({ color = '#F5E4BE', size = 36 }: { color?: string; size?: number }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      fill="none"
      className="butterfly-wings"
    >
      <path
        d="M24 24 C16 10, 5 11, 8 22 C10 27, 17 27, 24 24 Z"
        fill={color}
        fillOpacity="0.28"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M24 24 C32 10, 43 11, 40 22 C38 27, 31 27, 24 24 Z"
        fill={color}
        fillOpacity="0.28"
        stroke={color}
        strokeWidth="1.2"
      />
      <path
        d="M24 24 C15 26, 11 35, 17 38 C21 39, 24 32, 24 24 Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.1"
      />
      <path
        d="M24 24 C33 26, 37 35, 31 38 C27 39, 24 32, 24 24 Z"
        fill={color}
        fillOpacity="0.22"
        stroke={color}
        strokeWidth="1.1"
      />
      <line x1="24" y1="15" x2="24" y2="35" stroke={color} strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/** Wish object renderer for Chapter "Little Wishes, Big Dreams". */
export function WishGlyph({ kind }: { kind: WishObjectKind }) {
  switch (kind) {
    case 'rose':
      return <FloralEmblem kind="rose" color="#D69AA9" />;
    case 'butterfly':
      return <ButterflyGlyph color="#F5E4BE" size={38} />;
    case 'lantern':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path
            d="M16 14 H32 L30 33 H18 Z"
            fill="#D8B779"
            fillOpacity="0.22"
            stroke="#F5E4BE"
            strokeWidth="1.15"
          />
          <circle cx="24" cy="24" r="4" fill="#FFF5ED" fillOpacity="0.85" />
          <line x1="14" y1="14" x2="34" y2="14" stroke="#D8B779" strokeWidth="1.2" />
          <line x1="18" y1="33" x2="30" y2="33" stroke="#D8B779" strokeWidth="1.2" />
        </svg>
      );
    case 'crescent':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path
            d="M30 10 A15 15 0 1 0 38 32 A12 12 0 1 1 30 10 Z"
            fill="#F0C9D1"
            fillOpacity="0.25"
            stroke="#F5E4BE"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'petal':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path
            d="M24 6 C37 14, 38 30, 24 42 C10 30, 11 14, 24 6 Z"
            fill="#8F2444"
            fillOpacity="0.48"
            stroke="#F0C9D1"
            strokeWidth="1.1"
          />
        </svg>
      );
    case 'spark':
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <path
            d="M24 6 L27.5 20.5 L42 24 L27.5 27.5 L24 42 L20.5 27.5 L6 24 L20.5 20.5 Z"
            fill="#D8B779"
            fillOpacity="0.26"
            stroke="#F5E4BE"
            strokeWidth="1.15"
          />
        </svg>
      );
    case 'star':
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
          <circle cx="24" cy="24" r="4" fill="#FFF5ED" />
          <line x1="24" y1="7" x2="24" y2="41" stroke="#E8CC95" strokeWidth="1.15" strokeLinecap="round" />
          <line x1="7" y1="24" x2="41" y2="24" stroke="#E8CC95" strokeWidth="1.15" strokeLinecap="round" />
          <line x1="13" y1="13" x2="35" y2="35" stroke="#D8B779" strokeOpacity="0.6" strokeWidth="0.9" />
          <line x1="35" y1="13" x2="13" y2="35" stroke="#D8B779" strokeOpacity="0.6" strokeWidth="0.9" />
        </svg>
      );
  }
}

/** Five unique keepsakes for "Pick A Little Something". */
export function MagicObjectGlyph({ kind, active }: { kind: MagicObjectKind; active: boolean }) {
  switch (kind) {
    case 'rose':
      return <FloralEmblem kind="rose" color={active ? '#F0C9D1' : '#D69AA9'} />;
    case 'butterfly':
      return <ButterflyGlyph color={active ? '#FFF5ED' : '#F5E4BE'} size={42} />;
    case 'heart':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 39 C23 39 9 30.5 9 19.5 C9 14 13.3 10 18.2 10 C21.1 10 23.1 11.4 24 13.4 C24.9 11.4 26.9 10 29.8 10 C34.7 10 39 14 39 19.5 C39 30.5 25 39 24 39 Z"
            fill="#A63053"
            fillOpacity={active ? '0.68' : '0.36'}
            stroke="#F0C9D1"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'comet':
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <defs>
            <linearGradient id="cometGrad" x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FFF5ED" />
              <stop offset="50%" stopColor="#D8B779" />
              <stop offset="100%" stopColor="#D8B779" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path d="M8 38 L34 14" stroke="url(#cometGrad)" strokeWidth="2.4" strokeLinecap="round" />
          <path
            d="M35 8 L36.6 12.6 L41 14 L36.6 15.4 L35 20 L33.4 15.4 L29 14 L33.4 12.6 Z"
            fill="#FFF5ED"
          />
        </svg>
      );
    case 'star':
    default:
      return (
        <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
          <path
            d="M24 5 L28 19 L42 24 L28 29 L24 43 L20 29 L6 24 L20 19 Z"
            fill="#D8B779"
            fillOpacity={active ? '0.52' : '0.28'}
            stroke="#F5E4BE"
            strokeWidth="1.2"
          />
        </svg>
      );
  }
}
