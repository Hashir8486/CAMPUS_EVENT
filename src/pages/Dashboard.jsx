import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Ticket,
  Bookmark,
  History,
  Award,
  Flame,
  Calendar,
  ArrowRight,
  QrCode,
  X,
  CheckCircle2,
  Compass,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { TicketStub } from '../components/TicketStub';
import { EventPoster } from '../components/EventPoster';
import { formatEditorialDate, isPastDate } from '../utils/dates';

export function Dashboard() {
  const {
    events,
    tickets,
    savedIds,
    checkIns,
    joinedClubs,
    toggleSaveEvent,
    cancelTicket,
    openRegistrationModal,
  } = useApp();

  const [tab, setTab] = useState('upcoming'); // upcoming | wallet | saved | past
  const [inspectTicket, setInspectTicket] = useState(null);

  const upcomingTickets = useMemo(
    () => tickets.filter((t) => !isPastDate(t.eventDate)),
    [tickets]
  );

  const pastTickets = useMemo(
    () => tickets.filter((t) => isPastDate(t.eventDate)),
    [tickets]
  );

  const savedEvents = useMemo(
    () => events.filter((e) => savedIds.includes(e.id)),
    [events, savedIds]
  );

  const streakDays = Math.min(30, tickets.length * 3 + Object.keys(checkIns).length * 2 + 2);

  const badges = [
    {
      id: 'first-pass',
      title: 'Gate Ready',
      desc: 'Claimed at least 1 digital pass',
      unlocked: tickets.length >= 1,
      code: 'BDG-01',
    },
    {
      id: 'night-hacker',
      title: 'Late Lab Sprint',
      desc: 'Registered for a Tech or Hack event',
      unlocked: tickets.some((t) => t.eventCategory === 'Tech'),
      code: 'BDG-02',
    },
    {
      id: 'oat-regular',
      title: 'OAT Regular',
      desc: 'Attended or booked a Cultural event',
      unlocked: tickets.some((t) => t.eventCategory === 'Cultural'),
      code: 'BDG-03',
    },
    {
      id: 'society-member',
      title: 'Society Insider',
      desc: 'Joined 2+ campus clubs',
      unlocked: joinedClubs.length >= 2,
      code: 'BDG-04',
    },
  ];

  const unlockedCount = badges.filter((b) => b.unlocked).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      {/* Student Profile & Attendance Streak Ledger */}
      <section className="bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-2 border-ink pb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-vermilion text-white border-2 border-ink shadow-hard-xs flex items-center justify-center font-display font-extrabold text-2xl shrink-0">
              AS
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-ink">
                  Aarav Sharma
                </h1>
                <span className="px-2 py-0.5 bg-forest text-white font-mono text-[10px] font-bold uppercase border border-ink">
                  VERIFIED STUDENT
                </span>
              </div>
              <p className="font-mono text-xs text-ink-muted mt-1">
                24VIT0482 · 3rd Year B.Tech CSE · {joinedClubs.length} Clubs Joined
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 font-mono">
            <div className="bg-highlight text-[#121110] border-2 border-[#121110] px-4 py-3 shadow-hard-xs">
              <div className="text-[10px] font-bold uppercase flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#D93200]" />
                <span>CAMPUS STREAK</span>
              </div>
              <div className="font-display font-extrabold text-2xl mt-0.5">{streakDays} DAYS</div>
            </div>

            <div className="bg-paper-card border-2 border-ink px-4 py-3 shadow-hard-xs">
              <div className="text-[10px] font-bold uppercase text-ink-muted flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-vermilion" />
                <span>BADGES</span>
              </div>
              <div className="font-display font-extrabold text-2xl text-ink mt-0.5">
                {unlockedCount} / {badges.length}
              </div>
            </div>
          </div>
        </div>

        {/* Badges Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 font-mono">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`border-2 border-ink p-3 flex flex-col justify-between gap-2 ${
                b.unlocked ? 'bg-paper text-ink' : 'bg-paper-card opacity-55'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-bold">
                <span className="text-vermilion">{b.code}</span>
                <span className={b.unlocked ? 'text-forest' : 'text-ink-muted'}>
                  {b.unlocked ? 'UNLOCKED' : 'LOCKED'}
                </span>
              </div>
              <div>
                <div className="font-display font-extrabold text-sm uppercase">{b.title}</div>
                <div className="font-body text-[11px] text-ink-muted mt-0.5">{b.desc}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap items-center gap-2 pt-2 font-mono text-xs font-bold uppercase">
          {[
            { id: 'upcoming', label: `Upcoming (${upcomingTickets.length})`, icon: Calendar },
            { id: 'wallet', label: `Ticket Wallet (${tickets.length})`, icon: Ticket },
            { id: 'saved', label: `Saved (${savedEvents.length})`, icon: Bookmark },
            { id: 'past', label: `Past Events (${pastTickets.length})`, icon: History },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-2 border-2 border-ink inline-flex items-center gap-1.5 transition-colors ${
                  active ? 'bg-vermilion text-white shadow-hard-xs' : 'bg-paper text-ink hover:bg-paper-card'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: UPCOMING REGISTERED EVENTS */}
      {tab === 'upcoming' && (
        <section className="space-y-4">
          {upcomingTickets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingTickets.map((t) => {
                const isChecked = Boolean(checkIns[t.ticketId]);
                return (
                  <div
                    key={t.ticketId}
                    className="bg-paper-elevated border-2 border-ink shadow-hard p-5 flex flex-col justify-between gap-4 font-mono"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="bg-highlight text-[#121110] px-2 py-0.5 border border-[#121110]">
                          PASS {t.ticketId}
                        </span>
                        <span className={isChecked ? 'text-forest' : 'text-vermilion'}>
                          {isChecked ? 'CHECKED IN' : 'UPCOMING'}
                        </span>
                      </div>
                      <Link to={`/events/${t.eventId}`}>
                        <h3 className="font-display font-extrabold text-2xl uppercase text-ink hover:text-vermilion">
                          {t.eventTitle}
                        </h3>
                      </Link>
                      <p className="text-xs text-ink-muted">
                        {formatEditorialDate(t.eventDate)} · {t.eventTime} · {t.venueCode}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-ink/25 flex flex-wrap items-center justify-between gap-2 text-xs font-bold uppercase">
                      <Link
                        to={`/events/${t.eventId}`}
                        className="px-3 py-1.5 border border-ink bg-paper-card hover:bg-paper"
                      >
                        Event Brief
                      </Link>
                      <button
                        type="button"
                        onClick={() => setInspectTicket(t)}
                        className="btn-press px-4 py-1.5 border-2 border-ink bg-vermilion text-white inline-flex items-center gap-1.5"
                      >
                        <QrCode className="w-3.5 h-3.5" />
                        <span>Open QR Pass</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="border-2 border-ink bg-paper-elevated p-10 text-center space-y-4 shadow-hard">
              <h3 className="font-display font-extrabold text-2xl uppercase">No Upcoming Passes Yet</h3>
              <p className="font-body text-sm text-ink-muted max-w-md mx-auto">
                Your upcoming schedule is wide open. Claim a free pass for Hackfest, Slam Poetry, or CleanTech Expo.
              </p>
              <Link
                to="/events"
                className="btn-press inline-flex items-center gap-2 px-5 py-3 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase"
              >
                <Compass className="w-4 h-4" />
                <span>Browse Events</span>
              </Link>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: FULL TICKET WALLET */}
      {tab === 'wallet' && (
        <section className="space-y-6">
          {tickets.length > 0 ? (
            tickets.map((t) => (
              <TicketStub
                key={t.ticketId}
                ticket={t}
                checkedIn={Boolean(checkIns[t.ticketId])}
                onCancel={cancelTicket}
              />
            ))
          ) : (
            <div className="border-2 border-ink bg-paper-elevated p-10 text-center space-y-4 shadow-hard">
              <h3 className="font-display font-extrabold text-2xl uppercase">Ticket Wallet Empty</h3>
              <p className="font-body text-sm text-ink-muted">Register for any campus event to issue your digital QR stub.</p>
              <Link
                to="/events"
                className="btn-press inline-block px-5 py-3 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase"
              >
                Explore Events
              </Link>
            </div>
          )}
        </section>
      )}

      {/* TAB 3: SAVED EVENTS */}
      {tab === 'saved' && (
        <section>
          {savedEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedEvents.map((ev) => (
                <div key={ev.id} className="bg-paper-elevated border-2 border-ink shadow-hard flex flex-col justify-between">
                  <div className="relative">
                    <Link to={`/events/${ev.id}`}>
                      <EventPoster event={ev} size="xs" className="border-0 border-b-2" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaveEvent(ev.id)}
                      aria-label="Remove bookmark"
                      className="absolute top-3 right-3 p-2 bg-vermilion text-white border-2 border-ink"
                    >
                      <Bookmark className="w-4 h-4 fill-current" />
                    </button>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-2 font-mono text-xs">
                    <Link to={`/events/${ev.id}`} className="font-bold uppercase hover:text-vermilion inline-flex items-center gap-1">
                      Details <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openRegistrationModal(ev)}
                      className="btn-press px-3 py-1.5 bg-vermilion text-white border border-ink font-bold uppercase"
                    >
                      Register
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="border-2 border-ink bg-paper-elevated p-10 text-center space-y-4 shadow-hard">
              <h3 className="font-display font-extrabold text-2xl uppercase">No Bookmarks Saved</h3>
              <p className="font-body text-sm text-ink-muted">Tap the bookmark button on any poster to save it for later.</p>
              <Link
                to="/events"
                className="btn-press inline-block px-5 py-3 bg-ink text-paper border-2 border-ink font-mono text-xs font-bold uppercase"
              >
                Find Events
              </Link>
            </div>
          )}
        </section>
      )}

      {/* TAB 4: PAST ATTENDED EVENTS */}
      {tab === 'past' && (
        <section className="space-y-4">
          {pastTickets.length > 0 ? (
            <div className="border-2 border-ink bg-paper-elevated shadow-hard divide-y-2 divide-ink">
              {pastTickets.map((t) => {
                const attended = Boolean(checkIns[t.ticketId]);
                return (
                  <div key={t.ticketId} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-[11px] font-bold">
                        <span className="text-ink-muted">{formatEditorialDate(t.eventDate)}</span>
                        {attended && (
                          <span className="inline-flex items-center gap-1 bg-forest text-white px-2 py-0.5 border border-ink text-[10px]">
                            <CheckCircle2 className="w-3 h-3" /> ATTENDED
                          </span>
                        )}
                      </div>
                      <Link to={`/events/${t.eventId}`}>
                        <h3 className="font-display font-extrabold text-xl uppercase text-ink hover:text-vermilion">
                          {t.eventTitle}
                        </h3>
                      </Link>
                      <div className="text-xs text-ink-muted">Stub {t.ticketId} · {t.venueCode}</div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setInspectTicket(t)}
                      className="px-4 py-2 border-2 border-ink bg-paper-card hover:bg-highlight hover:text-[#121110] text-xs font-bold uppercase self-start sm:self-auto"
                    >
                      View Archived Pass
                    </button>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="border-2 border-ink bg-paper-elevated p-10 text-center font-body text-sm text-ink-muted">
              No past events logged on this device yet.
            </div>
          )}
        </section>
      )}

      {/* Lightbox Stub Inspection Modal */}
      {inspectTicket && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/75 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-2xl space-y-3">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setInspectTicket(null)}
                className="px-3 py-1.5 bg-paper border-2 border-ink font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5"
              >
                <X className="w-4 h-4" /> Close Pass
              </button>
            </div>
            <TicketStub ticket={inspectTicket} checkedIn={Boolean(checkIns[inspectTicket.ticketId])} />
          </div>
        </div>
      )}
    </div>
  );
}
