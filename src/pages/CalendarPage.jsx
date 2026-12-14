import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, X, MapPin, Clock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { formatEditorialDate, isToday } from '../utils/dates';

const CATEGORY_COLORS = {
  Tech: { bg: '#D93200', fg: '#FFFFFF' },
  Cultural: { bg: '#F2D600', fg: '#121110' },
  Sports: { bg: '#1D3557', fg: '#FFFFFF' },
  Entrepreneurship: { bg: '#24523E', fg: '#FFFFFF' },
  Literary: { bg: '#6B4423', fg: '#FFFFFF' },
  'Social Impact': { bg: '#3A6B35', fg: '#FFFFFF' },
};

export function CalendarPage() {
  const { events, openRegistrationModal } = useApp();
  const [viewMonth, setViewMonth] = useState(() => new Date());
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [selectedDay, setSelectedDay] = useState(null); // { dateKey, events }

  const year = viewMonth.getFullYear();
  const monthIdx = viewMonth.getMonth();
  const firstOffset = new Date(year, monthIdx, 1).getDay();
  const daysCount = new Date(year, monthIdx + 1, 0).getDate();

  const categories = ['All', 'Tech', 'Cultural', 'Sports', 'Entrepreneurship', 'Literary', 'Social Impact'];

  const visibleEvents = useMemo(
    () => (categoryFilter === 'All' ? events : events.filter((e) => e.category === categoryFilter)),
    [events, categoryFilter]
  );

  const getEventsForDate = (dateKey) =>
    visibleEvents.filter((e) => e.date === dateKey || (e.endDate && dateKey >= e.date && dateKey <= e.endDate));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-6">
      {/* Masthead + Month Navigation */}
      <div className="border-b-2 border-ink pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
            SCHEDULE MATRIX // CLICK ANY DAY
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
            Campus <span className="font-serif italic font-normal text-vermilion">Calendar</span>
          </h1>
        </div>

        <div className="flex items-center gap-2 font-mono">
          <button
            type="button"
            onClick={() => setViewMonth(new Date(year, monthIdx - 1, 1))}
            className="p-2.5 border-2 border-ink bg-paper-elevated hover:bg-highlight hover:text-[#121110]"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="px-4 py-2 border-2 border-ink bg-paper-card font-display font-extrabold text-lg uppercase min-w-[190px] text-center flex items-center justify-center gap-2">
            <CalendarIcon className="w-4 h-4 text-vermilion" />
            <span>{viewMonth.toLocaleString('en-US', { month: 'short', year: 'numeric' })}</span>
          </div>

          <button
            type="button"
            onClick={() => setViewMonth(new Date(year, monthIdx + 1, 1))}
            className="p-2.5 border-2 border-ink bg-paper-elevated hover:bg-highlight hover:text-[#121110]"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => setViewMonth(new Date())}
            className="px-3 py-2.5 border-2 border-ink bg-ink text-paper text-xs font-bold uppercase hover:bg-vermilion transition-colors"
          >
            Today
          </button>
        </div>
      </div>

      {/* Color-Coded Category Filters */}
      <div className="flex flex-wrap items-center gap-2 font-mono text-xs font-bold uppercase">
        {categories.map((cat) => {
          const swatch = CATEGORY_COLORS[cat];
          const active = categoryFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`px-3 py-1.5 border-2 inline-flex items-center gap-2 transition-colors ${
                active ? 'bg-ink text-paper border-ink shadow-hard-xs' : 'bg-paper-elevated text-ink border-ink/40 hover:border-ink'
              }`}
            >
              {swatch && <span className="w-2.5 h-2.5 border border-ink inline-block" style={{ backgroundColor: swatch.bg }} />}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Month Grid */}
      <div className="border-2 border-ink bg-paper-elevated shadow-hard-xl overflow-hidden">
        <div className="grid grid-cols-7 bg-ink text-paper font-mono text-[11px] font-bold uppercase text-center py-2.5">
          <div>Sun</div><div>Mon</div><div>Tue</div><div>Wed</div><div>Thu</div><div>Fri</div><div>Sat</div>
        </div>

        <div className="grid grid-cols-7">
          {Array.from({ length: firstOffset }).map((_, idx) => (
            <div key={`empty-${idx}`} className="min-h-[84px] sm:min-h-[120px] bg-paper-card/45 border-r border-b border-ink/25" />
          ))}

          {Array.from({ length: daysCount }).map((_, idx) => {
            const day = idx + 1;
            const dateKey = `${year}-${String(monthIdx + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
            const dayEvents = getEventsForDate(dateKey);
            const todayFlag = isToday(dateKey);

            return (
              <button
                key={day}
                type="button"
                onClick={() => setSelectedDay({ dateKey, events: dayEvents })}
                className={`text-left min-h-[84px] sm:min-h-[120px] p-1.5 sm:p-2 border-r border-b border-ink/35 flex flex-col justify-between transition-colors hover:bg-highlight/25 ${
                  todayFlag ? 'bg-highlight/30' : 'bg-paper-elevated'
                }`}
              >
                <div className="w-full flex items-center justify-between font-mono text-[11px] font-bold">
                  <span
                    className={`px-1.5 py-0.5 ${
                      todayFlag ? 'bg-vermilion text-white' : 'text-ink'
                    }`}
                  >
                    {day}
                  </span>
                  {dayEvents.length > 0 && (
                    <span className="text-[9px] px-1 bg-ink text-paper">
                      {dayEvents.length}
                    </span>
                  )}
                </div>

                <div className="w-full space-y-1 mt-1">
                  {/* Mobile compact color dots */}
                  <div className="flex sm:hidden flex-wrap gap-1">
                    {dayEvents.map((ev) => {
                      const color = CATEGORY_COLORS[ev.category] || { bg: '#D93200', fg: '#FFFFFF' };
                      return (
                        <span
                          key={ev.id}
                          className="w-2.5 h-2.5 border border-ink inline-block"
                          style={{ backgroundColor: color.bg }}
                        />
                      );
                    })}
                  </div>

                  {/* Desktop & tablet event pills */}
                  <div className="hidden sm:block space-y-1">
                    {dayEvents.slice(0, 2).map((ev) => {
                      const color = CATEGORY_COLORS[ev.category] || { bg: '#D93200', fg: '#FFFFFF' };
                      return (
                        <div
                          key={ev.id}
                          className="px-1.5 py-0.5 border border-ink font-mono text-[9px] font-bold truncate"
                          style={{ backgroundColor: color.bg, color: color.fg }}
                        >
                          {ev.title}
                        </div>
                      );
                    })}
                    {dayEvents.length > 2 && (
                      <div className="font-mono text-[9px] font-bold text-ink-muted">
                        +{dayEvents.length - 2} more
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Day-Click Drawer */}
      {selectedDay && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#121110]/70"
          role="dialog"
          aria-modal="true"
          aria-label="Selected day events"
        >
          <div className="w-full max-w-md bg-paper border-l-3 border-ink h-full overflow-y-auto p-6 space-y-6 shadow-hard-xl">
            <div className="flex items-start justify-between gap-3 border-b-2 border-ink pb-4">
              <div>
                <div className="font-mono text-[10px] font-bold uppercase text-vermilion">DAY SCHEDULE</div>
                <h2 className="font-display font-extrabold text-2xl uppercase text-ink">
                  {formatEditorialDate(selectedDay.dateKey)}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDay(null)}
                className="p-2 border-2 border-ink bg-paper-card hover:bg-vermilion hover:text-white"
                aria-label="Close day drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {selectedDay.events.length > 0 ? (
              <div className="space-y-4">
                {selectedDay.events.map((ev) => (
                  <div key={ev.id} className="bg-paper-elevated border-2 border-ink p-4 shadow-hard-sm space-y-3">
                    <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase">
                      <span className="px-2 py-0.5 bg-vermilion text-white border border-ink">{ev.category}</span>
                      <span className="text-ink-muted inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3" /> {ev.venueCode}
                      </span>
                    </div>

                    <h3 className="font-display font-extrabold text-xl uppercase text-ink">{ev.title}</h3>
                    <p className="font-body text-xs text-ink-muted">{ev.tagline}</p>

                    <div className="font-mono text-[11px] text-ink flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-vermilion" />
                      <span>{ev.time} · {ev.duration}</span>
                    </div>

                    <div className="pt-2 border-t border-ink/20 flex items-center justify-between font-mono text-xs font-bold uppercase">
                      <Link
                        to={`/events/${ev.id}`}
                        onClick={() => setSelectedDay(null)}
                        className="inline-flex items-center gap-1 hover:text-vermilion"
                      >
                        Full Brief <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedDay(null);
                          openRegistrationModal(ev);
                        }}
                        className="px-3 py-1.5 bg-vermilion text-white border border-ink"
                      >
                        Register
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="border-2 border-ink bg-paper-card p-8 text-center space-y-3">
                <div className="font-mono text-xs font-bold uppercase text-vermilion">OPEN CAMPUS DAY</div>
                <p className="font-body text-sm text-ink-muted">
                  No major club events booked on this date. Perfect afternoon for canteen chai or jamming at the OAT steps.
                </p>
                <Link
                  to="/organizer"
                  onClick={() => setSelectedDay(null)}
                  className="inline-block px-4 py-2 bg-ink text-paper font-mono text-xs font-bold uppercase"
                >
                  Book This Slot in Studio
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
