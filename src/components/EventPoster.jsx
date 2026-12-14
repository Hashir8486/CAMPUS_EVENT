import React, { useId } from 'react';
import { formatShortDate } from '../utils/dates';

const PALETTES = {
  vermilion: {
    bg: '#D93200',
    fg: '#FAF7F0',
    accent: '#F2D600',
    rule: '#121110',
    pillBg: '#121110',
    pillFg: '#FAF7F0',
  },
  forest: {
    bg: '#24523E',
    fg: '#F4EFE6',
    accent: '#F2D600',
    rule: '#121110',
    pillBg: '#FAF7F0',
    pillFg: '#121110',
  },
  ochre: {
    bg: '#F2D600',
    fg: '#121110',
    accent: '#D93200',
    rule: '#121110',
    pillBg: '#121110',
    pillFg: '#F2D600',
  },
  ink: {
    bg: '#151412',
    fg: '#F4EFE6',
    accent: '#FF5526',
    rule: '#F4EFE6',
    pillBg: '#FF5526',
    pillFg: '#FFFFFF',
  },
  'paper-ink': {
    bg: '#EAE3D2',
    fg: '#121110',
    accent: '#D93200',
    rule: '#121110',
    pillBg: '#D93200',
    pillFg: '#FFFFFF',
  },
};

function PosterArtworkSvg({ archetype, fg, accent, uid }) {
  switch (archetype) {
    case 'concentric-waves':
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke={accent} strokeWidth="2.5" opacity="0.38">
            <circle cx="330" cy="240" r="45" />
            <circle cx="330" cy="240" r="85" />
            <circle cx="330" cy="240" r="125" strokeDasharray="8 6" />
            <circle cx="330" cy="240" r="165" />
            <circle cx="330" cy="240" r="210" strokeWidth="1.2" />
          </g>
          <path d="M0 280 Q 100 230 200 280 T 400 280" fill="none" stroke={fg} strokeWidth="2" opacity="0.22" />
          <path d="M0 296 Q 100 246 200 296 T 400 296" fill="none" stroke={fg} strokeWidth="2" opacity="0.16" />
        </svg>
      );

    case 'diagonal-stencil':
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`stripes-${uid}`} width="24" height="24" patternTransform="rotate(35)" patternUnits="userSpaceOnUse">
              <rect width="10" height="24" fill={fg} opacity="0.1" />
            </pattern>
          </defs>
          <rect width="400" height="320" fill={`url(#stripes-${uid})`} />
          <polygon points="270,0 400,0 400,210 210,210" fill={accent} opacity="0.28" />
          <rect x="290" y="34" width="70" height="70" fill="none" stroke={fg} strokeWidth="3" opacity="0.35" />
        </svg>
      );

    case 'bauhaus-blocks':
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <circle cx="325" cy="95" r="78" fill={accent} opacity="0.34" />
          <rect x="240" y="175" width="160" height="145" fill={fg} opacity="0.1" />
          <path d="M 240 175 A 80 80 0 0 1 320 95 L 320 175 Z" fill={fg} opacity="0.18" />
          <line x1="0" y1="175" x2="400" y2="175" stroke={fg} strokeWidth="1.5" opacity="0.25" />
          <line x1="240" y1="0" x2="240" y2="320" stroke={fg} strokeWidth="1.5" opacity="0.25" />
        </svg>
      );

    case 'topographic':
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <g fill="none" stroke={accent} strokeWidth="1.8" opacity="0.35">
            <path d="M-20,260 C80,200 140,300 240,220 C320,160 360,210 430,150" />
            <path d="M-20,230 C80,170 140,270 240,190 C320,130 360,180 430,120" />
            <path d="M-20,200 C80,140 140,240 240,160 C320,100 360,150 430,90" />
            <path d="M-20,170 C80,110 140,210 240,130 C320,70 360,120 430,60" />
          </g>
          <circle cx="330" cy="80" r="24" fill={accent} opacity="0.4" />
        </svg>
      );

    case 'halftone-split':
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`dots-${uid}`} width="14" height="14" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="2.2" fill={fg} opacity="0.22" />
            </pattern>
          </defs>
          <rect x="200" y="0" width="200" height="320" fill={`url(#dots-${uid})`} />
          <circle cx="200" cy="160" r="90" fill={accent} opacity="0.28" />
          <line x1="200" y1="0" x2="200" y2="320" stroke={fg} strokeWidth="2" opacity="0.3" />
        </svg>
      );

    case 'constructivist-rays':
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <g fill={accent} opacity="0.28">
            <polygon points="360,290 120,0 185,0" />
            <polygon points="360,290 245,0 305,0" />
            <polygon points="360,290 0,85 0,150" />
            <polygon points="360,290 0,210 0,260" />
          </g>
          <circle cx="340" cy="270" r="46" fill={fg} opacity="0.18" />
        </svg>
      );

    case 'swiss-grid':
    default:
      return (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 320" preserveAspectRatio="xMidYMid slice">
          <defs>
            <pattern id={`sgrid-${uid}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke={fg} strokeWidth="1" opacity="0.18" />
            </pattern>
          </defs>
          <rect width="400" height="320" fill={`url(#sgrid-${uid})`} />
          <circle cx="320" cy="240" r="64" fill="none" stroke={accent} strokeWidth="14" opacity="0.45" />
          <rect x="280" y="40" width="80" height="20" fill={accent} opacity="0.5" />
        </svg>
      );
  }
}

