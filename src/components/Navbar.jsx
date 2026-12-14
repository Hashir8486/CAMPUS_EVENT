import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Calendar,
  Compass,
  Layers,
  Image as GalleryIcon,
  Info,
  Mail,
  Ticket,
  ShieldCheck,
  UserCheck,
  Sun,
  Moon,
  Menu,
  X,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CAMPUS_INFO } from '../data/mockData';

export function Navbar() {
  const {
    theme,
    toggleTheme,
    userRole,
    toggleUserRole,
    tickets,
    savedIds,
    events,
  } = useApp();

  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Discover', path: '/events', icon: Compass },
    { name: 'Calendar', path: '/calendar', icon: Calendar },
    { name: 'Clubs', path: '/clubs', icon: Layers },
    { name: 'Gallery', path: '/gallery', icon: GalleryIcon },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <header className="sticky top-0 z-40 bg-paper border-b-2 border-ink">
      {/* Top Broadsheet Edition Strip */}
      <div className="bg-ink text-paper px-4 py-1.5 font-mono text-[11px] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5 truncate">
          <span className="inline-block w-2 h-2 bg-vermilion shrink-0" aria-hidden="true" />
          <span className="font-bold text-highlight uppercase">{CAMPUS_INFO.shortName}</span>
          <span className="hidden sm:inline opacity-60">//</span>
          <span className="hidden sm:inline uppercase tracking-wider truncate">
            AUTUMN-WINTER PRESS · {events.length} LIVE LISTINGS
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              const nextRole = userRole === 'student' ? 'organizer' : 'student';
              toggleUserRole();
              if (nextRole === 'organizer') navigate('/organizer');
            }}
            className="px-2.5 py-0.5 border border-paper/40 hover:border-highlight bg-paper/10 text-paper font-mono text-[10px] font-bold uppercase inline-flex items-center gap-1.5 transition-colors"
            title="Switch between Student and Club Organizer perspectives"
          >
            {userRole === 'organizer' ? (
              <>
                <ShieldCheck className="w-3 h-3 text-highlight" />
                <span>Organizer Mode</span>
              </>
            ) : (
              <>
                <UserCheck className="w-3 h-3 text-highlight" />
                <span>Student Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 gap-2 sm:gap-3">
          {/* Masthead Logo */}
          <Link to="/" className="flex items-center gap-2 sm:gap-3 group shrink-0 min-w-0">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-vermilion border-2 border-ink shadow-hard-xs flex items-center justify-center font-display font-extrabold text-base sm:text-xl text-white group-hover:-translate-y-0.5 transition-transform shrink-0">
              V
            </div>
            <div className="min-w-0">
              <div className="font-display font-extrabold text-base sm:text-xl tracking-tight leading-none uppercase text-ink truncate">
                VANGUARD<span className="text-vermilion">.PULSE</span>
              </div>
              <div className="font-mono text-[8px] sm:text-[9px] tracking-widest text-ink-muted uppercase mt-0.5 truncate">
                {CAMPUS_INFO.city} // EST. 2026
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 font-mono text-xs font-bold uppercase" aria-label="Primary navigation">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3 py-1.5 border-2 transition-colors ${
                    active
                      ? 'bg-vermilion text-white border-ink shadow-hard-xs'
                      : 'border-transparent text-ink hover:border-ink hover:bg-paper-card'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('/events')}
              className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-2 border-2 border-ink bg-paper-card hover:bg-highlight hover:text-[#121110] font-mono text-xs font-bold transition-colors"
              aria-label="Search events"
            >
              <Search className="w-4 h-4" />
              <span className="hidden xl:inline uppercase">Search</span>
            </button>

            <Link
              to="/dashboard"
              className={`inline-flex items-center gap-1.5 px-2 sm:px-3 py-1.5 border-2 border-ink font-mono text-xs font-bold uppercase transition-colors ${
                isActive('/dashboard')
                  ? 'bg-highlight text-[#121110] shadow-hard-xs'
                  : 'bg-paper-elevated text-ink hover:bg-highlight hover:text-[#121110]'
              }`}
            >
              <Ticket className="w-4 h-4 text-vermilion" />
              <span className="hidden sm:inline">My Tickets</span>
              <span className="bg-ink text-paper px-1.5 py-0.5 text-[10px] leading-none">
                {tickets.length}
              </span>
            </Link>

            <Link
              to="/organizer"
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-ink font-mono text-xs font-bold uppercase transition-colors ${
                isActive('/organizer')
                  ? 'bg-ink text-highlight shadow-hard-xs'
                  : 'bg-paper-card text-ink hover:bg-ink hover:text-paper'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-vermilion" />
              <span>Studio</span>
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              className="p-1.5 sm:p-2 border-2 border-ink bg-paper-elevated hover:bg-paper-card transition-colors"
              aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-highlight" />
              ) : (
                <Moon className="w-4 h-4 text-ink" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="lg:hidden p-1.5 sm:p-2 border-2 border-ink bg-paper-elevated"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Responsive Tablet / Mobile Full Navigation Drawer */}
      {mobileOpen && (
        <nav
          className="lg:hidden border-t-2 border-ink bg-paper px-4 py-4 space-y-2 font-mono text-xs font-bold uppercase"
          aria-label="Mobile menu"
        >
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-2 p-3 border-2 border-ink ${
                    active ? 'bg-vermilion text-white' : 'bg-paper-elevated text-ink'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-ink/25">
            <Link
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between p-3 border-2 border-ink bg-highlight text-[#121110]"
            >
              <span className="flex items-center gap-1.5">
                <Ticket className="w-4 h-4" /> Dashboard
              </span>
              <span>{tickets.length} / {savedIds.length}</span>
            </Link>

            <Link
              to="/organizer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-1.5 p-3 border-2 border-ink bg-ink text-paper"
            >
              <ShieldCheck className="w-4 h-4 text-highlight" />
              <span>Organizer Studio</span>
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
