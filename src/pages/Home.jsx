import React, { useEffect, useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Calendar,
  Flame,
  MapPin,
  Radio,
  ShieldCheck,
  Ticket,
  Clock,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventPoster } from '../components/EventPoster';
import { MarqueeTicker } from '../components/MarqueeTicker';
import { StatsCounter } from '../components/StatsCounter';
import { formatEditorialDate, formatShortDate, getDaysDiffFromToday, isPastDate, isToday } from '../utils/dates';

export function Home() {
  const { events, clubs, savedIds, toggleSaveEvent, openRegistrationModal } = useApp();

  const flagshipEvent = useMemo(
    () => events.find((e) => e.isFlagship && !isPastDate(e.date)) || events[0],
    [events]
  );

  // Live countdown to flagship event
  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });
  useEffect(() => {
    if (!flagshipEvent?.date) return;
    const targetMs = new Date(`${flagshipEvent.date}T09:00:00`).getTime();

    const tick = () => {
      const diff = Math.max(0, targetMs - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };

    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [flagshipEvent]);

  const happeningToday = useMemo(
    () => events.filter((e) => isToday(e.date)),
    [events]
  );

  const thisWeekEvents = useMemo(
    () =>
      events
        .filter((e) => {
          const diff = getDaysDiffFromToday(e.date);
          return diff >= 1 && diff <= 7 && e.id !== flagshipEvent?.id;
        })
        .slice(0, 4),
    [events, flagshipEvent]
  );

  const comingUpEvents = useMemo(
    () =>
      events
        .filter((e) => getDaysDiffFromToday(e.date) > 7)
        .sort((a, b) => a.date.localeCompare(b.date))
        .slice(0, 8),
    [events]
  );

  const upcomingForTicker = useMemo(
    () => events.filter((e) => !isPastDate(e.date)),
    [events]
  );

  const tracks = [
    { name: 'Tech', count: events.filter((e) => e.category === 'Tech').length, tag: 'CODE & ROBOTS' },
    { name: 'Cultural', count: events.filter((e) => e.category === 'Cultural').length, tag: 'STAGE & ZINES' },
    { name: 'Sports', count: events.filter((e) => e.category === 'Sports').length, tag: 'TURF & COURT' },
    { name: 'Entrepreneurship', count: events.filter((e) => e.category === 'Entrepreneurship').length, tag: 'PITCH & DEMO' },
    { name: 'Literary', count: events.filter((e) => e.category === 'Literary').length, tag: 'VERSE & DEBATE' },
    { name: 'Social Impact', count: events.filter((e) => e.category === 'Social Impact').length, tag: 'CIVIC & ECO' },
  ];

  const leadWeekEvent = thisWeekEvents[0] || flagshipEvent;
  const sideWeekEvents = thisWeekEvents.slice(1, 4);

  return (
    <div className="space-y-16 md:space-y-24 pb-12">
      {/* 01 // ASYMMETRIC EDITORIAL BROADSHEET HERO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 md:pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left 7 Columns: Broadsheet Headline & Countdown */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 sm:p-8 md:p-10 flex flex-col justify-between gap-8 relative bg-print-grid"
          >
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3 font-mono text-[11px] font-bold uppercase">
                <span className="inline-flex items-center gap-2 text-vermilion">
                  <span className="w-2.5 h-2.5 bg-vermilion inline-block" />
                  ISSUE № 01 // FLAGSHIP HEADLINER
                </span>
                <span className="text-ink-muted">VIT BENGALURU · ELECTRONIC CITY</span>
              </div>

              <h1 className="font-display font-extrabold text-4xl sm:text-6xl xl:text-[64px] tracking-tight leading-[0.94] uppercase text-ink">
                {flagshipEvent?.title.split(':')[0]}
                <span className="block font-serif italic font-normal lowercase text-vermilion text-4xl sm:text-6xl mt-1">
                  — {flagshipEvent?.title.includes(':') ? flagshipEvent.title.split(':').slice(1).join(':') : (flagshipEvent?.subType || 'campus edition')}
                </span>
              </h1>

              <p className="font-body text-base sm:text-lg text-ink-muted max-w-xl leading-relaxed">
                {flagshipEvent?.tagline}
              </p>
            </div>

            {/* Live Countdown Ledger */}
            <div className="space-y-4">
              <div className="bg-paper-card border-2 border-ink p-4 shadow-hard-sm">
                <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase text-ink-muted mb-2.5">
                  <span className="flex items-center gap-1.5 text-ink">
                    <Clock className="w-3.5 h-3.5 text-vermilion" />
                    <span>DOORS OPEN IN</span>
                  </span>
                  <span className="text-vermilion">
                    {flagshipEvent ? `${flagshipEvent.seatsTotal - flagshipEvent.seatsBooked} SEATS LEFT` : ''}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3 font-mono text-center">
                  {[
                    { label: 'DAYS', val: countdown.days },
                    { label: 'HRS', val: countdown.hours },
                    { label: 'MIN', val: countdown.mins },
                    { label: 'SEC', val: countdown.secs },
                  ].map((unit, i) => (
                    <div
                      key={unit.label}
                      className={`border-2 border-ink py-2.5 ${
                        i === 0 ? 'bg-vermilion text-white' : i === 3 ? 'bg-highlight text-[#121110]' : 'bg-paper-elevated text-ink'
                      }`}
                    >
                      <div className="font-display font-extrabold text-2xl sm:text-3xl leading-none">
                        {String(unit.val).padStart(2, '0')}
                      </div>
                      <div className="text-[9px] font-bold tracking-widest mt-1 opacity-85">{unit.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <button
                  type="button"
                  onClick={() => openRegistrationModal(flagshipEvent)}
                  className="btn-press px-6 py-4 bg-vermilion text-white border-2 border-ink shadow-hard font-mono text-xs sm:text-sm font-bold uppercase inline-flex items-center justify-center gap-2"
                >
                  <Ticket className="w-4 h-4" />
                  <span>
                    Claim {flagshipEvent?.price === 0 ? 'Free Pass' : `Pass (₹${flagshipEvent?.price})`}
                  </span>
                </button>

                <Link
                  to={`/events/${flagshipEvent?.id}`}
                  className="btn-press px-6 py-4 bg-paper text-ink border-2 border-ink shadow-hard-sm font-mono text-xs sm:text-sm font-bold uppercase inline-flex items-center justify-center gap-2"
                >
                  <span>Schedule & Rules</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  to="/events"
                  className="px-4 py-3 font-mono text-xs font-bold uppercase underline underline-offset-4 text-ink-muted hover:text-vermilion text-center"
                >
                  Browse all {events.length} →
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Right 5 Columns: Overlapping Flagship Poster Card + Tilted Seal */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 relative flex flex-col"
          >
            <div className="hidden sm:block absolute -top-3 -right-2 z-20 rotate-3 bg-highlight text-[#121110] border-2 border-ink px-3 py-1 font-mono text-[10px] font-bold uppercase shadow-hard-xs">
              ★ VERIFIED FLAGSHIP
            </div>

            <Link
              to={`/events/${flagshipEvent?.id}`}
              className="group flex-1 flex flex-col border-2 border-ink shadow-hard-xl bg-paper-elevated hover:-translate-y-1 transition-transform"
            >
              <EventPoster event={flagshipEvent} size="tall" className="border-0 border-b-2 flex-1" />
              <div className="p-4 flex items-center justify-between font-mono text-xs bg-paper-elevated">
                <div>
                  <span className="text-[10px] text-ink-muted block uppercase">VENUE // ORGANIZER</span>
                  <span className="font-bold text-ink">{flagshipEvent?.venue}</span>
                </div>
                <span className="inline-flex items-center gap-1 font-bold text-vermilion group-hover:translate-x-1 transition-transform uppercase">
                  Open Brief <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* MARQUEE STRIP */}
      <MarqueeTicker events={upcomingForTicker} />

      {/* 02 // HAPPENING NOW: SPLIT BROADSHEET DISPATCH */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-2 border-ink bg-highlight text-[#121110] p-6 sm:p-8 shadow-hard-lg">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[#121110] pb-4 mb-6">
            <div>
              <div className="font-mono text-[11px] font-bold uppercase tracking-widest flex items-center gap-2">
                <Radio className="w-4 h-4 text-[#D93200] animate-pulse" />
                <span>02 // LIVE DISPATCH · {formatEditorialDate(new Date().toISOString().slice(0, 10))}</span>
              </div>
              <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight mt-1">
                Happening On Campus <span className="font-serif italic font-normal">Right Now</span>
              </h2>
            </div>

            <Link
              to="/events?date=Today"
              className="font-mono text-xs font-bold uppercase px-3 py-1.5 bg-[#121110] text-[#F4EFE6] hover:bg-[#D93200] transition-colors inline-flex items-center gap-1.5"
            >
              <span>Today’s Feed</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-4">
            {happeningToday.length === 0 ? (
              <div className="bg-paper text-ink border-2 border-[#121110] p-6 font-body text-sm">
                No scheduled events remaining on today’s quad roster. Check <Link to="/events" className="underline font-bold">upcoming events</Link> for tomorrow’s lineup.
              </div>
            ) : happeningToday.map((ev) => {
              const seatsLeft = Math.max(0, ev.seatsTotal - ev.seatsBooked);
              return (
                <div
                  key={ev.id}
                  className="bg-paper text-ink border-2 border-[#121110] p-4 sm:p-5 shadow-hard-sm grid grid-cols-1 md:grid-cols-12 gap-4 items-center"
                >
                  <div className="md:col-span-3 font-mono border-b md:border-b-0 md:border-r border-ink/25 pb-3 md:pb-0 md:pr-4">
                    <div className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-vermilion text-white text-[10px] font-bold uppercase mb-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                      LIVE TODAY
                    </div>
                    <div className="font-display font-extrabold text-xl text-ink">{ev.time}</div>
                    <div className="text-xs text-ink-muted flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3.5 h-3.5 text-vermilion" /> {ev.venueCode} · {ev.venue}
                    </div>
                  </div>

                  <div className="md:col-span-6 space-y-1">
                    <div className="font-mono text-[10px] font-bold uppercase text-vermilion">
                      {ev.clubName} · {ev.category}
                    </div>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl uppercase text-ink">
                      {ev.title}
                    </h3>
                    <p className="font-body text-sm text-ink-muted line-clamp-2">{ev.tagline}</p>
                  </div>

                  <div className="md:col-span-3 flex flex-wrap md:flex-col items-stretch justify-end gap-2 font-mono text-xs">
                    <Link
                      to={`/events/${ev.id}`}
                      className="btn-press px-4 py-2.5 bg-ink text-paper border-2 border-ink font-bold uppercase text-center"
                    >
                      Details & Map
                    </Link>
                    <button
                      type="button"
                      disabled={seatsLeft === 0}
                      onClick={() => openRegistrationModal(ev)}
                      className={`px-4 py-2 border-2 border-ink font-bold uppercase ${
                        seatsLeft === 0
                          ? 'bg-paper-card text-ink-muted cursor-not-allowed'
                          : 'bg-paper-elevated hover:bg-vermilion hover:text-white transition-colors'
                      }`}
                    >
                      {seatsLeft === 0 ? 'Slots Full (Walk-in Gallery)' : `Claim Pass (${seatsLeft} left)`}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 03 // THIS WEEK: ASYMMETRIC 12-COLUMN EDITORIAL SPREAD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
              03 // SEVEN-DAY PROGRAMMING
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
              This Week <span className="font-serif italic font-normal text-vermilion">in Print</span>
            </h2>
          </div>

          <Link
            to="/events?date=Week"
            className="btn-press px-4 py-2 bg-paper-card border-2 border-ink font-mono text-xs font-bold uppercase shadow-hard-xs inline-flex items-center gap-1.5"
          >
            <span>See Weekly Roster</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Lead Feature Poster */}
          {leadWeekEvent && (
            <motion.article
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              className="lg:col-span-6 bg-paper-elevated border-2 border-ink shadow-hard flex flex-col justify-between"
            >
              <div className="relative">
                <EventPoster event={leadWeekEvent} size="lg" className="border-0 border-b-2" />
                <button
                  type="button"
                  onClick={() => toggleSaveEvent(leadWeekEvent.id)}
                  aria-label="Bookmark event"
                  className={`absolute top-4 right-4 p-2.5 border-2 border-ink shadow-hard-xs transition-colors ${
                    savedIds.includes(leadWeekEvent.id)
                      ? 'bg-vermilion text-white'
                      : 'bg-paper text-ink hover:bg-highlight hover:text-[#121110]'
                  }`}
                >
                  <Bookmark className="w-4 h-4 fill-current" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <p className="font-body text-sm text-ink-muted leading-relaxed">
                  {leadWeekEvent.description}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-ink/20 font-mono text-xs">
                  <div className="font-bold text-ink">
                    {leadWeekEvent.seatsTotal - leadWeekEvent.seatsBooked} / {leadWeekEvent.seatsTotal} SEATS OPEN
                  </div>
                  <div className="flex items-center gap-2">
                    <Link
                      to={`/events/${leadWeekEvent.id}`}
                      className="px-4 py-2 border-2 border-ink bg-paper-card font-bold uppercase hover:bg-paper"
                    >
                      Read Brief
                    </Link>
                    <button
                      type="button"
                      onClick={() => openRegistrationModal(leadWeekEvent)}
                      className="btn-press px-4 py-2 border-2 border-ink bg-vermilion text-white font-bold uppercase shadow-hard-xs"
                    >
                      Register
                    </button>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Right Stacked Editorial Strips */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            {sideWeekEvents.map((ev, index) => {
              const seatsLeft = Math.max(0, ev.seatsTotal - ev.seatsBooked);
              const fillingFast = seatsLeft > 0 && (seatsLeft <= 25 || seatsLeft / ev.seatsTotal <= 0.18);
              const isSaved = savedIds.includes(ev.id);

              return (
                <motion.article
                  key={ev.id}
                  initial={{ opacity: 0, x: 14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.06 }}
                  className="flex-1 bg-paper-elevated border-2 border-ink shadow-hard p-4 sm:p-5 flex flex-col sm:flex-row gap-4 justify-between"
                >
                  <div className="sm:w-44 shrink-0">
                    <EventPoster event={ev} size="xs" className="h-full" />
                  </div>

                  <div className="flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] font-bold uppercase">
                        <span className="text-vermilion">
                          {formatShortDate(ev.date)} · {ev.time}
                        </span>
                        {fillingFast && (
                          <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-vermilion text-white border border-ink">
                            <Flame className="w-3 h-3" /> {seatsLeft} LEFT
                          </span>
                        )}
                      </div>

                      <Link to={`/events/${ev.id}`} className="group">
                        <h3 className="font-display font-extrabold text-xl uppercase text-ink group-hover:text-vermilion transition-colors mt-1 line-clamp-2">
                          {ev.title}
                        </h3>
                      </Link>
                      <p className="font-body text-xs text-ink-muted mt-1 line-clamp-2">
                        {ev.tagline}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-ink/20 font-mono text-[11px]">
                      <button
                        type="button"
                        onClick={() => toggleSaveEvent(ev.id)}
                        className={`inline-flex items-center gap-1 font-bold uppercase ${
                          isSaved ? 'text-vermilion' : 'text-ink-muted hover:text-ink'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                        <span>{isSaved ? 'Saved' : 'Save'}</span>
                      </button>

                      <div className="flex items-center gap-2">
                        <Link
                          to={`/events/${ev.id}`}
                          className="px-2.5 py-1 border border-ink bg-paper font-bold uppercase hover:bg-paper-card"
                        >
                          Info
                        </Link>
                        <button
                          type="button"
                          onClick={() => openRegistrationModal(ev)}
                          className="px-3 py-1 border border-ink bg-vermilion text-white font-bold uppercase hover:bg-ink hover:text-paper transition-colors"
                        >
                          Register
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 04 // COMING UP NEXT: HORIZONTAL POSTER GALLERY REEL + TRACK JUMP */}
      <section className="border-y-2 border-ink bg-paper-card py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
                04 // ON THE HORIZON
              </span>
              <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
                Coming Up <span className="font-serif italic font-normal">Later This Month</span>
              </h2>
            </div>

            <Link
              to="/calendar"
              className="btn-press px-4 py-2 bg-paper border-2 border-ink font-mono text-xs font-bold uppercase shadow-hard-xs inline-flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-vermilion" />
              <span>Open Month Calendar</span>
            </Link>
          </div>

          {/* Horizontal Scroll Snap Reel */}
          <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
            {comingUpEvents.map((ev, idx) => (
              <div
                key={ev.id}
                className="w-[290px] sm:w-[320px] shrink-0 snap-start bg-paper-elevated border-2 border-ink shadow-hard flex flex-col justify-between"
              >
                <div className="p-3 border-b border-ink/25 flex items-center justify-between font-mono text-[10px] font-bold uppercase text-ink-muted">
                  <span>LISTING № {String(idx + 1).padStart(2, '0')}</span>
                  <span className="text-ink">{formatShortDate(ev.date)}</span>
                </div>

                <Link to={`/events/${ev.id}`} className="block group">
                  <EventPoster event={ev} size="sm" className="border-0 border-b-2" />
                </Link>

                <div className="p-4 flex items-center justify-between font-mono text-xs">
                  <span className="text-ink-muted truncate max-w-[140px]">
                    {ev.venueCode} · {ev.teamSize}
                  </span>
                  <button
                    type="button"
                    onClick={() => openRegistrationModal(ev)}
                    className="px-3 py-1.5 bg-ink text-paper font-bold uppercase hover:bg-vermilion hover:text-white transition-colors"
                  >
                    Register
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Category Track Jump Matrix */}
          <div className="pt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 font-mono">
            {tracks.map((t) => (
              <Link
                key={t.name}
                to={`/events?category=${encodeURIComponent(t.name)}`}
                className="btn-press bg-paper-elevated border-2 border-ink p-3.5 shadow-hard-xs flex flex-col justify-between gap-2 group"
              >
                <div className="text-[10px] font-bold text-vermilion uppercase">{t.tag}</div>
                <div className="font-display font-extrabold text-lg uppercase text-ink group-hover:text-vermilion transition-colors">
                  {t.name}
                </div>
                <div className="text-[11px] font-bold text-ink-muted flex items-center justify-between">
                  <span>{t.count} Listings</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 05 // FEATURED CAMPUS SOCIETIES: RULED DIRECTORY LEDGER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-ink pb-4">
          <div>
            <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
              05 // COLLECTIVES & GUILDS
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight text-ink mt-1">
              Who Runs The Campus <span className="font-serif italic font-normal">Press</span>
            </h2>
          </div>

          <Link
            to="/clubs"
            className="font-mono text-xs font-bold uppercase underline underline-offset-4 hover:text-vermilion"
          >
            All {clubs.length} Societies →
          </Link>
        </div>

        <div className="border-2 border-ink bg-paper-elevated shadow-hard divide-y-2 divide-ink">
          {clubs.slice(0, 6).map((club, idx) => (
            <Link
              key={club.id}
              to={`/clubs/${club.id}`}
              className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-center p-4 sm:p-5 hover:bg-paper-card transition-colors group"
            >
              <div className="md:col-span-1 font-mono text-xs font-bold text-ink-muted">
                {String(idx + 1).padStart(2, '0')} //
              </div>

              <div className="md:col-span-4 flex items-center gap-3">
                <span
                  className="w-9 h-9 border-2 border-ink text-white font-display font-extrabold text-sm flex items-center justify-center shrink-0"
                  style={{ backgroundColor: club.themeColor }}
                >
                  {club.shortName.slice(0, 2).toUpperCase()}
                </span>
                <div>
                  <h3 className="font-display font-extrabold text-lg uppercase text-ink group-hover:text-vermilion transition-colors">
                    {club.name}
                  </h3>
                  <span className="font-mono text-[10px] uppercase text-ink-muted">{club.category}</span>
                </div>
              </div>

              <p className="md:col-span-4 font-body text-xs sm:text-sm text-ink-muted">
                {club.tagline}
              </p>

              <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 font-mono text-xs font-bold">
                <span className="bg-paper border border-ink px-2.5 py-1 text-[11px]">
                  {club.memberCount} MEMBERS
                </span>
                <span className="text-vermilion group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 uppercase">
                  Profile <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 06 // ANIMATED CAMPUS LEDGER COUNTERS */}
      <StatsCounter liveEventCount={events.length} />

      {/* 07 // FINAL EDITORIAL CTA BROADSHEET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-ink text-paper border-2 border-ink shadow-hard-xl p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="font-mono text-xs font-bold uppercase tracking-widest text-highlight inline-flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>CLUB ORGANIZERS & CORE LEADS</span>
            </div>
            <h2 className="font-display font-extrabold text-3xl sm:text-5xl uppercase tracking-tight leading-none">
              Hosting A Workshop, Tournament Or Midnight Jam?
            </h2>
            <p className="font-body text-sm sm:text-base opacity-80 max-w-2xl">
              Publish custom SVG posters, manage registrations, export attendance CSV sheets, and verify student QR stubs directly inside Organizer Studio.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 font-mono text-xs font-bold uppercase">
            <Link
              to="/organizer"
              className="btn-press px-6 py-4 bg-vermilion text-white border-2 border-paper text-center inline-flex items-center justify-center gap-2"
            >
              <span>Launch Organizer Studio</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/events"
              className="px-6 py-3.5 bg-transparent text-paper border-2 border-paper/50 hover:border-highlight hover:text-highlight text-center transition-colors"
            >
              Explore All Campus Events
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
