import React from 'react';
import { Link } from 'react-router-dom';
import { CAMPUS_INFO } from '../data/mockData';
import { StatsCounter } from '../components/StatsCounter';
import { InteractiveMap } from '../components/InteractiveMap';
import { ArrowUpRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function About() {
  const { events } = useApp();

  return (
    <div className="space-y-12 pb-12">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 md:pt-10 space-y-8">
        <div className="border-b-2 border-ink pb-6">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
            COLOPHON // CAMPUS PLATFORM
          </span>
          <h1 className="font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight text-ink mt-1">
            About <span className="font-serif italic font-normal text-vermilion">Vanguard Pulse</span>
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 sm:p-10 space-y-5">
            <span className="font-mono text-xs font-bold uppercase px-2.5 py-1 bg-vermilion text-white border border-ink inline-block">
              THE STUDENT PRESS PHILOSOPHY
            </span>
            <h2 className="font-display font-extrabold text-3xl uppercase text-ink leading-tight">
              Built To Replace Buried Flyers & Endless WhatsApp Forwards
            </h2>
            <p className="font-body text-base text-ink-muted leading-relaxed">
              Vanguard Pulse brings every hackathon, rock night, inter-departmental football fixture, slam poetry session, and startup pitch at {CAMPUS_INFO.name}, {CAMPUS_INFO.city} onto one tactile editorial noticeboard.
            </p>
            <p className="font-body text-base text-ink-muted leading-relaxed">
              Every listing renders a print-inspired SVG poster with zero broken images, lets students claim scannable QR entry stubs in under 15 seconds, and equips club leads with live CSV exports and gate verification.
            </p>
          </div>

          <div className="lg:col-span-5 bg-highlight text-[#121110] border-2 border-[#121110] shadow-hard-xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="font-mono text-xs font-bold uppercase border-b-2 border-[#121110] pb-2">
                WHAT MAKES THIS CAMPUS-NATIVE
              </div>
              <ul className="space-y-3 font-mono text-xs font-bold">
                <li>01 // Instant QR Ticket Stubs + PNG Export</li>
                <li>02 // Relative-Date Campus Calendar & .ICS</li>
                <li>03 // Live SVG Poster Generator For Club Leads</li>
                <li>04 // Interactive Architectural Campus Map</li>
                <li>05 // 100% Client-Side LocalStorage Persistence</li>
              </ul>
            </div>

            <Link
              to="/events"
              className="btn-press px-5 py-3 bg-[#121110] text-[#F4EFE6] font-mono text-xs font-bold uppercase inline-flex items-center justify-between"
            >
              <span>Browse Live Listings</span>
              <ArrowUpRight className="w-4 h-4 text-[#F2D600]" />
            </Link>
          </div>
        </div>
      </section>

      <StatsCounter liveEventCount={events.length} />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InteractiveMap selectedVenueCode="OAT-01" />
      </section>
    </div>
  );
}
