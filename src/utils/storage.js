import { offsetDateStr } from './dates';

const KEYS = {
  TICKETS: 'vp_tickets_v1',
  SAVED: 'vp_saved_events_v1',
  JOINED_CLUBS: 'vp_joined_clubs_v1',
  CUSTOM_EVENTS: 'vp_custom_events_v1',
  EDITED_EVENTS: 'vp_edited_events_v1',
  DELETED_EVENTS: 'vp_deleted_events_v1',
  CHECKINS: 'vp_checkins_v1',
  THEME: 'vp_theme_v1',
  ROLE: 'vp_role_v1',
  ORG_AUTH: 'vp_organizer_club_v1',
  SEEDED_FLAG: 'vp_initialized_v1',
};

function safeRead(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors gracefully
  }
}

export function ensureInitialSeed() {
  if (localStorage.getItem(KEYS.SEEDED_FLAG)) return;

  const initialTickets = [
    {
      ticketId: 'VP-TEC-4821',
      eventId: 'type-grid-risograph-jam',
      eventTitle: 'Zine & UI Sprint: Redesign Civic Bengaluru',
      eventCategory: 'Cultural',
      eventDate: offsetDateStr(1),
      eventTime: '10:00 AM',
      venue: 'Print & Design Studio C10',
      venueCode: 'DS-C10',
      price: 0,
      name: 'Aarav Sharma',
      rollNo: '24VIT0482',
      email: 'aarav.sharma@vanguard.edu.in',
      phone: '9845012345',
      branchYear: '3rd Year · B.Tech CSE',
      teamName: 'Monospace Duo',
      teamMembers: ['Diya Rao (24VIT0192)'],
      registeredAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      ticketId: 'VP-OSS-1190',
      eventId: 'open-source-october-sprint',
      eventTitle: 'First PR Night: Campus Open Source Sprint',
      eventCategory: 'Tech',
      eventDate: offsetDateStr(-4),
      eventTime: '06:00 PM',
      venue: 'Turing Systems Lab 302',
      venueCode: 'LAB-302',
      price: 0,
      name: 'Aarav Sharma',
      rollNo: '24VIT0482',
      email: 'aarav.sharma@vanguard.edu.in',
      phone: '9845012345',
      branchYear: '3rd Year · B.Tech CSE',
      teamName: '',
      teamMembers: [],
      registeredAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    },
    {
      ticketId: 'VP-ACO-0934',
      eventId: 'monsoon-unplugged-oat',
      eventTitle: 'Unplugged on the Steps: Acoustic Sessions',
      eventCategory: 'Cultural',
      eventDate: offsetDateStr(-9),
      eventTime: '06:30 PM',
      venue: 'Open Air Theatre (OAT)',
      venueCode: 'OAT-01',
      price: 0,
      name: 'Aarav Sharma',
      rollNo: '24VIT0482',
      email: 'aarav.sharma@vanguard.edu.in',
      phone: '9845012345',
      branchYear: '3rd Year · B.Tech CSE',
      teamName: '',
      teamMembers: [],
      registeredAt: new Date(Date.now() - 10 * 86400000).toISOString(),
    },
  ];

  const initialSaved = ['vanguard-hackfest-26', 'campus-pitch-tank'];
  const initialCheckIns = {
    'VP-OSS-1190': { checkedInAt: new Date(Date.now() - 4 * 86400000).toISOString(), gate: 'LAB-302 Desk' },
    'VP-ACO-0934': { checkedInAt: new Date(Date.now() - 9 * 86400000).toISOString(), gate: 'OAT Gate North' },
  };
  const initialJoinedClubs = ['turing-tech', 'pixel-print'];

  safeWrite(KEYS.TICKETS, initialTickets);
  safeWrite(KEYS.SAVED, initialSaved);
  safeWrite(KEYS.CHECKINS, initialCheckIns);
  safeWrite(KEYS.JOINED_CLUBS, initialJoinedClubs);
  localStorage.setItem(KEYS.SEEDED_FLAG, 'true');
}

export const storage = {
  getTickets: () => safeRead(KEYS.TICKETS, []),
  saveTickets: (tickets) => safeWrite(KEYS.TICKETS, tickets),

  getSavedIds: () => safeRead(KEYS.SAVED, []),
  saveSavedIds: (ids) => safeWrite(KEYS.SAVED, ids),

  getJoinedClubs: () => safeRead(KEYS.JOINED_CLUBS, []),
  saveJoinedClubs: (ids) => safeWrite(KEYS.JOINED_CLUBS, ids),

  getCustomEvents: () => safeRead(KEYS.CUSTOM_EVENTS, []),
  saveCustomEvents: (events) => safeWrite(KEYS.CUSTOM_EVENTS, events),

  getEditedEvents: () => safeRead(KEYS.EDITED_EVENTS, {}),
  saveEditedEvents: (map) => safeWrite(KEYS.EDITED_EVENTS, map),

  getDeletedEventIds: () => safeRead(KEYS.DELETED_EVENTS, []),
  saveDeletedEventIds: (ids) => safeWrite(KEYS.DELETED_EVENTS, ids),

  getCheckIns: () => safeRead(KEYS.CHECKINS, {}),
  saveCheckIns: (map) => safeWrite(KEYS.CHECKINS, map),

  getTheme: () => localStorage.getItem(KEYS.THEME) || 'light',
  saveTheme: (theme) => localStorage.setItem(KEYS.THEME, theme),

  getRole: () => localStorage.getItem(KEYS.ROLE) || 'student',
  saveRole: (role) => localStorage.setItem(KEYS.ROLE, role),

  getOrganizerClub: () => localStorage.getItem(KEYS.ORG_AUTH) || '',
  saveOrganizerClub: (clubId) => {
    if (clubId) localStorage.setItem(KEYS.ORG_AUTH, clubId);
    else localStorage.removeItem(KEYS.ORG_AUTH);
  },
};
