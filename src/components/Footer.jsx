import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, CheckCircle2 } from 'lucide-react';
import { CAMPUS_INFO } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function Footer() {
  const { showToast } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
    showToast('Weekly campus digest active for your inbox!', 'success');
  };

  return (
    <footer className="bg-paper border-t-2 border-ink text-ink pt-12 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 pb-10 border-b-2 border-ink">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-vermilion text-white font-display font-extrabold text-lg border-2 border-ink flex items-center justify-center">
                V
              </div>
              <div>
                <div className="font-display font-extrabold text-xl uppercase tracking-tight">
                  VANGUARD<span className="text-vermilion">.PULSE</span>
                </div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                  {CAMPUS_INFO.name}
                </div>
              </div>
            </div>
            <p className="font-body text-sm text-ink-muted leading-relaxed max-w-sm">
              {CAMPUS_INFO.tagline} Built for students and club leads across Electronic City, Bengaluru.
            </p>
            <div className="space-y-1.5 font-mono text-xs text-ink-muted">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-vermilion shrink-0" />
                <span>{CAMPUS_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-vermilion shrink-0" />
                <span>{CAMPUS_INFO.contactEmail}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-vermilion shrink-0" />
                <span>{CAMPUS_INFO.helpline}</span>
              </div>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion mb-4">
              01 // DISPATCH
            </h4>
            <ul className="space-y-2 font-mono text-xs font-bold uppercase">
              <li><Link to="/events" className="hover:text-vermilion transition-colors">All Events</Link></li>
              <li><Link to="/calendar" className="hover:text-vermilion transition-colors">Month Calendar</Link></li>
              <li><Link to="/clubs" className="hover:text-vermilion transition-colors">Campus Clubs</Link></li>
              <li><Link to="/gallery" className="hover:text-vermilion transition-colors">Fest Gallery</Link></li>
              <li><Link to="/dashboard" className="hover:text-vermilion transition-colors">Ticket Wallet</Link></li>
            </ul>
          </div>

          {/* Categories & Portal */}
          <div className="lg:col-span-2">
            <h4 className="font-mono text-xs font-bold uppercase tracking-widest text-vermilion mb-4">
              02 // TRACKS
            </h4>
            <ul className="space-y-2 font-mono text-xs font-bold uppercase text-ink-muted">
              <li><Link to="/events?category=Tech" className="hover:text-ink">Tech & Hackathons</Link></li>
              <li><Link to="/events?category=Cultural" className="hover:text-ink">Cultural & Music</Link></li>
              <li><Link to="/events?category=Sports" className="hover:text-ink">Titans Sports</Link></li>
              <li><Link to="/events?category=Entrepreneurship" className="hover:text-ink">Founders & Pitch</Link></li>
              <li><Link to="/organizer" className="hover:text-vermilion text-ink">Organizer Studio</Link></li>
            </ul>
          </div>

          {/* Weekly Digest Form */}
          <div className="lg:col-span-4 bg-paper-card border-2 border-ink p-5 shadow-hard-sm space-y-3">
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-vermilion">
              SUNDAY BROADSHEET DIGEST
            </div>
            <h4 className="font-display font-extrabold text-lg uppercase">
              Never Miss A Seat Drop
            </h4>
            <p className="font-body text-xs text-ink-muted">
              One Sunday evening dispatch listing free workshops, hackathons, and open quad jams. Zero spam.
            </p>
            {subscribed ? (
              <div className="bg-forest text-white p-3 border border-ink font-mono text-xs font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Subscribed for Sunday issues.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="roll@vanguard.edu.in"
                  aria-label="Campus email for weekly digest"
                  className="flex-1 px-3 py-2 border-2 border-ink bg-paper-elevated font-mono text-xs"
                />
                <button
                  type="submit"
                  className="btn-press px-4 py-2 bg-vermilion text-white border-2 border-ink font-mono text-xs font-bold uppercase inline-flex items-center justify-center gap-1"
                >
                  <span>Join</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px] uppercase font-bold text-ink-muted">
          <div>
            © {new Date().getFullYear()} {CAMPUS_INFO.name} · Student Press & Events Council
          </div>
          <div className="flex items-center gap-5">
            <Link to="/about" className="hover:text-ink">About</Link>
            <Link to="/contact" className="hover:text-ink">Contact</Link>
            <span className="inline-flex items-center gap-1.5 text-forest">
              <span className="w-2 h-2 rounded-full bg-forest" />
              LOCAL STORAGE SYNCED
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
