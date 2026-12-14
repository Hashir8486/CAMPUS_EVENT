import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { EVENTS as BASE_EVENTS, CLUBS } from '../data/mockData';
import { ensureInitialSeed, storage } from '../utils/storage';
import { offsetDateStr } from '../utils/dates';

const AppContext = createContext(null);

// Extra realistic registrations from other students so Organizer tables & check-in are populated
const PEER_REGISTRATIONS = [
  {
    ticketId: 'VP-HCK-8821',
    eventId: 'vanguard-hackfest-26',
    eventTitle: 'Vanguard Hackfest: Systems & Agents',
    eventCategory: 'Tech',
    eventDate: offsetDateStr(5),
    eventTime: '09:00 AM',
    venueCode: 'AUD-A1',
    name: 'Diya Rao',
    rollNo: '24VIT0192',
    email: 'diya.rao@vanguard.edu.in',
    branchYear: '3rd Year · B.Tech CSE',
    teamName: 'Kernel Panic',
    registeredAt: new Date(Date.now() - 36 * 3600000).toISOString(),
  },
  {
    ticketId: 'VP-BTW-5519',
    eventId: 'beatwave-rock-night',
    eventTitle: 'BeatWave ’26: Indie Rock & Acoustic Fest',
    eventCategory: 'Cultural',
    eventDate: offsetDateStr(7),
    eventTime: '04:30 PM',
    venueCode: 'OAT-01',
    name: 'Rohan Kulkarni',
    rollNo: '23VIT0714',
    email: 'rohan.k@vanguard.edu.in',
    branchYear: '4th Year · B.Tech ECE',
    teamName: '',
    registeredAt: new Date(Date.now() - 52 * 3600000).toISOString(),
  },
  {
    ticketId: 'VP-PTC-3092',
    eventId: 'campus-pitch-tank',
    eventTitle: 'Founders Table: Campus Pitch Tank',
    eventCategory: 'Entrepreneurship',
    eventDate: offsetDateStr(4),
    eventTime: '11:00 AM',
    venueCode: 'INC-HUB',
    name: 'Sneha Kapoor',
    rollNo: '25VIT0331',
    email: 'sneha.k@vanguard.edu.in',
    branchYear: '2nd Year · B.Des UX',
    teamName: 'BazaarFlow',
    registeredAt: new Date(Date.now() - 18 * 3600000).toISOString(),
  },
  {
    ticketId: 'VP-CTF-7403',
    eventId: 'flaghunt-cybersec-ctf',
    eventTitle: 'FlagHunt ’26: 12-Hour Jeopardy CTF',
    eventCategory: 'Tech',
    eventDate: offsetDateStr(10),
    eventTime: '09:00 AM',
    venueCode: 'LAB-302',
    name: 'Tanmay Bhatia',
    rollNo: '24VIT0611',
    email: 'tanmay.b@vanguard.edu.in',
    branchYear: '3rd Year · B.Tech AI & ML',
    teamName: '0xNOP',
    registeredAt: new Date(Date.now() - 10 * 3600000).toISOString(),
  },
  {
    ticketId: 'VP-FSL-2284',
    eventId: 'titans-night-futsal',
    eventTitle: 'Titans 5v5 Floodlight Futsal Cup',
    eventCategory: 'Sports',
    eventDate: offsetDateStr(0),
    eventTime: '07:00 PM',
    venueCode: 'GRD-MAIN',
    name: 'Karan Patel',
    rollNo: '23VIT0831',
    email: 'karan.p@vanguard.edu.in',
    branchYear: '4th Year · B.Tech Mech',
    teamName: 'Hostel 3 XI',
    registeredAt: new Date(Date.now() - 72 * 3600000).toISOString(),
  },
  {
    ticketId: 'VP-SLM-6190',
    eventId: 'unfiltered-slam-poetry',
    eventTitle: 'Unfiltered: Midnight Spoken Word & Coffee',
    eventCategory: 'Literary',
    eventDate: offsetDateStr(2),
    eventTime: '06:00 PM',
    venueCode: 'SAC-MAIN',
    name: 'Meera Menon',
    rollNo: '25VIT0105',
    email: 'meera.m@vanguard.edu.in',
    branchYear: '2nd Year · B.Tech CSE',
    teamName: '',
    registeredAt: new Date(Date.now() - 6 * 3600000).toISOString(),
  },
];

