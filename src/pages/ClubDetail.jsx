import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ArrowLeft, Mail, Users, Clock, CheckCircle2, UserPlus, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { EventPoster } from '../components/EventPoster';
import { formatShortDate } from '../utils/dates';

export function ClubDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { clubs, events, joinedClubs, toggleJoinClub, openRegistrationModal } = useApp();

  const [showApplyModal, setShowApplyModal] = useState(false);
  const [pitch, setPitch] = useState('');

  const club = clubs.find((c) => c.id === id);

  if (!club) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-display font-extrabold text-4xl uppercase">Club Not Found</h1>
        <Link to="/clubs" className="px-6 py-3 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase">
          Back to Directory
        </Link>
      </div>
    );
  }

  const clubEvents = events.filter((e) => e.clubId === club.id);
  const isJoined = joinedClubs.includes(club.id);

  const handleJoinSubmit = (e) => {
    e.preventDefault();
    if (!isJoined) toggleJoinClub(club.id, club.shortName);
    setShowApplyModal(false);
    setPitch('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-10">
      <button
        type="button"
        onClick={() => navigate('/clubs')}
        className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase text-ink-muted hover:text-vermilion"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>All Campus Clubs</span>
      </button>

      {/* Club Poster Banner */}
      <section
        className="border-2 border-ink shadow-hard-xl p-6 sm:p-10 text-white space-y-6"
        style={{ backgroundColor: club.themeColor }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="inline-block px-3 py-1 bg-[#121110] text-white border border-white/60 font-mono text-[11px] font-bold uppercase">
              {club.category} · EST. {club.established}
            </span>
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl uppercase tracking-tight leading-none">
              {club.name}
            </h1>
            <p className="font-serif italic text-lg sm:text-xl opacity-90">“{club.tagline}”</p>
          </div>

          <div className="shrink-0">
            {isJoined ? (
              <button
                type="button"
                onClick={() => toggleJoinClub(club.id, club.shortName)}
                className="px-6 py-3.5 bg-[#FAF7F0] text-[#121110] border-2 border-[#121110] font-mono text-xs font-bold uppercase inline-flex items-center gap-2 shadow-hard-sm"
              >
                <CheckCircle2 className="w-4 h-4 text-[#24523E]" />
                <span>Member (Leave)</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setShowApplyModal(true)}
                className="btn-press px-6 py-3.5 bg-highlight text-[#121110] border-2 border-[#121110] font-mono text-xs font-bold uppercase inline-flex items-center gap-2 shadow-hard-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>Join This Club</span>
              </button>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/30 font-mono text-xs">
          <div>
            <span className="opacity-75 text-[10px] block uppercase">MEMBERS</span>
            <span className="font-bold text-lg">{club.memberCount + (isJoined ? 1 : 0)}</span>
          </div>
          <div>
            <span className="opacity-75 text-[10px] block uppercase">STUDENT LEADS</span>
            <span className="font-bold">{club.lead}</span>
          </div>
          <div>
            <span className="opacity-75 text-[10px] block uppercase">MEETINGS</span>
            <span className="font-bold flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 shrink-0" /> {club.meetingRoom}
            </span>
          </div>
          <div>
            <span className="opacity-75 text-[10px] block uppercase">CONTACT</span>
            <span className="font-bold flex items-center gap-1 break-all">
              <Mail className="w-3.5 h-3.5 shrink-0" /> {club.email}
            </span>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <section className="bg-paper-elevated border-2 border-ink shadow-hard p-6 sm:p-8 space-y-3">
        <h2 className="font-display font-extrabold text-2xl uppercase border-b-2 border-ink pb-2">
          Club Manifesto & Activities
        </h2>
        <p className="font-body text-base text-ink-muted leading-relaxed max-w-3xl">
          {club.description}
        </p>
        <div className="font-mono text-xs font-bold text-vermilion pt-1">
          Campus Handle: {club.handle}
        </div>
      </section>

      {/* Events Hosted by This Club */}
      <section className="space-y-6">
        <div className="flex items-end justify-between border-b-2 border-ink pb-3">
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl uppercase">
            Events Hosted By {club.shortName} ({clubEvents.length})
          </h2>
          <Link to="/events" className="font-mono text-xs font-bold uppercase underline">
            All Campus Events →
          </Link>
        </div>

        {clubEvents.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {clubEvents.map((ev) => (
              <article key={ev.id} className="bg-paper-elevated border-2 border-ink shadow-hard flex flex-col justify-between">
                <Link to={`/events/${ev.id}`}>
                  <EventPoster event={ev} size="sm" className="border-0 border-b-2" />
                </Link>
                <div className="p-4 flex items-center justify-between font-mono text-xs">
                  <span className="font-bold">{formatShortDate(ev.date)} · {ev.venueCode}</span>
                  <div className="flex items-center gap-2">
                    <Link to={`/events/${ev.id}`} className="px-2.5 py-1 border border-ink bg-paper-card font-bold uppercase">
                      Brief
                    </Link>
                    <button
                      type="button"
                      onClick={() => openRegistrationModal(ev)}
                      className="px-3 py-1 bg-vermilion text-white border border-ink font-bold uppercase"
                    >
                      Register
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="border-2 border-ink bg-paper-elevated p-8 text-center font-body text-sm text-ink-muted">
            No upcoming public events currently posted by {club.shortName}. Join the club to get internal workshop invites.
          </div>
        )}
      </section>

      {/* Join Club Modal */}
      {showApplyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#121110]/75" role="dialog" aria-modal="true">
          <div className="relative bg-paper border-2 border-ink shadow-hard-xl max-w-lg w-full p-6 space-y-4">
            <button
              type="button"
              onClick={() => setShowApplyModal(false)}
              className="absolute top-4 right-4 p-1.5 border border-ink bg-paper-card"
              aria-label="Close join form"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="font-mono text-[10px] font-bold uppercase text-vermilion">CLUB ONBOARDING</div>
            <h3 className="font-display font-extrabold text-2xl uppercase">Join {club.shortName}</h3>
            <form onSubmit={handleJoinSubmit} className="space-y-4 font-mono text-xs">
              <div>
                <label className="block font-bold uppercase mb-1">Student Name & Roll</label>
                <input
                  type="text"
                  defaultValue="Aarav Sharma · 24VIT0482"
                  required
                  className="w-full p-2.5 border-2 border-ink bg-paper-elevated font-bold"
                />
              </div>
              <div>
                <label className="block font-bold uppercase mb-1">What Do You Want To Build or Explore?</label>
                <textarea
                  rows={3}
                  required
                  value={pitch}
                  onChange={(e) => setPitch(e.target.value)}
                  placeholder="Share interests, past projects, or why you'd like to drop into our weekly meets..."
                  className="w-full p-2.5 border-2 border-ink bg-paper-elevated font-body text-sm"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setShowApplyModal(false)} className="px-4 py-2 border-2 border-ink font-bold uppercase">
                  Cancel
                </button>
                <button type="submit" className="btn-press px-5 py-2 bg-vermilion text-white border-2 border-ink font-bold uppercase">
                  Confirm Membership
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
