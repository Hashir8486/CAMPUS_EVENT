import React, { useEffect, useMemo, useState } from 'react';
import { X, Maximize2, ChevronLeft, ChevronRight } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/mockData';
import { EventPoster } from '../components/EventPoster';

export function Gallery() {
  const [category, setCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(-1);

  const categories = ['All', 'Cultural', 'Tech', 'Sports', 'Entrepreneurship', 'Literary', 'Social Impact'];

  const items = useMemo(
    () => (category === 'All' ? GALLERY_ITEMS : GALLERY_ITEMS.filter((g) => g.category === category)),
    [category]
  );

  useEffect(() => {
    if (activeIndex < 0) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setActiveIndex(-1);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex >= 0 ? items[activeIndex] : null;

  const toPosterShape = (g) => ({
    id: g.id,
    title: g.title,
    tagline: g.caption,
    clubName: g.club,
    category: g.category,
    subType: g.year,
    date: `${g.year}-10-15`,
    venueCode: 'ARCHIVE',
    price: 0,
    posterConfig: {
      archetype: g.archetype,
      palette: g.palette,
      issueNo: g.id.replace('gal-', 'AR-'),
    },
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      <div className="border-b-2 border-ink pb-6">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
          VISUAL VAULT // ARCHIVE PRINTS
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
          Campus <span className="font-serif italic font-normal text-vermilion">Gallery</span>
        </h1>
        <p className="font-body text-sm sm:text-base text-ink-muted mt-2 max-w-2xl">
          Screen-printed editions and festival snapshots preserved from OAT concerts, late-night lab sprints, and north turf finals.
        </p>
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => {
              setCategory(cat);
              setActiveIndex(-1);
            }}
            className={`px-3 py-1.5 border-2 transition-colors ${
              category === cat
                ? 'bg-vermilion text-white border-ink shadow-hard-xs'
                : 'bg-paper-elevated text-ink border-ink/40 hover:border-ink'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Masonry Columns Layout */}
      <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
        {items.map((item, idx) => {
          const sizeMap = { tall: 'tall', wide: 'xs', square: 'md' };
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="break-inside-avoid block w-full text-left bg-paper-elevated border-2 border-ink shadow-hard hover:-translate-y-1 transition-transform group"
            >
              <div className="relative">
                <EventPoster event={toPosterShape(item)} size={sizeMap[item.aspect] || 'md'} className="border-0 border-b-2" />
                <span className="absolute bottom-3 right-3 p-1.5 bg-[#121110] text-white border border-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-4 space-y-1">
                <div className="font-mono text-[10px] font-bold uppercase text-vermilion flex justify-between">
                  <span>{item.club}</span>
                  <span>{item.year}</span>
                </div>
                <p className="font-body text-xs text-ink-muted">{item.caption}</p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Lightbox */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/85"
          role="dialog"
          aria-modal="true"
          aria-label="Gallery archive lightbox"
        >
          <div className="relative w-full max-w-2xl bg-paper border-3 border-ink shadow-hard-xl p-5 sm:p-7 space-y-5">
            <div className="flex items-center justify-between border-b-2 border-ink pb-3 font-mono text-xs font-bold uppercase">
              <span>
                PLATE {activeIndex + 1} OF {items.length} // {activeItem.category}
              </span>
              <button
                type="button"
                onClick={() => setActiveIndex(-1)}
                className="p-1.5 border border-ink bg-paper-card hover:bg-vermilion hover:text-white"
                aria-label="Close lightbox"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <EventPoster event={toPosterShape(activeItem)} size="lg" />

            <div className="flex items-center justify-between gap-4">
              <p className="font-body text-sm text-ink-muted">{activeItem.caption}</p>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i - 1 + items.length) % items.length)}
                  className="p-2 border-2 border-ink bg-paper-card hover:bg-highlight hover:text-[#121110]"
                  aria-label="Previous plate"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((i) => (i + 1) % items.length)}
                  className="p-2 border-2 border-ink bg-paper-card hover:bg-highlight hover:text-[#121110]"
                  aria-label="Next plate"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
