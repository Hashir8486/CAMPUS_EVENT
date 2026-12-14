import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, Users, Calendar } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function Clubs() {
  const { clubs, events, joinedClubs } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');

  const categories = ['All', 'Tech', 'Cultural', 'Sports', 'Entrepreneurship', 'Literary', 'Social Impact'];

  const filtered = useMemo(() => {
    return clubs.filter((c) => {
      if (category !== 'All' && c.category !== category) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          c.name.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [clubs, category, query]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      <div className="border-b-2 border-ink pb-6">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
          DIRECTORY // 12 STUDENT SOCIETIES
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
          Campus <span className="font-serif italic font-normal text-vermilion">Clubs & Guilds</span>
        </h1>
        <p className="font-body text-sm sm:text-base text-ink-muted mt-2 max-w-2xl">
          Find your crew at VIT Bengaluru—from compilers and autonomous combat bots to acoustic jam basements and 16mm rooftop cinema.
        </p>
      </div>

      {/* Search & Category Tabs */}
      <div className="space-y-4 font-mono">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-3.5 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search societies by name, interest, or discipline..."
            className="w-full pl-12 pr-4 py-3 border-2 border-ink bg-paper-elevated shadow-hard-sm text-sm"
          />
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-bold uppercase">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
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
      </div>

      {/* Directory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((club, idx) => {
          const clubEventsCount = events.filter((e) => e.clubId === club.id).length;
          const isMember = joinedClubs.includes(club.id);

          return (
            <article
              key={club.id}
              className="bg-paper-elevated border-2 border-ink shadow-hard p-6 flex flex-col justify-between gap-5 group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div
                    className="w-12 h-12 border-2 border-ink text-white font-display font-extrabold text-lg flex items-center justify-center shadow-hard-xs shrink-0"
                    style={{ backgroundColor: club.themeColor }}
                  >
                    {club.shortName.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="flex flex-wrap gap-1.5 font-mono text-[10px] font-bold uppercase justify-end">
                    <span className="px-2 py-0.5 bg-paper-card border border-ink">
                      № {String(idx + 1).padStart(2, '0')}
                    </span>
                    {isMember && (
                      <span className="px-2 py-0.5 bg-forest text-white border border-ink">
                        JOINED
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <div className="font-mono text-[10px] font-bold uppercase text-vermilion">
                    {club.category} · EST. {club.established}
                  </div>
                  <Link to={`/clubs/${club.id}`}>
                    <h2 className="font-display font-extrabold text-2xl uppercase text-ink group-hover:text-vermilion transition-colors mt-1">
                      {club.name}
                    </h2>
                  </Link>
                  <p className="font-serif italic text-sm text-ink-muted mt-1">“{club.tagline}”</p>
                </div>

                <p className="font-body text-xs sm:text-sm text-ink-muted line-clamp-3">
                  {club.description}
                </p>
              </div>

              <div className="pt-4 border-t-2 border-ink flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-3 text-ink-muted font-bold">
                  <span className="inline-flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-vermilion" /> {club.memberCount}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-forest" /> {clubEventsCount} Events
                  </span>
                </div>

                <Link
                  to={`/clubs/${club.id}`}
                  className="btn-press px-3.5 py-2 bg-ink text-paper border border-ink font-bold uppercase inline-flex items-center gap-1"
                >
                  <span>Profile</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
