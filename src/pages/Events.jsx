import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Grid,
  List,
  Calendar as CalendarIcon,
  Bookmark,
  Flame,
  X,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VENUES } from '../data/mockData';
import { EventPoster } from '../components/EventPoster';
import {
  formatShortDate,
  getDaysDiffFromToday,
  isPastDate,
  isThisWeek,
  isToday,
} from '../utils/dates';

export function Events() {
  const { events, clubs, savedIds, toggleSaveEvent, openRegistrationModal } = useApp();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [dateRange, setDateRange] = useState(searchParams.get('date') || 'Upcoming');
  const [fee, setFee] = useState('All');
  const [clubId, setClubId] = useState('All');
  const [venueCode, setVenueCode] = useState('All');
  const [sortBy, setSortBy] = useState('date');
  const [viewMode, setViewMode] = useState('grid'); // grid | list | calendar

  // Calendar view state inside Discovery page
  const [calMonth, setCalMonth] = useState(() => new Date());

  useEffect(() => {
    const paramCat = searchParams.get('category');
    const paramDate = searchParams.get('date');
    if (paramCat) setCategory(paramCat);
    if (paramDate) setDateRange(paramDate);
  }, [searchParams]);

  const categories = ['All', 'Tech', 'Cultural', 'Sports', 'Literary', 'Entrepreneurship', 'Social Impact'];

  const filteredEvents = useMemo(() => {
    return events
      .filter((ev) => {
        if (query.trim()) {
          const q = query.toLowerCase();
          const hit =
            ev.title.toLowerCase().includes(q) ||
            (ev.tagline || '').toLowerCase().includes(q) ||
            ev.clubName.toLowerCase().includes(q) ||
            ev.venue.toLowerCase().includes(q) ||
            ev.category.toLowerCase().includes(q) ||
            (ev.subType || '').toLowerCase().includes(q);
          if (!hit) return false;
        }

        if (category !== 'All' && ev.category !== category) return false;
        if (fee === 'Free' && Number(ev.price) > 0) return false;
        if (fee === 'Paid' && Number(ev.price) === 0) return false;
        if (clubId !== 'All' && ev.clubId !== clubId) return false;
        if (venueCode !== 'All' && ev.venueCode !== venueCode) return false;

        const diff = getDaysDiffFromToday(ev.date);
        if (dateRange === 'Upcoming' && diff < 0) return false;
        if (dateRange === 'Today' && !isToday(ev.date)) return false;
        if (dateRange === 'Week' && !isThisWeek(ev.date)) return false;
        if (dateRange === 'Month' && (diff < 0 || diff > 30)) return false;
        if (dateRange === 'Past' && !isPastDate(ev.date)) return false;

        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'date') return a.date.localeCompare(b.date);
        if (sortBy === 'filling') {
          const aLeft = Math.max(0, a.seatsTotal - a.seatsBooked) / Math.max(1, a.seatsTotal);
          const bLeft = Math.max(0, b.seatsTotal - b.seatsBooked) / Math.max(1, b.seatsTotal);
          return aLeft - bLeft;
        }
        if (sortBy === 'price') return Number(a.price) - Number(b.price);
        if (sortBy === 'popular') return b.seatsBooked - a.seatsBooked;
        return 0;
      });
  }, [events, query, category, dateRange, fee, clubId, venueCode, sortBy]);

  const resetFilters = () => {
    setQuery('');
    setCategory('All');
    setDateRange('Upcoming');
    setFee('All');
    setClubId('All');
    setVenueCode('All');
    setSortBy('date');
    setSearchParams({});
  };

  // Calendar grid helper
  const year = calMonth.getFullYear();
  const monthIdx = calMonth.getMonth();
  const firstDayOffset = new Date(year, monthIdx, 1).getDay();
  const daysInMonth = new Date(year, monthIdx + 1, 0).getDate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      {/* Page Masthead */}
      <div className="border-b-2 border-ink pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
            DIRECTORY // CAMPUS INDEX
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
            Discover <span className="font-serif italic font-normal text-vermilion">All Events</span>
          </h1>
        </div>

        {/* Grid / List / Calendar View Toggle */}
        <div className="inline-flex border-2 border-ink bg-paper-card p-1 shadow-hard-xs font-mono text-xs font-bold uppercase self-start md:self-auto">
          {[
            { id: 'grid', label: 'Grid', icon: Grid },
            { id: 'list', label: 'List', icon: List },
            { id: 'calendar', label: 'Calendar', icon: CalendarIcon },
          ].map((mode) => {
            const Icon = mode.icon;
            const active = viewMode === mode.id;
            return (
              <button
                key={mode.id}
                type="button"
                onClick={() => setViewMode(mode.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 transition-colors ${
                  active ? 'bg-vermilion text-white border border-ink' : 'text-ink hover:bg-paper'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{mode.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Search & Multi-Faceted Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="w-5 h-5 absolute left-4 top-3.5 text-ink-muted" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title, club, venue code (OAT-01), or sub-type (Hackathon, Slam, Futsal)..."
            aria-label="Search campus events"
            className="w-full pl-12 pr-10 py-3 bg-paper-elevated border-2 border-ink shadow-hard-sm font-mono text-sm text-ink"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="absolute right-3 top-3 p-1 text-ink-muted hover:text-ink"
              aria-label="Clear search query"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="bg-paper-card border-2 border-ink p-4 shadow-hard-xs space-y-4 font-mono">
          {/* Category Chips */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`px-3 py-1.5 border transition-colors uppercase ${
                    category === cat
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-paper text-ink border-ink/35 hover:border-ink'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-[11px] font-bold uppercase text-vermilion hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Filters</span>
            </button>
          </div>

          {/* Dropdown Controls: Date Range, Fee, Club, Venue, Sort */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-3 border-t border-ink/20 text-xs">
            <div>
              <label className="block text-[10px] font-bold uppercase text-ink-muted mb-1">Date Window</label>
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                className="w-full p-2 border-2 border-ink bg-paper-elevated font-bold"
              >
                <option value="Upcoming">All Upcoming</option>
                <option value="All">Include Past</option>
                <option value="Today">Happening Today</option>
                <option value="Week">Next 7 Days</option>
                <option value="Month">Next 30 Days</option>
                <option value="Past">Past Archive</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-ink-muted mb-1">Entry Fee</label>
              <select
                value={fee}
                onChange={(e) => setFee(e.target.value)}
                className="w-full p-2 border-2 border-ink bg-paper-elevated font-bold"
              >
                <option value="All">Free & Paid</option>
                <option value="Free">Free Only</option>
                <option value="Paid">Paid Entry</option>
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-ink-muted mb-1">Organizing Club</label>
              <select
                value={clubId}
                onChange={(e) => setClubId(e.target.value)}
                className="w-full p-2 border-2 border-ink bg-paper-elevated font-bold"
              >
                <option value="All">All 12 Clubs</option>
                {clubs.map((c) => (
                  <option key={c.id} value={c.id}>{c.shortName}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase text-ink-muted mb-1">Venue</label>
              <select
                value={venueCode}
                onChange={(e) => setVenueCode(e.target.value)}
                className="w-full p-2 border-2 border-ink bg-paper-elevated font-bold"
              >
                <option value="All">All Venues</option>
                {VENUES.map((v) => (
                  <option key={v.id} value={v.code}>{v.code} — {v.name}</option>
                ))}
              </select>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <label className="block text-[10px] font-bold uppercase text-ink-muted mb-1">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-2 border-2 border-ink bg-paper-elevated font-bold"
              >
                <option value="date">Chronological</option>
                <option value="filling">Filling Fastest</option>
                <option value="popular">Most Popular</option>
                <option value="price">Price: Low to High</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between font-mono text-xs font-bold text-ink-muted border-b border-ink/20 pb-2">
        <span>SHOWING {filteredEvents.length} OF {events.length} CAMPUS LISTINGS</span>
        <span className="uppercase">{viewMode} VIEW</span>
      </div>

      {/* VIEW 1: GRID VIEW */}
      {viewMode === 'grid' && filteredEvents.length > 0 && (
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {filteredEvents.map((ev) => {
              const seatsLeft = Math.max(0, ev.seatsTotal - ev.seatsBooked);
              const pct = Math.min(100, Math.round((ev.seatsBooked / ev.seatsTotal) * 100));
              const fillingFast = seatsLeft > 0 && (seatsLeft <= 25 || pct >= 84);
              const soldOut = seatsLeft === 0;
              const isPast = isPastDate(ev.date);
              const isSaved = savedIds.includes(ev.id);

              return (
                <motion.article
                  key={ev.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.2 }}
                  className="bg-paper-elevated border-2 border-ink shadow-hard flex flex-col justify-between group"
                >
                  <div className="relative">
                    <Link to={`/events/${ev.id}`}>
                      <EventPoster event={ev} size="sm" className="border-0 border-b-2" />
                    </Link>

                    {fillingFast && !isPast && (
                      <div className="absolute top-3 left-3 bg-highlight text-[#121110] border border-[#121110] px-2 py-0.5 font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1 shadow-hard-xs">
                        <Flame className="w-3 h-3 text-[#D93200]" />
                        <span>FILLING FAST · {seatsLeft} LEFT</span>
                      </div>
                    )}

                    {soldOut && !isPast && (
                      <div className="absolute top-3 left-3 bg-[#121110] text-white border border-white px-2 py-0.5 font-mono text-[10px] font-bold uppercase">
                        SOLD OUT
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => toggleSaveEvent(ev.id)}
                      aria-label={isSaved ? 'Remove bookmark' : 'Bookmark event'}
                      className={`absolute top-3 right-3 p-2 border-2 border-ink shadow-hard-xs transition-colors ${
                        isSaved
                          ? 'bg-vermilion text-white'
                          : 'bg-paper text-ink hover:bg-highlight hover:text-[#121110]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                        <span className="text-vermilion uppercase">{ev.category}</span>
                        <span className="text-ink-muted inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {ev.venueCode}
                        </span>
                      </div>
                      <Link to={`/events/${ev.id}`}>
                        <h3 className="font-display font-extrabold text-xl uppercase text-ink group-hover:text-vermilion transition-colors line-clamp-2">
                          {ev.title}
                        </h3>
                      </Link>
                      <p className="font-body text-xs text-ink-muted line-clamp-2">{ev.tagline}</p>
                    </div>

                    <div className="space-y-3">
                      {/* Seat Availability Meter */}
                      <div className="font-mono space-y-1">
                        <div className="flex justify-between text-[10px] font-bold text-ink-muted">
                          <span>{isPast ? 'ARCHIVED ATTENDANCE' : 'SEATS BOOKED'}</span>
                          <span className={fillingFast ? 'text-vermilion' : 'text-ink'}>
                            {isPast ? `${ev.seatsBooked} Attended` : `${seatsLeft} / ${ev.seatsTotal} left`}
                          </span>
                        </div>
                        <div className="h-2 w-full bg-paper-card border border-ink overflow-hidden">
                          <div
                            className={`h-full ${fillingFast || soldOut ? 'bg-vermilion' : 'bg-forest'}`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>

                      <div className="pt-3 border-t border-ink/20 flex items-center justify-between font-mono text-xs">
                        <span className="font-bold text-ink">
                          {formatShortDate(ev.date)} · {ev.time}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <Link
                            to={`/events/${ev.id}`}
                            className="px-2.5 py-1.5 border border-ink bg-paper-card font-bold uppercase hover:bg-paper"
                          >
                            Brief
                          </Link>
                          <button
                            type="button"
                            disabled={soldOut || isPast}
                            onClick={() => openRegistrationModal(ev)}
                            className={`px-3 py-1.5 border border-ink font-bold uppercase ${
                              soldOut || isPast
                                ? 'bg-paper-card text-ink-muted cursor-not-allowed'
                                : 'bg-vermilion text-white hover:bg-ink hover:text-paper transition-colors'
                            }`}
                          >
                            {isPast ? 'Ended' : soldOut ? 'Full' : ev.price === 0 ? 'Free' : `₹${ev.price}`}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      )}

      {/* VIEW 2: LIST VIEW */}
      {viewMode === 'list' && filteredEvents.length > 0 && (
        <div className="border-2 border-ink bg-paper-elevated shadow-hard divide-y-2 divide-ink">
          {filteredEvents.map((ev) => {
            const seatsLeft = Math.max(0, ev.seatsTotal - ev.seatsBooked);
            const soldOut = seatsLeft === 0;
            const isPast = isPastDate(ev.date);
            const isSaved = savedIds.includes(ev.id);

            return (
              <div
                key={ev.id}
                className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-4 items-center hover:bg-paper-card/60 transition-colors"
              >
                <div className="md:col-span-2 font-mono">
                  <div className="font-display font-extrabold text-xl text-ink">{formatShortDate(ev.date)}</div>
                  <div className="text-xs text-ink-muted">{ev.time} · {ev.venueCode}</div>
                </div>

                <div className="md:col-span-6 space-y-1">
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] font-bold uppercase">
                    <span className="bg-ink text-paper px-1.5 py-0.5">{ev.category}</span>
                    <span className="text-vermilion">{ev.clubName}</span>
                    {!isPast && seatsLeft <= 25 && seatsLeft > 0 && (
                      <span className="bg-highlight text-[#121110] px-1.5 py-0.5 border border-[#121110]">
                        {seatsLeft} LEFT
                      </span>
                    )}
                  </div>
                  <Link to={`/events/${ev.id}`}>
                    <h3 className="font-display font-extrabold text-xl uppercase text-ink hover:text-vermilion transition-colors">
                      {ev.title}
                    </h3>
                  </Link>
                  <p className="font-body text-xs text-ink-muted line-clamp-1">{ev.tagline}</p>
                </div>

                <div className="md:col-span-4 flex flex-wrap items-center justify-start md:justify-end gap-2 font-mono text-xs">
                  <button
                    type="button"
                    onClick={() => toggleSaveEvent(ev.id)}
                    aria-label="Bookmark event"
                    className={`p-2 border border-ink ${isSaved ? 'bg-vermilion text-white' : 'bg-paper text-ink'}`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                  <Link
                    to={`/events/${ev.id}`}
                    className="px-3 py-2 border border-ink bg-paper font-bold uppercase hover:bg-paper-card"
                  >
                    Details
                  </Link>
                  <button
                    type="button"
                    disabled={soldOut || isPast}
                    onClick={() => openRegistrationModal(ev)}
                    className={`btn-press px-4 py-2 border-2 border-ink font-bold uppercase ${
                      soldOut || isPast
                        ? 'bg-paper-card text-ink-muted cursor-not-allowed'
                        : 'bg-vermilion text-white'
                    }`}
                  >
                    {isPast ? 'Ended' : soldOut ? 'Sold Out' : ev.price === 0 ? 'Free Pass' : `Pass ₹${ev.price}`}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 3: INLINE CALENDAR VIEW */}
      {viewMode === 'calendar' && (
        <div className="bg-paper-elevated border-2 border-ink shadow-hard overflow-hidden">
          <div className="p-4 border-b-2 border-ink bg-paper-card flex items-center justify-between font-mono">
            <button
              type="button"
              onClick={() => setCalMonth(new Date(year, monthIdx - 1, 1))}
              className="p-1.5 border border-ink bg-paper hover:bg-highlight hover:text-[#121110]"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="font-display font-extrabold text-xl uppercase">
              {calMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' })}
            </div>
            <button
              type="button"
              onClick={() => setCalMonth(new Date(year, monthIdx + 1, 1))}
              className="p-1.5 border border-ink bg-paper hover:bg-highlight hover:text-[#121110]"
              aria-label="Next month"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="overflow-x-auto">
            <div className="min-w-[680px]">
              <div className="grid grid-cols-7 bg-ink text-paper font-mono text-[10px] font-bold uppercase text-center py-2">
                <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
              </div>

              <div className="grid grid-cols-7 border-t border-ink">
                {Array.from({ length: firstDayOffset }).map((_, i) => (
                  <div key={`pad-${i}`} className="min-h-[96px] bg-paper-card/40 border-r border-b border-ink/25" />
                ))}
                {Array.from({ length: daysInMonth }).map((_, i) => {
                  const day = i + 1;
                  const dateKey = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                  const dayMatches = filteredEvents.filter(
                    (e) => e.date === dateKey || (e.endDate && dateKey >= e.date && dateKey <= e.endDate)
                  );
                  const todayHighlight = isToday(dateKey);

                  return (
                    <div
                      key={day}
                      className={`min-h-[108px] p-1.5 border-r border-b border-ink/30 flex flex-col gap-1 ${
                        todayHighlight ? 'bg-highlight/25' : 'bg-paper-elevated'
                      }`}
                    >
                      <span
                        className={`font-mono text-[11px] font-bold w-6 h-6 flex items-center justify-center ${
                          todayHighlight ? 'bg-vermilion text-white' : 'text-ink'
                        }`}
                      >
                        {day}
                      </span>
                      <div className="space-y-1 overflow-y-auto max-h-20">
                        {dayMatches.map((ev) => (
                          <Link
                            key={ev.id}
                            to={`/events/${ev.id}`}
                            className="block px-1.5 py-0.5 bg-paper border border-ink font-mono text-[9px] font-bold truncate hover:bg-vermilion hover:text-white transition-colors"
                            title={`${ev.title} (${ev.time})`}
                          >
                            {ev.title}
                          </Link>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* WITTY EMPTY STATE */}
      {filteredEvents.length === 0 && (
        <div className="border-2 border-ink bg-paper-elevated p-10 sm:p-14 text-center shadow-hard space-y-4">
          <div className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion">
            0 RESULTS IN ARCHIVE
          </div>
          <h3 className="font-display font-extrabold text-3xl uppercase text-ink">
            Nothing Scheduled Under Those Filters
          </h3>
          <p className="font-body text-sm text-ink-muted max-w-md mx-auto">
            Even the Turing Lab takes a chai break sometimes. Try loosening your venue, fee, or date window to pull up more campus events.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="btn-press px-6 py-3 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase shadow-hard-sm"
          >
            Clear All Filters
          </button>
        </div>
      )}
    </div>
  );
}
