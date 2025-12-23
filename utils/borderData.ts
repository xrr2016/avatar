import { BorderItem } from '../types';

// Helper to wrap SVG content in a standard container with standard filters
const createSvg = (content: string, defs: string = '') => 
  `data:image/svg+xml;base64,${btoa(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" fill="none">
    <defs>
      <filter id="glow"><feGaussianBlur stdDeviation="2.5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="heavyGlow"><feGaussianBlur stdDeviation="5" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <filter id="noise"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="3" stitchTiles="stitch" result="noise"/><feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0" in="noise" result="coloredNoise"/><feComposite operator="in" in="coloredNoise" in2="SourceGraphic" result="composite"/></filter>
      <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#bf953f" /><stop offset="50%" stop-color="#fcf6ba" /><stop offset="100%" stop-color="#b38728" /></linearGradient>
      <linearGradient id="fireGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#ff0" /><stop offset="100%" stop-color="#f00" /></linearGradient>
      <linearGradient id="iceGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#e3fafc" /><stop offset="100%" stop-color="#15aabf" /></linearGradient>
      <linearGradient id="neonGrad" x1="0%" y1="0%" x2="100%" y2="0%"><stop offset="0%" stop-color="#f0f" /><stop offset="100%" stop-color="#0ff" /></linearGradient>
      <linearGradient id="voidGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#222" /><stop offset="100%" stop-color="#000" /></linearGradient>
      ${defs}
    </defs>
    ${content}
  </svg>`)}`;

export const CATEGORIES = [
  'Featured', 
  'Sci-Fi', 
  'RPG', 
  'Action', 
  'Anime', 
  'Horror', 
  'Retro', 
  'Nature',
  'Minimal'
];

export const BORDERS: BorderItem[] = [
  // --- MINIMAL ---
  {
    id: 'default',
    name: 'No Border',
    category: 'Minimal',
    price: 0,
    svgContent: '',
    rarity: 'common'
  },
  {
    id: 'simple-white',
    name: 'Classic White',
    category: 'Minimal',
    price: 500,
    svgContent: createSvg(`<rect x="10" y="10" width="180" height="180" stroke="#fff" stroke-width="4" opacity="0.8" />`),
    rarity: 'common'
  },
  {
    id: 'rounded-glass',
    name: 'Glass Pane',
    category: 'Minimal',
    price: 800,
    svgContent: createSvg(`<rect x="10" y="10" width="180" height="180" rx="30" stroke="rgba(255,255,255,0.5)" stroke-width="8" />`),
    rarity: 'common'
  },

  // --- SCI-FI ---
  {
    id: 'neon-blue',
    name: 'Neon Circuit',
    category: 'Sci-Fi',
    price: 2000,
    svgContent: createSvg(`
      <rect x="5" y="5" width="190" height="190" rx="10" stroke="#00f3ff" stroke-width="4" filter="url(#glow)" />
      <path d="M20 20 L50 20 L60 10" stroke="#00f3ff" stroke-width="2" />
      <path d="M180 180 L150 180 L140 190" stroke="#00f3ff" stroke-width="2" />
      <circle cx="10" cy="100" r="3" fill="#00f3ff" filter="url(#glow)" />
      <circle cx="190" cy="100" r="3" fill="#00f3ff" filter="url(#glow)" />
    `),
    rarity: 'rare'
  },
  {
    id: 'glitch-red',
    name: 'System Error',
    category: 'Sci-Fi',
    price: 2500,
    svgContent: createSvg(`
      <rect x="5" y="5" width="190" height="190" stroke="#ff0055" stroke-width="4" stroke-dasharray="50 20" />
      <rect x="8" y="8" width="184" height="184" stroke="#00ff55" stroke-width="2" stroke-dasharray="10 40" opacity="0.7" />
      <path d="M0 50 L200 50" stroke="#ff0055" stroke-width="1" opacity="0.5" />
      <path d="M0 150 L200 150" stroke="#00ff55" stroke-width="1" opacity="0.5" />
    `),
    rarity: 'rare'
  },
  {
    id: 'portal',
    name: 'Wormhole',
    category: 'Sci-Fi',
    price: 3200,
    svgContent: createSvg(`
      <ellipse cx="100" cy="100" rx="95" ry="95" stroke="#f06595" stroke-width="4" fill="none" stroke-dasharray="10 10" filter="url(#glow)" />
      <ellipse cx="100" cy="100" rx="90" ry="90" stroke="#cc5de8" stroke-width="4" fill="none" stroke-dasharray="15 15" transform="rotate(45 100 100)" />
      <ellipse cx="100" cy="100" rx="85" ry="85" stroke="#845ef7" stroke-width="4" fill="none" stroke-dasharray="20 20" transform="rotate(90 100 100)" />
    `),
    rarity: 'rare'
  },
  {
    id: 'cyber-hud',
    name: 'Tactical HUD',
    category: 'Sci-Fi',
    price: 1800,
    svgContent: createSvg(`
      <path d="M20 10 H180 L190 30 V170 L180 190 H20 L10 170 V30 Z" stroke="#ffd43b" stroke-width="2" fill="none" />
      <path d="M10 50 H30 M10 150 H30 M170 50 H190 M170 150 H190" stroke="#ffd43b" stroke-width="4" />
      <text x="100" y="195" font-family="monospace" font-size="10" fill="#ffd43b" text-anchor="middle">SYSTEM_READY</text>
    `),
    rarity: 'uncommon'
  },

  // --- RPG ---
  {
    id: 'gold-frame',
    name: 'Golden Laurels',
    category: 'RPG',
    price: 5000,
    svgContent: createSvg(`
      <circle cx="100" cy="100" r="95" stroke="url(#goldGrad)" stroke-width="6" fill="none"/>
      <path d="M20 100 Q 10 50 100 10 Q 190 50 180 100 Q 190 150 100 190 Q 10 150 20 100" stroke="url(#goldGrad)" stroke-width="2" fill="none" opacity="0.5"/>
      <circle cx="100" cy="10" r="8" fill="url(#goldGrad)" />
      <circle cx="100" cy="190" r="8" fill="url(#goldGrad)" />
    `),
    rarity: 'mythical'
  },
  {
    id: 'arcane-runes',
    name: 'Arcane Runes',
    category: 'RPG',
    price: 3500,
    svgContent: createSvg(`
      <circle cx="100" cy="100" r="90" stroke="#748ffc" stroke-width="2" fill="none" filter="url(#glow)" />
      <path d="M100 5 L105 15 H95 Z M100 195 L105 185 H95 Z M5 100 L15 105 V95 Z M195 100 L185 105 V95 Z" fill="#4dabf7" filter="url(#glow)" />
      <circle cx="100" cy="100" r="85" stroke="#4dabf7" stroke-width="4" stroke-dasharray="20 40" transform="rotate(20 100 100)" />
    `),
    rarity: 'rare'
  },
  {
    id: 'dragon-scales',
    name: 'Dragon Scales',
    category: 'RPG',
    price: 4000,
    svgContent: createSvg(`
      <defs><pattern id="scales" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="10" cy="10" r="8" fill="none" stroke="#e03131" stroke-width="2" /></pattern></defs>
      <rect x="10" y="10" width="180" height="180" stroke="url(#fireGrad)" stroke-width="15" fill="none" />
      <rect x="10" y="10" width="180" height="180" stroke="url(#scales)" stroke-width="15" fill="none" opacity="0.5" />
    `),
    rarity: 'mythical'
  },

  // --- ACTION ---
  {
    id: 'fire-ring',
    name: 'Ring of Fire',
    category: 'Action',
    price: 3000,
    svgContent: createSvg(`
      <circle cx="100" cy="100" r="92" stroke="#ff4500" stroke-width="8" stroke-dasharray="10 5" filter="url(#heavyGlow)" />
      <circle cx="100" cy="100" r="92" stroke="#ff8c00" stroke-width="4" stroke-dasharray="20 10" />
    `),
    rarity: 'rare'
  },
  {
    id: 'bullet-storm',
    name: 'Bullet Storm',
    category: 'Action',
    price: 2200,
    svgContent: createSvg(`
       <rect x="15" y="15" width="170" height="170" stroke="#adb5bd" stroke-width="4" stroke-dasharray="20 20" />
       <circle cx="15" cy="15" r="5" fill="#fcc419" />
       <circle cx="185" cy="15" r="5" fill="#fcc419" />
       <circle cx="15" cy="185" r="5" fill="#fcc419" />
       <circle cx="185" cy="185" r="5" fill="#fcc419" />
       <path d="M0 0 L40 40 M200 0 L160 40 M0 200 L40 160 M200 200 L160 160" stroke="#495057" stroke-width="2" />
    `),
    rarity: 'uncommon'
  },

  // --- ANIME ---
  {
    id: 'sakura-petals',
    name: 'Cherry Blossom',
    category: 'Anime',
    price: 3000,
    svgContent: createSvg(`
      <rect x="10" y="10" width="180" height="180" stroke="#faa2c1" stroke-width="6" rx="20" />
      <circle cx="180" cy="20" r="10" fill="#f783ac" />
      <circle cx="20" cy="180" r="10" fill="#f783ac" />
      <circle cx="40" cy="20" r="6" fill="#fcc2d7" />
      <circle cx="160" cy="180" r="6" fill="#fcc2d7" />
      <path d="M10 10 Q 50 50 20 80" stroke="#f06595" stroke-width="2" fill="none" />
    `),
    rarity: 'rare'
  },
  {
    id: 'magical-girl',
    name: 'Star Guardian',
    category: 'Anime',
    price: 2800,
    svgContent: createSvg(`
      <defs><linearGradient id="starGrad" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fff0f6" /><stop offset="100%" stop-color="#f783ac" /></linearGradient></defs>
      <circle cx="100" cy="100" r="95" stroke="url(#starGrad)" stroke-width="8" fill="none" />
      <path d="M100 10 L110 30 L130 30 L115 45 L120 65 L100 50 L80 65 L85 45 L70 30 L90 30 Z" fill="#ffd43b" stroke="#f08c00" stroke-width="2" transform="translate(-100, -100) scale(0.5) translate(300, 100)" /> 
      <circle cx="100" cy="190" r="8" fill="#ffd43b" />
    `),
    rarity: 'rare'
  },
  {
    id: 'speed-lines',
    name: 'Shonen Power',
    category: 'Anime',
    price: 1500,
    svgContent: createSvg(`
       <path d="M100 0 L105 20 M100 200 L95 180 M0 100 L20 105 M200 100 L180 95" stroke="#fff" stroke-width="2" />
       <path d="M20 20 L40 40 M180 180 L160 160 M20 180 L40 160 M180 20 L160 40" stroke="#fff" stroke-width="3" />
       <rect x="10" y="10" width="180" height="180" stroke="#fff" stroke-width="2" fill="none" />
    `),
    rarity: 'uncommon'
  },

  // --- HORROR ---
  {
    id: 'slime',
    name: 'Toxic Sludge',
    category: 'Horror',
    price: 1200,
    svgContent: createSvg(`
       <path d="M10,10 L190,10 L190,190 L10,190 Z" fill="none" stroke="#b2f2bb" stroke-width="2"/>
       <path d="M10,20 Q30,40 50,20 T90,20 T130,20 T170,20 T190,40 V10 H10 Z" fill="#40c057" />
       <path d="M10,190 V170 Q30,150 50,170 T90,170 T130,170 T170,170 T190,150 V190 H10 Z" fill="#40c057" />
    `),
    rarity: 'uncommon'
  },
  {
    id: 'blood-moon',
    name: 'Blood Moon',
    category: 'Horror',
    price: 3666,
    svgContent: createSvg(`
      <circle cx="100" cy="100" r="95" stroke="#c92a2a" stroke-width="2" fill="none" filter="url(#heavyGlow)" />
      <circle cx="100" cy="100" r="90" stroke="#e03131" stroke-width="4" stroke-dasharray="5 50" />
      <path d="M0 200 L50 150 L100 200 L150 150 L200 200" fill="#5c0000" opacity="0.6" />
    `),
    rarity: 'mythical'
  },
  {
    id: 'void-stare',
    name: 'The Void',
    category: 'Horror',
    price: 2400,
    svgContent: createSvg(`
      <rect x="0" y="0" width="200" height="200" fill="none" stroke="url(#voidGrad)" stroke-width="20" />
      <circle cx="30" cy="30" r="5" fill="#fff" />
      <circle cx="170" cy="170" r="5" fill="#fff" />
      <circle cx="170" cy="30" r="5" fill="#fff" />
      <circle cx="30" cy="170" r="5" fill="#fff" />
    `),
    rarity: 'rare'
  },

  // --- RETRO ---
  {
    id: 'synthwave',
    name: 'Synth Sun',
    category: 'Retro',
    price: 2200,
    svgContent: createSvg(`
      <defs><linearGradient id="synthGrad" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="#fcc419" /><stop offset="100%" stop-color="#d6336c" /></linearGradient></defs>
      <rect x="10" y="10" width="180" height="180" stroke="url(#synthGrad)" stroke-width="6" />
      <path d="M10 150 H190" stroke="#d6336c" stroke-width="2" />
      <path d="M10 170 H190" stroke="#d6336c" stroke-width="4" />
    `),
    rarity: 'rare'
  },
  {
    id: 'pixel-heart',
    name: '8-Bit Love',
    category: 'Retro',
    price: 1000,
    svgContent: createSvg(`
      <rect x="10" y="10" width="180" height="180" stroke="#fab005" stroke-width="4" stroke-dasharray="10 10" shape-rendering="crispEdges" />
      <path d="M10 10 H30 V30 H10 Z M170 10 H190 V30 H170 Z M10 170 H30 V190 H10 Z M170 170 H190 V190 H170 Z" fill="#ff6b6b" shape-rendering="crispEdges" />
    `),
    rarity: 'common'
  },

  // --- NATURE ---
  {
    id: 'summer-splash',
    name: 'Pool Party',
    category: 'Nature',
    price: 1500,
    svgContent: createSvg(`
      <rect x="8" y="8" width="184" height="184" rx="20" stroke="#4dabf7" stroke-width="8" />
      <circle cx="180" cy="20" r="15" fill="#ffd43b" />
      <path d="M10 180 Q 50 160 100 180 T 190 180" stroke="#fff" stroke-width="5" fill="none" />
    `),
    rarity: 'uncommon'
  },
  {
    id: 'mossy-stone',
    name: 'Ancient Ruin',
    category: 'Nature',
    price: 1000,
    svgContent: createSvg(`
      <rect x="10" y="10" width="180" height="180" stroke="#5c940d" stroke-width="12" rx="4" filter="url(#noise)" />
      <rect x="10" y="10" width="180" height="180" stroke="#82c91e" stroke-width="2" rx="4" stroke-dasharray="5 5" />
    `),
    rarity: 'common'
  },
  {
    id: 'ice-shards',
    name: 'Frostbite',
    category: 'Nature',
    price: 4500,
    svgContent: createSvg(`
       <polygon points="100,0 200,100 100,200 0,100" fill="none" stroke="#a5d8ff" stroke-width="4" />
       <path d="M100,0 L120,30 M200,100 L170,120 M100,200 L80,170 M0,100 L30,80" stroke="#fff" stroke-width="2" />
       <circle cx="100" cy="100" r="95" stroke="url(#iceGrad)" stroke-width="4" fill="none" />
    `),
    rarity: 'mythical'
  }
];