export function AppProvider({ children }) {
  ensureInitialSeed();

  const [theme, setTheme] = useState(() => storage.getTheme());
  const [userRole, setUserRoleState] = useState(() => storage.getRole());
  const [organizerClubId, setOrganizerClubId] = useState(() => storage.getOrganizerClub());
  const [tickets, setTickets] = useState(() => storage.getTickets());
  const [savedIds, setSavedIds] = useState(() => storage.getSavedIds());
  const [joinedClubs, setJoinedClubs] = useState(() => storage.getJoinedClubs());
  const [customEvents, setCustomEvents] = useState(() => storage.getCustomEvents());
  const [editedEvents, setEditedEvents] = useState(() => storage.getEditedEvents());
  const [deletedIds, setDeletedIds] = useState(() => storage.getDeletedEventIds());
  const [checkIns, setCheckIns] = useState(() => storage.getCheckIns());

  const [activeRegisterEvent, setActiveRegisterEvent] = useState(null);
  const [toast, setToast] = useState(null);

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    storage.saveTheme(theme);
  }, [theme]);

  const showToast = useCallback((message, type = 'info') => {
    setToast({ id: Date.now(), message, type });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setUserRole = useCallback((role) => {
    setUserRoleState(role);
    storage.saveRole(role);
  }, []);

  const toggleUserRole = useCallback(() => {
    setUserRoleState((prev) => {
      const next = prev === 'student' ? 'organizer' : 'student';
      storage.saveRole(next);
      return next;
    });
  }, []);

  const loginOrganizer = useCallback((clubId) => {
    setOrganizerClubId(clubId);
    storage.saveOrganizerClub(clubId);
    const club = CLUBS.find((c) => c.id === clubId);
    showToast(`Signed in as ${club?.shortName || 'Organizer'}`, 'success');
  }, [showToast]);

  const logoutOrganizer = useCallback(() => {
    setOrganizerClubId('');
    storage.saveOrganizerClub('');
    showToast('Signed out of Organizer Studio', 'info');
  }, [showToast]);

  // Unified live events catalog combining base mock data, edits, creations, deletions, and extra ticket bookings
  const events = useMemo(() => {
    const ticketCountByEvent = tickets.reduce((acc, t) => {
      acc[t.eventId] = (acc[t.eventId] || 0) + 1;
      return acc;
    }, {});

    const mergedBase = BASE_EVENTS
      .filter((e) => !deletedIds.includes(e.id))
      .map((e) => {
        const patched = editedEvents[e.id] ? { ...e, ...editedEvents[e.id] } : e;
        const extraSeats = Math.max(0, (ticketCountByEvent[e.id] || 0) - (e.id === 'type-grid-risograph-jam' || e.id === 'open-source-october-sprint' || e.id === 'monsoon-unplugged-oat' ? 1 : 0));
        return {
          ...patched,
          seatsBooked: Math.min(patched.seatsTotal, patched.seatsBooked + extraSeats),
        };
      });

    const mergedCustom = customEvents
      .filter((e) => !deletedIds.includes(e.id))
      .map((e) => ({
        ...e,
        seatsBooked: Math.min(e.seatsTotal, (e.seatsBooked || 0) + (ticketCountByEvent[e.id] || 0)),
      }));

    return [...mergedCustom, ...mergedBase];
  }, [customEvents, editedEvents, deletedIds, tickets]);

  const toggleSaveEvent = useCallback((eventId) => {
    setSavedIds((prev) => {
      const exists = prev.includes(eventId);
      const next = exists ? prev.filter((id) => id !== eventId) : [eventId, ...prev];
      storage.saveSavedIds(next);
      showToast(exists ? 'Removed from saved list' : 'Event saved to your dashboard', 'info');
      return next;
    });
  }, [showToast]);

  const toggleJoinClub = useCallback((clubId, clubName) => {
    setJoinedClubs((prev) => {
      const exists = prev.includes(clubId);
      const next = exists ? prev.filter((id) => id !== clubId) : [...prev, clubId];
      storage.saveJoinedClubs(next);
      showToast(
        exists ? `Left ${clubName || 'club'}` : `Joined ${clubName || 'club'}! Check your inbox for orientation.`,
        exists ? 'info' : 'success'
      );
      return next;
    });
  }, [showToast]);

  const registerTicket = useCallback((ticketPayload) => {
    setTickets((prev) => {
      const next = [ticketPayload, ...prev];
      storage.saveTickets(next);
      return next;
    });
    showToast(`Pass ${ticketPayload.ticketId} saved to Ticket Wallet`, 'success');
  }, [showToast]);

  const cancelTicket = useCallback((ticketId) => {
    setTickets((prev) => {
      const next = prev.filter((t) => t.ticketId !== ticketId);
      storage.saveTickets(next);
      return next;
    });
    showToast(`Cancelled ticket ${ticketId}`, 'info');
  }, [showToast]);

  const saveOrganizerEvent = useCallback((eventData) => {
    const isExistingBase = BASE_EVENTS.some((e) => e.id === eventData.id);
    const isExistingCustom = customEvents.some((e) => e.id === eventData.id);

    if (isExistingBase && !isExistingCustom) {
      setEditedEvents((prev) => {
        const next = { ...prev, [eventData.id]: eventData };
        storage.saveEditedEvents(next);
        return next;
      });
      showToast(`Updated "${eventData.title}"`, 'success');
    } else if (isExistingCustom) {
      setCustomEvents((prev) => {
        const next = prev.map((e) => (e.id === eventData.id ? eventData : e));
        storage.saveCustomEvents(next);
        return next;
      });
      showToast(`Updated "${eventData.title}"`, 'success');
    } else {
      setCustomEvents((prev) => {
        const next = [eventData, ...prev];
        storage.saveCustomEvents(next);
        return next;
      });
      showToast(`Published "${eventData.title}" to campus feed`, 'success');
    }
  }, [customEvents, showToast]);

  const deleteOrganizerEvent = useCallback((eventId) => {
    setDeletedIds((prev) => {
      const next = prev.includes(eventId) ? prev : [...prev, eventId];
      storage.saveDeletedEventIds(next);
      return next;
    });
    setCustomEvents((prev) => {
      const next = prev.filter((e) => e.id !== eventId);
      storage.saveCustomEvents(next);
      return next;
    });
    showToast('Event deleted from campus schedule', 'info');
  }, [showToast]);

  // Combined registrations for Organizer table & check-in scanner
  const allRegistrations = useMemo(() => {
    const seen = new Set();
    const combined = [...tickets, ...PEER_REGISTRATIONS].filter((r) => {
      if (seen.has(r.ticketId)) return false;
      seen.add(r.ticketId);
      return true;
    });
    return combined.map((r) => ({
      ...r,
      checkedIn: Boolean(checkIns[r.ticketId]),
      checkInRecord: checkIns[r.ticketId] || null,
    }));
  }, [tickets, checkIns]);

  const checkInTicket = useCallback((rawTicketId, gateName = 'Main Gate Desk') => {
    const code = rawTicketId.trim().toUpperCase();
    const match = allRegistrations.find((r) => r.ticketId.toUpperCase() === code);
    if (!match) {
      return { status: 'not_found', message: `No pass matches ID "${code}". Double-check spelling or student roll number.` };
    }
    if (checkIns[match.ticketId]) {
      return {
        status: 'duplicate',
        ticket: match,
        message: `Already checked in at ${new Date(checkIns[match.ticketId].checkedInAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} (${checkIns[match.ticketId].gate}).`,
      };
    }
    const record = { checkedInAt: new Date().toISOString(), gate: gateName };
    setCheckIns((prev) => {
      const next = { ...prev, [match.ticketId]: record };
      storage.saveCheckIns(next);
      return next;
    });
    showToast(`Checked in ${match.name}`, 'success');
    return {
      status: 'success',
      ticket: { ...match, checkedIn: true, checkInRecord: record },
      message: `Entry cleared for ${match.name} (${match.rollNo}) — ${match.eventTitle}.`,
    };
  }, [allRegistrations, checkIns, showToast]);

  const value = {
    theme,
    toggleTheme,
    userRole,
    setUserRole,
    toggleUserRole,
    organizerClubId,
    loginOrganizer,
    logoutOrganizer,
    events,
    clubs: CLUBS,
    tickets,
    savedIds,
    joinedClubs,
    checkIns,
    allRegistrations,
    toggleSaveEvent,
    toggleJoinClub,
    registerTicket,
    cancelTicket,
    saveOrganizerEvent,
    deleteOrganizerEvent,
    checkInTicket,
    activeRegisterEvent,
    openRegistrationModal: setActiveRegisterEvent,
    closeRegistrationModal: () => setActiveRegisterEvent(null),
    toast,
    showToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
