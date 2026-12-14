import React, { useState, useEffect } from 'react';
import { VENUES } from '../data/mockData';
import { MapPin, Navigation, Building2 } from 'lucide-react';

export function InteractiveMap({ selectedVenueCode = 'AUD-A1' }) {
  const [activeVenue, setActiveVenue] = useState(
    () => VENUES.find((v) => v.code === selectedVenueCode) || VENUES[0]
  );

  useEffect(() => {
    const found = VENUES.find((v) => v.code === selectedVenueCode);
    if (found) setActiveVenue(found);
  }, [selectedVenueCode]);

  return (
    <div className="border-2 border-ink bg-paper-elevated shadow-hard p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3">
        <div>
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-vermilion">
            ARCHITECTURAL SECTOR PLAN
          </span>
          <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase tracking-tight text-ink flex items-center gap-2 mt-0.5">
            <MapPin className="w-5 h-5 text-vermilion shrink-0" />
            <span>VIT Bengaluru Campus Map</span>
          </h3>
        </div>
        <span className="font-mono text-xs font-bold bg-highlight text-[#121110] px-3 py-1 border border-ink">
          PIN: {activeVenue.code}
        </span>
      </div>

      {/* Interactive Architectural SVG Blueprint */}
      <div className="bg-paper-card border-2 border-ink p-3 sm:p-4 overflow-hidden">
        <svg
          viewBox="0 0 600 300"
          className="w-full h-auto max-h-[310px] select-none font-mono"
          role="img"
          aria-label="Interactive Vanguard Campus Venue Map"
        >
          <defs>
            <pattern id="blueprint-grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" strokeWidth="0.6" opacity="0.16" />
            </pattern>
          </defs>

          <rect width="600" height="300" fill="url(#blueprint-grid)" />

          {/* Main Campus Axis Roads */}
          <line x1="40" y1="150" x2="560" y2="150" stroke="currentColor" strokeWidth="14" opacity="0.1" />
          <line x1="300" y1="20" x2="300" y2="280" stroke="currentColor" strokeWidth="14" opacity="0.1" />
          <line x1="40" y1="150" x2="560" y2="150" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.35" />
          <line x1="300" y1="20" x2="300" y2="280" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 4" opacity="0.35" />

          {/* Central Quadrangle */}
          <circle cx="300" cy="150" r="36" fill="var(--color-forest)" opacity="0.22" stroke="currentColor" strokeWidth="1.5" />
          <text x="300" y="153" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="bold">
            QUAD
          </text>

          {/* Compass Rose */}
          <g transform="translate(565, 30)" opacity="0.6">
            <circle cx="0" cy="0" r="14" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <polygon points="0,-10 3,0 0,-2 -3,0" fill="var(--color-vermilion)" />
            <text x="0" y="-17" textAnchor="middle" fill="currentColor" fontSize="8" fontWeight="bold">N</text>
          </g>

          {/* Clickable Venue Blocks */}
          {VENUES.map((v) => {
            const isSelected = activeVenue.code === v.code;
            const boxW = 112;
            const boxH = 44;
            return (
              <g
                key={v.id}
                transform={`translate(${v.mapX - boxW / 2}, ${v.mapY - boxH / 2})`}
                onClick={() => setActiveVenue(v)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveVenue(v);
                  }
                }}
                aria-label={`Select ${v.name}`}
              >
                {isSelected && (
                  <rect
                    x="-4"
                    y="-4"
                    width={boxW + 8}
                    height={boxH + 8}
                    fill="none"
                    stroke="var(--color-vermilion)"
                    strokeWidth="2.5"
                    strokeDasharray="4 3"
                  />
                )}
                <rect
                  width={boxW}
                  height={boxH}
                  fill={isSelected ? 'var(--color-vermilion)' : 'var(--bg-elevated)'}
                  stroke="var(--border-color)"
                  strokeWidth="2"
                />
                <text
                  x={boxW / 2}
                  y="19"
                  textAnchor="middle"
                  fill={isSelected ? '#FFFFFF' : 'var(--text-ink)'}
                  fontSize="10"
                  fontWeight="bold"
                >
                  {v.code}
                </text>
                <text
                  x={boxW / 2}
                  y="33"
                  textAnchor="middle"
                  fill={isSelected ? '#FAF7F0' : 'var(--text-muted)'}
                  fontSize="8"
                >
                  {v.capacity} CAP
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Selected Venue Quick Selector Pills */}
      <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
        {VENUES.map((v) => (
          <button
            key={v.id}
            type="button"
            onClick={() => setActiveVenue(v)}
            className={`px-2.5 py-1 border border-ink font-bold uppercase transition-colors ${
              activeVenue.code === v.code
                ? 'bg-ink text-paper'
                : 'bg-paper text-ink hover:bg-paper-card'
            }`}
          >
            {v.code}
          </button>
        ))}
      </div>

      {/* Active Venue Details Footer */}
      <div className="bg-paper border-2 border-ink p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono">
        <div className="space-y-1">
          <div className="font-display font-extrabold text-lg uppercase text-ink flex items-center gap-2">
            <Building2 className="w-4 h-4 text-vermilion shrink-0" />
            <span>{activeVenue.name}</span>
          </div>
          <p className="text-xs text-ink-muted">
            {activeVenue.block} · {activeVenue.type} · Capacity {activeVenue.capacity}
          </p>
        </div>

        <a
          href={`https://maps.google.com/?q=${encodeURIComponent(`Vanguard Institute of Technology ${activeVenue.name} Bengaluru`)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-press px-4 py-2 bg-ink text-paper border-2 border-ink text-xs font-bold uppercase inline-flex items-center gap-1.5 shrink-0"
        >
          <Navigation className="w-3.5 h-3.5 text-highlight" />
          <span>Directions</span>
        </a>
      </div>
    </div>
  );
}
