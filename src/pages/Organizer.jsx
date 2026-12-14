import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Table,
  QrCode,
  BarChart3,
  Download,
  Search,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Edit3,
  Trash2,
  LogOut,
  ShieldCheck,
  KeyRound,
  Save,
  RotateCcw,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { VENUES } from '../data/mockData';
import { EventPoster } from '../components/EventPoster';
import { exportRegistrationsCSV } from '../utils/csv';
import { offsetDateStr, formatShortDate } from '../utils/dates';

const EMPTY_FORM = {
  id: '',
  title: 'Systems Architecture Roundtable',
  tagline: 'Deep dive into distributed consensus, queues, and edge workers with senior builders.',
  clubId: 'turing-tech',
  category: 'Tech',
  subType: 'Workshop',
  date: offsetDateStr(6),
  time: '04:00 PM',
  duration: '3 Hours',
  venueCode: 'LAB-302',
  price: 0,
  seatsTotal: 120,
  teamSize: 'Individual',
  maxTeamSize: 1,
  description: 'Open technical session hosted inside Lab 302. Bring your laptop and curiosity.',
  posterConfig: {
    archetype: 'swiss-grid',
    palette: 'vermilion',
    issueNo: 'NEW',
  },
};

export function Organizer() {
  const {
    clubs,
    events,
    organizerClubId,
    loginOrganizer,
    logoutOrganizer,
    saveOrganizerEvent,
    deleteOrganizerEvent,
    allRegistrations,
    checkInTicket,
    showToast,
  } = useApp();

  // Mock Login State
  const [selectedLoginClub, setSelectedLoginClub] = useState('turing-tech');
  const [passcode, setPasscode] = useState('VANGUARD-LEAD-26');

  // Organizer Panel Tabs
  const [tab, setTab] = useState('events'); // events | registrations | gate | analytics

  // Create / Edit Event Form
  const [form, setForm] = useState(() => ({ ...EMPTY_FORM, clubId: organizerClubId || 'turing-tech' }));
  const [editingId, setEditingId] = useState('');

  // Registrations Search & Event Filter
  const [regSearch, setRegSearch] = useState('');
  const [regEventFilter, setRegEventFilter] = useState('All');

  // Gate Scanner State
  const [gateInput, setGateInput] = useState('');
  const [gateFeedback, setGateFeedback] = useState(null);

  const activeClub = useMemo(
    () => clubs.find((c) => c.id === organizerClubId),
    [clubs, organizerClubId]
  );

  // Mock Auth Gate Screen
  if (!organizerClubId) {
    const handleMockLogin = (e) => {
      e.preventDefault();
      if (!passcode.trim()) {
        showToast('Enter any organizer passcode (or use pre-filled demo code)', 'error');
        return;
      }
      loginOrganizer(selectedLoginClub);
      setForm((prev) => ({ ...prev, clubId: selectedLoginClub }));
    };

    return (
      <div className="max-w-xl mx-auto px-4 py-14">
        <div className="bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 sm:p-8 space-y-6">
          <div className="border-b-2 border-ink pb-4 space-y-1">
            <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              <span>CLUB ORGANIZER ACCESS</span>
            </div>
            <h1 className="font-display font-extrabold text-3xl uppercase text-ink">
              Organizer Studio Login
            </h1>
            <p className="font-body text-sm text-ink-muted">
              Mock authentication for campus club leads. Pick your society to publish events, export CSV rosters, and scan QR passes.
            </p>
          </div>

          <form onSubmit={handleMockLogin} className="space-y-4 font-mono text-xs">
            <div>
              <label className="block font-bold uppercase mb-1.5">Select Club Account</label>
              <select
                value={selectedLoginClub}
                onChange={(e) => setSelectedLoginClub(e.target.value)}
                className="w-full p-3 border-2 border-ink bg-paper font-bold"
              >
                {clubs.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.lead})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold uppercase mb-1.5">Club Passkey (Demo Pre-Filled)</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 absolute left-3 top-3.5 text-ink-muted" />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  className="w-full pl-9 pr-3 py-3 border-2 border-ink bg-paper font-bold"
                />
              </div>
            </div>

            <button
              type="submit"
              className="btn-press w-full py-3.5 bg-vermilion text-white border-2 border-ink font-bold uppercase shadow-hard"
            >
              Sign In To Club Studio
            </button>
          </form>
        </div>
      </div>
    );
  }

  const previewVenue = VENUES.find((v) => v.code === form.venueCode) || VENUES[0];
  const previewClub = clubs.find((c) => c.id === form.clubId) || activeClub;
  const livePreviewEvent = {
    ...form,
    clubName: previewClub?.name || 'Vanguard Club',
    venue: previewVenue.name,
  };

  const handlePublishOrUpdate = (e) => {
    e.preventDefault();
    const isEdit = Boolean(editingId);
    const id = editingId || `custom-${Date.now()}`;
    const existing = events.find((ev) => ev.id === id);

    saveOrganizerEvent({
      ...(existing || {}),
      ...form,
      id,
      clubName: previewClub?.name || 'Vanguard Club',
      venue: previewVenue.name,
      seatsBooked: existing?.seatsBooked || 0,
      isFlagship: existing?.isFlagship || false,
      highlights: existing?.highlights || ['Live campus session organized by ' + (previewClub?.shortName || 'Club')],
      rules: existing?.rules || ['Bring valid student ID or Vanguard Pulse QR pass.'],
      schedule: existing?.schedule || [{ time: form.time, title: 'Main Session', location: previewVenue.name }],
      faqs: existing?.faqs || [],
    });

    if (isEdit) {
      setEditingId('');
      setForm({ ...EMPTY_FORM, clubId: organizerClubId });
    }
  };

  const startEditing = (ev) => {
    setEditingId(ev.id);
    setForm({
      id: ev.id,
      title: ev.title,
      tagline: ev.tagline || '',
      clubId: ev.clubId || organizerClubId,
      category: ev.category || 'Tech',
      subType: ev.subType || 'Workshop',
      date: ev.date,
      time: ev.time,
      duration: ev.duration || '3 Hours',
      venueCode: ev.venueCode || 'AUD-A1',
      price: Number(ev.price || 0),
      seatsTotal: Number(ev.seatsTotal || 100),
      teamSize: ev.teamSize || 'Individual',
      maxTeamSize: Number(ev.maxTeamSize || 1),
      description: ev.description || '',
      posterConfig: ev.posterConfig || { archetype: 'swiss-grid', palette: 'vermilion', issueNo: 'ED' },
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredRegs = allRegistrations.filter((r) => {
    if (regEventFilter !== 'All' && r.eventId !== regEventFilter) return false;
    if (regSearch.trim()) {
      const q = regSearch.toLowerCase();
      return (
        r.ticketId.toLowerCase().includes(q) ||
        r.name.toLowerCase().includes(q) ||
        r.rollNo.toLowerCase().includes(q) ||
        (r.email || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  const handleGateVerify = (e) => {
    e.preventDefault();
    if (!gateInput.trim()) return;
    const res = checkInTicket(gateInput, `${activeClub?.shortName || 'Studio'} Gate`);
    setGateFeedback(res);
  };

  // Analytics datasets
  const categoryCounts = ['Tech', 'Cultural', 'Sports', 'Literary', 'Entrepreneurship', 'Social Impact'].map((cat) => {
    const evs = events.filter((e) => e.category === cat);
    const booked = evs.reduce((sum, e) => sum + (e.seatsBooked || 0), 0);
    const total = evs.reduce((sum, e) => sum + (e.seatsTotal || 1), 0);
    return { cat, count: evs.length, booked, total };
  });

  const dailyTrend = [
    { day: 'D-6', regs: 142 },
    { day: 'D-5', regs: 198 },
    { day: 'D-4', regs: 175 },
    { day: 'D-3', regs: 264 },
    { day: 'D-2', regs: 318 },
    { day: 'D-1', regs: 410 },
    { day: 'TODAY', regs: 486 + allRegistrations.length },
  ];
  const maxTrend = Math.max(...dailyTrend.map((d) => d.regs), 1);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      {/* Studio Masthead */}
      <section className="bg-ink text-paper border-2 border-ink shadow-hard-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-paper/25 pb-5">
          <div>
            <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-highlight">
              ORGANIZER STUDIO // {activeClub?.shortName}
            </div>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl uppercase tracking-tight mt-1">
              {activeClub?.name}
            </h1>
            <p className="font-mono text-xs opacity-75 mt-1">Lead: {activeClub?.lead}</p>
          </div>

          <button
            type="button"
            onClick={logoutOrganizer}
            className="self-start sm:self-auto px-4 py-2 border border-paper/50 hover:border-vermilion hover:text-vermilion font-mono text-xs font-bold uppercase inline-flex items-center gap-1.5 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Switch / Logout</span>
          </button>
        </div>

        {/* Studio Navigation Tabs */}
        <div className="flex flex-wrap gap-2 font-mono text-xs font-bold uppercase">
          {[
            { id: 'events', label: `Create & Manage (${events.length})`, icon: Plus },
            { id: 'registrations', label: `Registrations (${allRegistrations.length})`, icon: Table },
            { id: 'gate', label: 'Gate Check-In', icon: QrCode },
            { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          ].map((t) => {
            const Icon = t.icon;
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`px-4 py-2.5 border-2 inline-flex items-center gap-1.5 transition-colors ${
                  active
                    ? 'bg-vermilion text-white border-paper'
                    : 'bg-transparent text-paper border-paper/35 hover:border-highlight'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* TAB 1: CREATE / EDIT / DELETE EVENTS + LIVE POSTER PREVIEW */}
      {tab === 'events' && (
        <div className="space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Form */}
            <form
              onSubmit={handlePublishOrUpdate}
              className="lg:col-span-7 bg-paper-elevated border-2 border-ink shadow-hard p-6 space-y-4 font-mono text-xs"
            >
              <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                <h2 className="font-display font-extrabold text-2xl uppercase text-ink">
                  {editingId ? 'Edit Existing Event' : 'Publish New Event'}
                </h2>
                {editingId && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingId('');
                      setForm({ ...EMPTY_FORM, clubId: organizerClubId });
                    }}
                    className="inline-flex items-center gap-1 text-vermilion font-bold uppercase hover:underline"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Cancel Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block font-bold uppercase mb-1">Event Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full p-2.5 border-2 border-ink bg-paper font-body text-sm font-bold"
                />
              </div>

              <div>
                <label className="block font-bold uppercase mb-1">Editorial Tagline *</label>
                <input
                  type="text"
                  required
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  className="w-full p-2.5 border-2 border-ink bg-paper font-body text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold uppercase mb-1">Category</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
                  >
                    {['Tech', 'Cultural', 'Sports', 'Literary', 'Entrepreneurship', 'Social Impact'].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase mb-1">Sub-Label</label>
                  <input
                    type="text"
                    value={form.subType}
                    onChange={(e) => setForm({ ...form, subType: e.target.value })}
                    className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold uppercase mb-1">Venue</label>
                  <select
                    value={form.venueCode}
                    onChange={(e) => setForm({ ...form, venueCode: e.target.value })}
                    className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
                  >
                    {VENUES.map((v) => (
                      <option key={v.id} value={v.code}>{v.code} · {v.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div>
                  <label className="block font-bold uppercase mb-1">Date</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full p-2 border-2 border-ink bg-paper font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">Start Time</label>
                  <input
                    type="text"
                    required
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full p-2 border-2 border-ink bg-paper font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">Price (₹)</label>
                  <input
                    type="number"
                    min="0"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
                    className="w-full p-2 border-2 border-ink bg-paper font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">Seat Cap</label>
                  <input
                    type="number"
                    min="10"
                    value={form.seatsTotal}
                    onChange={(e) => setForm({ ...form, seatsTotal: Number(e.target.value) })}
                    className="w-full p-2 border-2 border-ink bg-paper font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-ink/20">
                <div>
                  <label className="block font-bold uppercase mb-1">Poster Geometry Archetype</label>
                  <select
                    value={form.posterConfig.archetype}
                    onChange={(e) =>
                      setForm({ ...form, posterConfig: { ...form.posterConfig, archetype: e.target.value } })
                    }
                    className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
                  >
                    <option value="swiss-grid">Swiss Grid</option>
                    <option value="concentric-waves">Concentric Waves</option>
                    <option value="diagonal-stencil">Diagonal Stencil</option>
                    <option value="bauhaus-blocks">Bauhaus Blocks</option>
                    <option value="topographic">Topographic Lines</option>
                    <option value="halftone-split">Halftone Split</option>
                    <option value="constructivist-rays">Constructivist Rays</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold uppercase mb-1">Print Ink Palette</label>
                  <select
                    value={form.posterConfig.palette}
                    onChange={(e) =>
                      setForm({ ...form, posterConfig: { ...form.posterConfig, palette: e.target.value } })
                    }
                    className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
                  >
                    <option value="vermilion">Vermilion Press</option>
                    <option value="forest">Campus Forest</option>
                    <option value="ochre">Stamp Yellow</option>
                    <option value="ink">Midnight Ink</option>
                    <option value="paper-ink">Kraft & Ink</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase mb-1">Description</label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full p-2.5 border-2 border-ink bg-paper font-body text-sm"
                />
              </div>

              <button
                type="submit"
                className="btn-press w-full py-3.5 bg-vermilion text-white border-2 border-ink font-bold uppercase shadow-hard inline-flex items-center justify-center gap-2"
              >
                <Save className="w-4 h-4" />
                <span>{editingId ? 'Save Event Changes' : 'Publish To Campus Feed'}</span>
              </button>
            </form>

            {/* Right Live SVG Poster Preview */}
            <div className="lg:col-span-5 space-y-3 lg:sticky lg:top-28">
              <div className="bg-paper-card border-2 border-ink p-3 flex items-center justify-between font-mono text-xs font-bold uppercase">
                <span>LIVE SVG POSTER PREVIEW</span>
                <span className="text-vermilion">{form.posterConfig.archetype}</span>
              </div>
              <EventPoster event={livePreviewEvent} size="lg" className="shadow-hard-xl" />
            </div>
          </div>

          {/* Manage Existing Events Ledger */}
          <div className="bg-paper-elevated border-2 border-ink shadow-hard p-6 space-y-4">
            <h3 className="font-display font-extrabold text-2xl uppercase border-b-2 border-ink pb-3">
              Manage Published Events ({events.length})
            </h3>
            <div className="divide-y border-2 border-ink divide-ink/25">
              {events.map((ev) => (
                <div
                  key={ev.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-paper-card/60"
                >
                  <div className="space-y-0.5">
                    <div className="font-mono text-[10px] font-bold uppercase text-vermilion">
                      {formatShortDate(ev.date)} · {ev.category} · {ev.venueCode}
                    </div>
                    <Link to={`/events/${ev.id}`} className="font-display font-bold text-lg uppercase text-ink hover:underline">
                      {ev.title}
                    </Link>
                    <div className="font-mono text-[11px] text-ink-muted">
                      {ev.seatsBooked} / {ev.seatsTotal} seats claimed
                    </div>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase shrink-0">
                    <button
                      type="button"
                      onClick={() => startEditing(ev)}
                      className="px-3 py-1.5 border border-ink bg-paper hover:bg-highlight hover:text-[#121110] inline-flex items-center gap-1"
                    >
                      <Edit3 className="w-3.5 h-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (editingId === ev.id) {
                          setEditingId('');
                          setForm({ ...EMPTY_FORM, clubId: organizerClubId });
                        }
                        deleteOrganizerEvent(ev.id);
                      }}
                      className="px-3 py-1.5 border border-ink bg-paper hover:bg-vermilion hover:text-white inline-flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: REGISTRATIONS TABLE + CSV EXPORT */}
      {tab === 'registrations' && (
        <div className="bg-paper-elevated border-2 border-ink shadow-hard p-6 space-y-5 font-mono">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-ink pb-4">
            <div>
              <h2 className="font-display font-extrabold text-2xl uppercase text-ink">
                Student Registration Ledger
              </h2>
              <p className="text-xs text-ink-muted">Filter, inspect, check in, or export CSV sheets.</p>
            </div>

            <button
              type="button"
              onClick={() => exportRegistrationsCSV(filteredRegs, `${activeClub?.shortName || 'campus'}-registrations`)}
              className="btn-press px-4 py-2.5 bg-forest text-white border-2 border-ink text-xs font-bold uppercase inline-flex items-center gap-2 shadow-hard-xs self-start sm:self-auto"
            >
              <Download className="w-4 h-4" />
              <span>Export CSV ({filteredRegs.length})</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 text-xs">
            <div className="sm:col-span-7 relative">
              <Search className="w-4 h-4 absolute left-3 top-3 text-ink-muted" />
              <input
                type="text"
                value={regSearch}
                onChange={(e) => setRegSearch(e.target.value)}
                placeholder="Search by Ticket ID (VP-...), student name, or roll number..."
                className="w-full pl-9 pr-3 py-2.5 border-2 border-ink bg-paper font-bold"
              />
            </div>

            <div className="sm:col-span-5">
              <select
                value={regEventFilter}
                onChange={(e) => setRegEventFilter(e.target.value)}
                className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
              >
                <option value="All">All Events</option>
                {events.map((ev) => (
                  <option key={ev.id} value={ev.id}>{ev.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="overflow-x-auto border-2 border-ink">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-ink text-paper uppercase border-b-2 border-ink">
                  <th className="p-3">Ticket ID</th>
                  <th className="p-3">Student</th>
                  <th className="p-3">Event</th>
                  <th className="p-3">Squad</th>
                  <th className="p-3">Status</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/25 bg-paper">
                {filteredRegs.map((r) => (
                  <tr key={r.ticketId} className="hover:bg-paper-card/70">
                    <td className="p-3 font-bold text-vermilion whitespace-nowrap">{r.ticketId}</td>
                    <td className="p-3">
                      <div className="font-bold text-ink">{r.name}</div>
                      <div className="text-[11px] text-ink-muted">{r.rollNo} · {r.branchYear}</div>
                    </td>
                    <td className="p-3 font-bold max-w-[210px] truncate">{r.eventTitle}</td>
                    <td className="p-3 text-ink-muted">{r.teamName || 'Individual'}</td>
                    <td className="p-3">
                      <span
                        className={`px-2 py-0.5 border border-ink text-[10px] font-bold uppercase whitespace-nowrap ${
                          r.checkedIn ? 'bg-forest text-white' : 'bg-highlight text-[#121110]'
                        }`}
                      >
                        {r.checkedIn ? 'Checked In' : 'Confirmed'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {!r.checkedIn && (
                        <button
                          type="button"
                          onClick={() => checkInTicket(r.ticketId, 'Table Quick Check-In')}
                          className="px-2.5 py-1 border border-ink bg-paper-card hover:bg-forest hover:text-white font-bold uppercase text-[10px]"
                        >
                          Check In
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: GATE CHECK-IN VALIDATOR */}
      {tab === 'gate' && (
        <div className="max-w-2xl mx-auto bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 sm:p-8 space-y-6 font-mono">
          <div className="border-b-2 border-ink pb-4">
            <span className="text-[10px] font-bold uppercase tracking-widest text-vermilion">
              ENTRY VERIFICATION DESK
            </span>
            <h2 className="font-display font-extrabold text-3xl uppercase text-ink mt-1">
              Scan / Enter Ticket ID
            </h2>
            <p className="font-body text-sm text-ink-muted mt-1">
              Type a pass code from any issued digital ticket to record gate attendance.
            </p>
          </div>

          <form onSubmit={handleGateVerify} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={gateInput}
              onChange={(e) => setGateInput(e.target.value)}
              placeholder="e.g. VP-TEC-4821"
              className="flex-1 px-4 py-3 border-2 border-ink bg-paper text-ink font-bold uppercase text-sm"
            />
            <button
              type="submit"
              className="btn-press px-6 py-3 bg-vermilion text-white border-2 border-ink font-bold text-xs uppercase shadow-hard-sm"
            >
              Verify Pass
            </button>
          </form>

          {/* Clickable Quick Test Pass Pills */}
          <div className="bg-paper-card border-2 border-ink p-4 space-y-2 text-xs">
            <div className="font-bold uppercase text-ink">Active Ticket IDs Ready to Scan:</div>
            <div className="flex flex-wrap gap-2">
              {allRegistrations.slice(0, 5).map((r) => (
                <button
                  key={r.ticketId}
                  type="button"
                  onClick={() => setGateInput(r.ticketId)}
                  className="px-2.5 py-1 border border-ink bg-paper hover:bg-highlight hover:text-[#121110] font-bold"
                >
                  {r.ticketId} {r.checkedIn ? '(Scanned)' : ''}
                </button>
              ))}
            </div>
          </div>

          {gateFeedback && (
            <div
              className={`border-2 border-ink p-5 shadow-hard space-y-2 text-xs ${
                gateFeedback.status === 'success'
                  ? 'bg-forest text-white'
                  : gateFeedback.status === 'duplicate'
                  ? 'bg-highlight text-[#121110]'
                  : 'bg-vermilion text-white'
              }`}
            >
              <div className="font-bold text-sm uppercase flex items-center gap-2">
                {gateFeedback.status === 'success' && <CheckCircle2 className="w-5 h-5 shrink-0" />}
                {gateFeedback.status === 'duplicate' && <AlertTriangle className="w-5 h-5 shrink-0" />}
                {gateFeedback.status === 'not_found' && <XCircle className="w-5 h-5 shrink-0" />}
                <span>{gateFeedback.message}</span>
              </div>
              {gateFeedback.ticket && (
                <div className="pt-2 border-t border-current/25 text-[11px]">
                  {gateFeedback.ticket.branchYear} · Venue {gateFeedback.ticket.venueCode}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SVG ANALYTICS CHARTS */}
      {tab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 font-mono">
            <div className="bg-paper-elevated border-2 border-ink p-5 shadow-hard">
              <div className="text-[10px] font-bold uppercase text-ink-muted">TOTAL BOOKINGS ACROSS CAMPUS</div>
              <div className="font-display font-extrabold text-4xl text-vermilion mt-1">
                {events.reduce((s, e) => s + (e.seatsBooked || 0), 0).toLocaleString()}
              </div>
            </div>
            <div className="bg-paper-elevated border-2 border-ink p-5 shadow-hard">
              <div className="text-[10px] font-bold uppercase text-ink-muted">GATE CHECK-INS RECORDED</div>
              <div className="font-display font-extrabold text-4xl text-forest mt-1">
                {allRegistrations.filter((r) => r.checkedIn).length}
              </div>
            </div>
            <div className="bg-paper-elevated border-2 border-ink p-5 shadow-hard">
              <div className="text-[10px] font-bold uppercase text-ink-muted">OVERALL FILL RATE</div>
              <div className="font-display font-extrabold text-4xl text-ink mt-1">
                {Math.round(
                  (events.reduce((s, e) => s + e.seatsBooked, 0) /
                    Math.max(1, events.reduce((s, e) => s + e.seatsTotal, 0))) *
                    100
                )}%
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Registrations Over Time SVG Bar/Trend Chart */}
            <div className="bg-paper-elevated border-2 border-ink p-6 shadow-hard space-y-4">
              <div className="border-b-2 border-ink pb-2">
                <div className="font-mono text-[10px] font-bold uppercase text-vermilion">7-DAY VELOCITY</div>
                <h3 className="font-display font-extrabold text-xl uppercase">Registrations Over Time</h3>
              </div>

              <svg viewBox="0 0 420 200" className="w-full h-auto font-mono" role="img" aria-label="Registrations over last 7 days">
                {[40, 80, 120, 160].map((y) => (
                  <line key={y} x1="20" y1={y} x2="405" y2={y} stroke="currentColor" strokeDasharray="4 4" opacity="0.18" />
                ))}
                {dailyTrend.map((d, idx) => {
                  const barW = 36;
                  const gap = 16;
                  const x = 32 + idx * (barW + gap);
                  const barH = Math.round((d.regs / maxTrend) * 130);
                  const y = 165 - barH;
                  return (
                    <g key={d.day}>
                      <rect
                        x={x}
                        y={y}
                        width={barW}
                        height={barH}
                        fill={idx === dailyTrend.length - 1 ? 'var(--color-vermilion)' : 'var(--color-forest)'}
                        stroke="var(--border-color)"
                        strokeWidth="2"
                      />
                      <text x={x + barW / 2} y={y - 6} textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="bold">
                        {d.regs}
                      </text>
                      <text x={x + barW / 2} y="185" textAnchor="middle" fill="currentColor" fontSize="9" fontWeight="bold">
                        {d.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Category Split Horizontal Bars */}
            <div className="bg-paper-elevated border-2 border-ink p-6 shadow-hard space-y-4">
              <div className="border-b-2 border-ink pb-2">
                <div className="font-mono text-[10px] font-bold uppercase text-vermilion">AUDIENCE BREAKDOWN</div>
                <h3 className="font-display font-extrabold text-xl uppercase">Category Capacity Split</h3>
              </div>

              <div className="space-y-3 font-mono text-xs">
                {categoryCounts.map((c) => {
                  const pct = Math.min(100, Math.round((c.booked / Math.max(1, c.total)) * 100));
                  return (
                    <div key={c.cat} className="space-y-1">
                      <div className="flex justify-between font-bold">
                        <span>{c.cat} ({c.count} events)</span>
                        <span>{c.booked.toLocaleString()} seats ({pct}%)</span>
                      </div>
                      <div className="h-4 w-full bg-paper-card border border-ink overflow-hidden">
                        <div className="h-full bg-vermilion" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
