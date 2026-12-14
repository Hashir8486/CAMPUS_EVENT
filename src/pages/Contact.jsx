import React, { useState } from 'react';
import { Mail, MapPin, Phone, Send, CheckCircle2, Clock } from 'lucide-react';
import { CAMPUS_INFO } from '../data/mockData';
import { useApp } from '../context/AppContext';

export function Contact() {
  const { showToast } = useApp();
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'Venue & Sound Desk Booking',
    message: '',
  });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    showToast('Inquiry logged with SAC Student Council Desk', 'success');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10 space-y-8">
      <div className="border-b-2 border-ink pb-6">
        <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion">
          HELPDESK // SAC ROOM 102
        </span>
        <h1 className="font-display font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-ink mt-1">
          Contact <span className="font-serif italic font-normal text-vermilion">The Council</span>
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Info Sheet */}
        <div className="lg:col-span-5 bg-paper-elevated border-2 border-ink shadow-hard p-6 sm:p-8 space-y-6">
          <h2 className="font-display font-extrabold text-2xl uppercase border-b-2 border-ink pb-3">
            Campus Helpdesk
          </h2>

          <div className="space-y-4 font-mono text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
              <div>
                <div className="font-bold uppercase text-ink">Physical Address</div>
                <div className="text-ink-muted mt-0.5">{CAMPUS_INFO.address}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
              <div>
                <div className="font-bold uppercase text-ink">Council Email</div>
                <div className="text-ink-muted mt-0.5">{CAMPUS_INFO.contactEmail}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
              <div>
                <div className="font-bold uppercase text-ink">Student Desk Line</div>
                <div className="text-ink-muted mt-0.5">{CAMPUS_INFO.helpline}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-vermilion shrink-0 mt-0.5" />
              <div>
                <div className="font-bold uppercase text-ink">Walk-in Desk Hours</div>
                <div className="text-ink-muted mt-0.5">Mon – Sat · 09:30 AM – 06:00 PM (SAC 102)</div>
              </div>
            </div>
          </div>

          <div className="bg-paper-card border-2 border-ink p-4 font-body text-xs text-ink-muted">
            Need auditorium AV clearance, floodlight turf extension past 9 PM, or new club charter forms? Drop a message and the Cultural/Tech Secretaries respond within 24 hours.
          </div>
        </div>

        {/* Right Form */}
        <div className="lg:col-span-7 bg-paper-elevated border-2 border-ink shadow-hard-xl p-6 sm:p-8 space-y-5">
          <h2 className="font-display font-extrabold text-2xl uppercase border-b-2 border-ink pb-3">
            Send Dispatch
          </h2>

          {sent ? (
            <div className="bg-forest text-white border-2 border-ink p-8 text-center space-y-4 font-mono">
              <CheckCircle2 className="w-10 h-10 mx-auto" />
              <h3 className="font-display font-extrabold text-2xl uppercase">Message Logged</h3>
              <p className="font-body text-sm opacity-90 max-w-md mx-auto">
                Thanks, {form.name}. A student coordinator from SAC Room 102 will reply to {form.email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false);
                  setForm({ name: '', email: '', topic: 'Venue & Sound Desk Booking', message: '' });
                }}
                className="px-5 py-2.5 bg-paper text-ink border-2 border-ink font-bold text-xs uppercase"
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 font-mono text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold uppercase mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Aarav Sharma"
                    className="w-full p-2.5 border-2 border-ink bg-paper font-body text-sm"
                  />
                </div>
                <div>
                  <label className="block font-bold uppercase mb-1">Campus Email *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="name@vanguard.edu.in"
                    className="w-full p-2.5 border-2 border-ink bg-paper font-mono text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold uppercase mb-1">Inquiry Topic</label>
                <select
                  value={form.topic}
                  onChange={(e) => setForm({ ...form, topic: e.target.value })}
                  className="w-full p-2.5 border-2 border-ink bg-paper font-bold"
                >
                  <option>Venue & Sound Desk Booking</option>
                  <option>Register a New Campus Club</option>
                  <option>Ticket / Gate Entry Assistance</option>
                  <option>Festival Sponsorship Inquiry</option>
                  <option>Press & Photography Pass</option>
                </select>
              </div>

              <div>
                <label className="block font-bold uppercase mb-1">Message *</label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Include event date, expected headcount, or ticket ID if relevant..."
                  className="w-full p-2.5 border-2 border-ink bg-paper font-body text-sm"
                />
              </div>

              <button
                type="submit"
                className="btn-press w-full py-3.5 bg-vermilion text-white border-2 border-ink font-bold uppercase shadow-hard inline-flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
