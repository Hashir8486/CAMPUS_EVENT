import React, { useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  Flame,
  MapPin,
  Share2,
  Ticket,
  Trophy,
  Users,
  ChevronDown,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventPoster } from '../components/EventPoster';
import { InteractiveMap } from '../components/InteractiveMap';
import { downloadIcsFile } from '../utils/calendar';
import { formatEditorialDate, formatShortDate, isPastDate } from '../utils/dates';

export function EventDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    events,
    clubs,
    tickets,
    savedIds,
    toggleSaveEvent,
    openRegistrationModal,
    showToast,
  } = useApp();

  const [openFaq, setOpenFaq] = useState(0);

  const event = events.find((e) => e.id === id);

  const club = useMemo(
    () => (event ? clubs.find((c) => c.id === event.clubId) : null),
    [event, clubs]
  );

  const relatedEvents = useMemo(() => {
    if (!event) return [];
    const sameCat = events.filter((e) => e.id !== event.id && e.category === event.category);
    const others = events.filter((e) => e.id !== event.id && e.category !== event.category);
    return [...sameCat, ...others].slice(0, 3);
  }, [events, event]);

  if (!event) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <div className="font-mono text-xs font-bold uppercase text-vermilion">ERROR // 404 LISTING</div>
        <h1 className="font-display font-extrabold text-4xl uppercase">Event Not Found</h1>
        <p className="font-body text-ink-muted">This event may have been removed or the URL changed.</p>
        <Link
          to="/events"
          className="btn-press inline-block px-6 py-3 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase"
        >
          Back to Discovery
        </Link>
      </div>
    );
  }

  const isSaved = savedIds.includes(event.id);
  const existingPass = tickets.find((t) => t.eventId === event.id);
  const seatsLeft = Math.max(0, event.seatsTotal - event.seatsBooked);
  const pctBooked = Math.min(100, Math.round((event.seatsBooked / event.seatsTotal) * 100));
  const fillingFast = seatsLeft > 0 && (seatsLeft <= 25 || pctBooked >= 84);
  const isSoldOut = seatsLeft === 0;
  const isPast = isPastDate(event.date);

  const handleShare = async () => {
    const shareUrl = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: event.title, text: event.tagline, url: shareUrl });
        return;
      } catch {
        // user cancelled or unsupported -> fallback to clipboard
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast('Event link copied to clipboard', 'success');
    } catch {
      showToast('Copy URL from address bar to share', 'info');
    }
  };

  const handleDownloadIcs = () => {
    downloadIcsFile(event);
    showToast(`Added "${event.title}" (.ics) to downloads`, 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-12">
      {/* Breadcrumb Back Action */}
      <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs font-bold uppercase">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-ink-muted hover:text-vermilion transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="text-ink-muted">
          <Link to="/events" className="hover:text-ink">EVENTS</Link>
          <span className="mx-2">/</span>
          <span className="text-vermilion">{event.category}</span>
        </div>
      </div>

      {/* Main Split Layout: Editorial Brief + Sticky Ticket Sidebar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* LEFT 7 COLS: Poster Header + Details */}
        <div className="lg:col-span-7 space-y-8">
          <EventPoster event={event} size="lg" className="shadow-hard-xl" />

          {/* Description & Quick Actions */}
          <div className="bg-paper-elevated border-2 border-ink p-6 sm:p-8 shadow-hard space-y-5">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] font-bold uppercase">
              <span className="px-2.5 py-1 bg-vermilion text-white border border-ink">{event.category}</span>
              <span className="px-2.5 py-1 bg-highlight text-[#121110] border border-[#121110]">{event.teamSize}</span>
              {isPast && (
                <span className="px-2.5 py-1 bg-ink text-paper border border-ink">PAST ARCHIVE</span>
              )}
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-ink leading-[0.98]">
              {event.title}
            </h1>

            <p className="font-body text-base text-ink-muted leading-relaxed">
              {event.description}
            </p>

            <div className="pt-4 border-t-2 border-ink flex flex-wrap items-center justify-between gap-3 font-mono text-xs font-bold uppercase">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => toggleSaveEvent(event.id)}
                  className={`px-3.5 py-2 border-2 border-ink inline-flex items-center gap-1.5 transition-colors ${
                    isSaved
                      ? 'bg-vermilion text-white'
                      : 'bg-paper text-ink hover:bg-highlight hover:text-[#121110]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  <span>{isSaved ? 'Saved' : 'Save'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="px-3.5 py-2 border-2 border-ink bg-paper-card text-ink hover:bg-paper inline-flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Add .ICS</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleShare}
                className="px-3.5 py-2 border-2 border-ink bg-paper text-ink hover:bg-ink hover:text-paper transition-colors inline-flex items-center gap-1.5"
              >
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Highlights & Rules Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {event.highlights?.length > 0 && (
              <div className="bg-paper-elevated border-2 border-ink p-6 shadow-hard space-y-3">
                <h2 className="font-display font-extrabold text-xl uppercase border-b-2 border-ink pb-2">
                  Key Highlights
                </h2>
                <ul className="space-y-2.5 font-body text-sm text-ink-muted">
                  {event.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-bold text-vermilion mt-1">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {event.rules?.length > 0 && (
              <div className="bg-paper-elevated border-2 border-ink p-6 shadow-hard space-y-3">
                <h2 className="font-display font-extrabold text-xl uppercase border-b-2 border-ink pb-2">
                  Rules & Guidelines
                </h2>
                <ul className="space-y-2.5 font-body text-sm text-ink-muted">
                  {event.rules.map((r, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="font-mono text-xs font-bold text-forest mt-1">//</span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Schedule / Timeline */}
          {event.schedule?.length > 0 && (
            <div className="bg-paper-elevated border-2 border-ink p-6 sm:p-8 shadow-hard space-y-5">
              <div className="border-b-2 border-ink pb-3">
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-vermilion">
                  RUN OF SHOW
                </span>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-ink">
                  Event Timeline
                </h2>
              </div>

              <div className="divide-y divide-ink/25 border-l-2 border-vermilion pl-4 sm:pl-6 space-y-4">
                {event.schedule.map((slot, idx) => (
                  <div key={idx} className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div className="font-mono text-xs font-bold text-vermilion">{slot.time}</div>
                      <div className="font-display font-bold text-lg uppercase text-ink">{slot.title}</div>
                    </div>
                    <span className="font-mono text-xs bg-paper-card border border-ink px-2.5 py-1 self-start sm:self-auto">
                      {slot.location}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Speakers / Judges */}
          {event.speakers?.length > 0 && (
            <div className="bg-paper-elevated border-2 border-ink p-6 sm:p-8 shadow-hard space-y-5">
              <h2 className="font-display font-extrabold text-2xl uppercase border-b-2 border-ink pb-3">
                Speakers & Jury
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {event.speakers.map((sp) => (
                  <div key={sp.name} className="bg-paper-card border-2 border-ink p-4 flex items-center gap-4">
                    <div className="w-12 h-12 bg-vermilion text-white border-2 border-ink font-display font-extrabold text-lg flex items-center justify-center shrink-0">
                      {sp.initials}
                    </div>
                    <div>
                      <div className="font-display font-bold text-lg uppercase text-ink leading-tight">{sp.name}</div>
                      <div className="font-mono text-[11px] text-ink-muted mt-0.5">{sp.role}</div>
                      <div className="font-mono text-[11px] font-bold text-vermilion uppercase">{sp.company}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prize Pool */}
          {event.prizes && (
            <div className="bg-highlight text-[#121110] border-2 border-[#121110] p-6 sm:p-8 shadow-hard space-y-5">
              <div className="flex items-center gap-3 border-b-2 border-[#121110] pb-3">
                <Trophy className="w-6 h-6 text-[#D93200]" />
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase">
                  Prizes & Grants
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono">
                {[
                  { rank: '01 // WINNER', prize: event.prizes.first },
                  { rank: '02 // RUNNER-UP', prize: event.prizes.second },
                  { rank: '03 // THIRD', prize: event.prizes.third },
                ].map((tier) => (
                  <div key={tier.rank} className="bg-paper text-ink border-2 border-[#121110] p-4 shadow-hard-xs">
                    <div className="text-[10px] font-bold text-[#D93200] uppercase">{tier.rank}</div>
                    <div className="font-display font-extrabold text-base uppercase mt-1">{tier.prize}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Venue Interactive SVG Map */}
          <InteractiveMap selectedVenueCode={event.venueCode} />

          {/* FAQs Accordion */}
          {event.faqs?.length > 0 && (
            <div className="bg-paper-elevated border-2 border-ink p-6 sm:p-8 shadow-hard space-y-4">
              <h2 className="font-display font-extrabold text-2xl uppercase border-b-2 border-ink pb-3">
                Frequently Asked Questions
              </h2>
              <div className="space-y-2.5">
                {event.faqs.map((f, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="border-2 border-ink bg-paper-card">
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full p-4 text-left flex items-center justify-between gap-3 font-mono text-xs sm:text-sm font-bold uppercase text-ink"
                      >
                        <span>{f.q}</span>
                        <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 pt-1 font-body text-sm text-ink-muted border-t border-ink/20">
                          {f.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* RIGHT 5 COLS: STICKY REGISTRATION TICKET PANEL */}
        <aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
          <div className="bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 space-y-5">
            <div className="border-b-2 border-ink pb-4 flex items-baseline justify-between">
              <div>
                <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-vermilion block">
                  ENTRY PASS
                </span>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-ink mt-0.5">
                  {Number(event.price) === 0 ? 'FREE' : `₹${event.price}`}
                </div>
              </div>
              <span className="font-mono text-xs font-bold text-ink-muted uppercase">
                {event.teamSize}
              </span>
            </div>

            {/* Live Seat Meter */}
            <div className="bg-paper-card border-2 border-ink p-4 font-mono space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-ink-muted uppercase">CAPACITY STATUS</span>
                <span className={fillingFast || isSoldOut ? 'text-vermilion' : 'text-forest'}>
                  {isSoldOut ? 'FULL' : `${seatsLeft} OF ${event.seatsTotal} LEFT`}
                </span>
              </div>
              <div className="h-3 w-full bg-paper border border-ink overflow-hidden">
                <div
                  className={`h-full ${fillingFast || isSoldOut ? 'bg-vermilion' : 'bg-forest'}`}
                  style={{ width: `${pctBooked}%` }}
                />
              </div>
              {fillingFast && !isPast && (
                <div className="text-[11px] font-bold text-vermilion flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  <span>Filling fast — {pctBooked}% seats claimed</span>
                </div>
              )}
            </div>

            {/* Key Facts Table */}
            <dl className="space-y-3 font-mono text-xs divide-y divide-ink/20">
              <div className="pt-2 first:pt-0 flex items-center justify-between gap-2">
                <dt className="text-ink-muted uppercase flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-vermilion" /> Date
                </dt>
                <dd className="font-bold text-ink text-right">{formatEditorialDate(event.date)}</dd>
              </div>
              <div className="pt-2 flex items-center justify-between gap-2">
                <dt className="text-ink-muted uppercase flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-vermilion" /> Schedule
                </dt>
                <dd className="font-bold text-ink text-right">{event.time} ({event.duration})</dd>
              </div>
              <div className="pt-2 flex items-center justify-between gap-2">
                <dt className="text-ink-muted uppercase flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-vermilion" /> Venue
                </dt>
                <dd className="font-bold text-ink text-right">{event.venue}</dd>
              </div>
              <div className="pt-2 flex items-center justify-between gap-2">
                <dt className="text-ink-muted uppercase flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-vermilion" /> Format
                </dt>
                <dd className="font-bold text-ink text-right">{event.teamSize}</dd>
              </div>
            </dl>

            {existingPass ? (
              <div className="space-y-3">
                <div className="bg-forest text-white border-2 border-ink p-3.5 font-mono text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>You hold Pass #{existingPass.ticketId}</span>
                </div>
                <Link
                  to="/dashboard"
                  className="btn-press w-full py-3.5 bg-highlight text-[#121110] border-2 border-ink font-mono text-xs font-bold uppercase text-center block shadow-hard-sm"
                >
                  Open Pass in Ticket Wallet →
                </Link>
              </div>
            ) : (
              <button
                type="button"
                disabled={isSoldOut || isPast}
                onClick={() => openRegistrationModal(event)}
                className={`btn-press w-full py-4 border-2 border-ink font-mono text-xs sm:text-sm font-bold uppercase shadow-hard inline-flex items-center justify-center gap-2 ${
                  isSoldOut || isPast
                    ? 'bg-paper-card text-ink-muted cursor-not-allowed'
                    : 'bg-vermilion text-white'
                }`}
              >
                <Ticket className="w-4 h-4" />
                <span>
                  {isPast ? 'Event Concluded' : isSoldOut ? 'Registration Closed' : 'Register & Get QR Pass'}
                </span>
              </button>
            )}

            {/* Organizer Card Link */}
            {club && (
              <Link
                to={`/clubs/${club.id}`}
                className="block bg-paper-card border-2 border-ink p-4 hover:bg-paper transition-colors group"
              >
                <div className="font-mono text-[10px] font-bold uppercase text-ink-muted">HOSTED BY</div>
                <div className="flex items-center justify-between gap-2 mt-1">
                  <div>
                    <div className="font-display font-extrabold text-base uppercase text-ink group-hover:text-vermilion">
                      {club.name}
                    </div>
                    <div className="font-mono text-[11px] text-ink-muted">{club.lead}</div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-vermilion shrink-0" />
                </div>
              </Link>
            )}
          </div>
        </aside>
      </div>

      {/* RELATED EVENTS */}
      {relatedEvents.length > 0 && (
        <section className="pt-8 border-t-2 border-ink space-y-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-vermilion">
                MORE FROM CAMPUS
              </span>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase text-ink">
                Related Upcoming Events
              </h2>
            </div>
            <Link to="/events" className="font-mono text-xs font-bold uppercase underline">
              Explore All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedEvents.map((rel) => (
              <Link
                key={rel.id}
                to={`/events/${rel.id}`}
                className="bg-paper-elevated border-2 border-ink shadow-hard hover:-translate-y-1 transition-transform flex flex-col justify-between"
              >
                <EventPoster event={rel} size="xs" className="border-0 border-b-2" />
                <div className="p-4 flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-ink">{formatShortDate(rel.date)} · {rel.venueCode}</span>
                  <span className="text-vermilion font-bold uppercase">View →</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
