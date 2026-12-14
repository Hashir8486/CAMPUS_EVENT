import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Compass, Calendar, Ticket, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function MobileNav() {
  const location = useLocation();
  const { tickets } = useApp();

  const items = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Events', path: '/events', icon: Compass },
    { label: 'Calendar', path: '/calendar', icon: Calendar },
    { label: 'Wallet', path: '/dashboard', icon: Ticket, badge: tickets.length },
    { label: 'Studio', path: '/organizer', icon: ShieldCheck },
  ];

  const isActive = (path) =>
    path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-paper border-t-2 border-ink font-mono text-[10px] font-bold uppercase"
      aria-label="Mobile quick navigation"
    >
      <div className="grid grid-cols-5 h-14 divide-x divide-ink">
        {items.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`relative flex flex-col items-center justify-center gap-0.5 transition-colors ${
                active ? 'bg-vermilion text-white' : 'bg-paper text-ink hover:bg-paper-card'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span
                  className={`absolute top-1 right-2.5 px-1 min-w-[16px] h-4 text-[9px] flex items-center justify-center border border-ink ${
                    active ? 'bg-highlight text-[#121110]' : 'bg-vermilion text-white'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