/**
 * Dynamic print-poster SVG + typographic artwork generator for every event.
 */
export function EventPoster({ event, size = 'md', className = '' }) {
  const uid = useId().replace(/:/g, '');
  const config = event?.posterConfig || {};
  const palette = PALETTES[config.palette] || PALETTES.vermilion;
  const archetype = config.archetype || 'swiss-grid';
  const issueNo = config.issueNo || 'ED';

  const dateLabel = event?.date ? formatShortDate(event.date) : 'SOON';
  const isFree = Number(event?.price || 0) === 0;

  const sizeClass = {
    xs: 'min-h-[155px] p-4',
    sm: 'min-h-[210px] p-4',
    md: 'min-h-[255px] p-5',
    lg: 'min-h-[340px] md:min-h-[390px] p-6 md:p-8',
    tall: 'min-h-[400px] md:min-h-[470px] p-6 md:p-8',
  }[size] || 'min-h-[255px] p-5';

  const titleClass = {
    xs: 'text-lg leading-tight',
    sm: 'text-xl leading-[1.02]',
    md: 'text-2xl leading-[0.98]',
    lg: 'text-3xl md:text-5xl leading-[0.94]',
    tall: 'text-3xl md:text-5xl leading-[0.94]',
  }[size] || 'text-2xl leading-[0.98]';

  return (
    <div
      className={`relative overflow-hidden border-2 border-ink flex flex-col justify-between select-none ${sizeClass} ${className}`}
      style={{ backgroundColor: palette.bg, color: palette.fg }}
    >
      <PosterArtworkSvg archetype={archetype} fg={palette.fg} accent={palette.accent} uid={uid} />

      {/* Top Edition Bar */}
      <div
        className="relative z-10 flex items-center justify-between gap-2 pb-2.5 border-b font-mono text-[10px] tracking-widest uppercase font-bold"
        style={{ borderColor: `${palette.fg}45` }}
      >
        <span className="truncate">
          № {issueNo} · {event?.clubName || 'VANGUARD CLUB'}
        </span>
        <span
          className="px-2 py-0.5 shrink-0 border border-ink font-bold"
          style={{ backgroundColor: palette.pillBg, color: palette.pillFg }}
        >
          {event?.subType || event?.category || 'EVENT'}
        </span>
      </div>

      {/* Main Poster Headline */}
      <div className="relative z-10 my-auto py-3">
        <div className="font-serif italic text-xs md:text-sm opacity-90 mb-1">
          VIT Bengaluru Campus Press
        </div>
        <h3 className={`font-display font-extrabold tracking-tight uppercase line-clamp-3 ${titleClass}`}>
          {event?.title || 'UNTITLED CAMPUS EVENT'}
        </h3>
        {(size === 'lg' || size === 'tall') && event?.tagline && (
          <p className="font-body text-xs md:text-sm mt-3 max-w-md opacity-90 line-clamp-2">
            {event.tagline}
          </p>
        )}
      </div>

      {/* Bottom Stamp Strip */}
      <div
        className="relative z-10 pt-2.5 border-t flex items-end justify-between gap-2 font-mono text-[11px]"
        style={{ borderColor: `${palette.fg}45` }}
      >
        <div className="leading-tight">
          <div className="opacity-75 text-[9px] tracking-widest uppercase">DATE // VENUE</div>
          <div className="font-bold mt-0.5">
            {dateLabel} · {event?.venueCode || 'CAMPUS'}
          </div>
        </div>

        <div
          className="px-2.5 py-1 border border-ink font-bold uppercase text-[11px] shrink-0"
          style={{ backgroundColor: palette.accent, color: '#121110' }}
        >
          {isFree ? 'FREE PASS' : `₹${event.price}`}
        </div>
      </div>
    </div>
  );
}
