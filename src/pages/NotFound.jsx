import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16 md:py-24">
      <div className="bg-paper-elevated border-2 border-ink shadow-hard-xl p-8 sm:p-12 space-y-6 text-center bg-print-grid">
        <div className="inline-block px-3 py-1 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase">
          PRINT ERROR // 404
        </div>

        <h1 className="font-display font-extrabold text-6xl sm:text-8xl tracking-tighter text-ink leading-none">
          OFF THE <span className="font-serif italic font-normal text-vermilion">Press</span>
        </h1>

        <p className="font-body text-base text-ink-muted max-w-md mx-auto">
          Looks like you wandered behind Block C where the Wi-Fi drops and flyers go missing. This page doesn’t exist in the campus directory.
        </p>

        <div className="pt-2 flex flex-wrap justify-center gap-3 font-mono text-xs font-bold uppercase">
          <Link
            to="/"
            className="btn-press px-6 py-3 bg-ink text-paper border-2 border-ink inline-flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back To Front Page</span>
          </Link>

          <Link
            to="/events"
            className="btn-press px-6 py-3 bg-vermilion text-white border-2 border-ink inline-flex items-center gap-2"
          >
            <Compass className="w-4 h-4" />
            <span>Discover Events</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
