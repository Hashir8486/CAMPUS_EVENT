import React from 'react';
import { Link } from 'react-router-dom';
import { formatShortDate } from '../utils/dates';

export function MarqueeTicker({ events = [] }) {
  const tickerItems = events.length > 0
    ? events.slice(0, 8).map((ev) => ({
        id: ev.id,
        text: `${formatShortDate(ev.date)} // ${ev.title.toUpperCase()} · ${ev.venueCode} · ${
          ev.price === 0 ? 'FREE' : `₹${ev.price}`
        }`,
      }))
    : [
        { id: 'vanguard-hackfest-26', text: 'VANGUARD HACKFEST // 36H CODE SPRINT · AUD-A1' },
        { id: 'beatwave-rock-night', text: 'BEATWAVE ’26 // INDIE ROCK FEST · OAT-01' },
      ];

  const loop = [...tickerItems, ...tickerItems, ...tickerItems];

  return (
    <div className="border-y-2 border-ink bg-ink text-paper overflow-hidden select-none">
      <div className="flex items-center whitespace-nowrap animate-marquee hover:[animation-play-state:paused] py-2.5 font-mono text-xs font-bold tracking-wider">
        {loop.map((item, idx) => (
          <Link
            key={`${item.id}-${idx}`}
            to={`/events/${item.id}`}
            className="inline-flex items-center gap-4 px-4 hover:text-highlight transition-colors"
          >
            <span>{item.text}</span>
            <span className="text-vermilion font-black" aria-hidden="true">/</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
