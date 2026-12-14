import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { X, ArrowRight, ArrowLeft, CheckCircle2, Ticket, Users, Plus, Trash2, AlertCircle } from 'lucide-react';
import { TicketStub } from './TicketStub';
import { formatEditorialDate } from '../utils/dates';

export function RegistrationModal({ event, onClose, onConfirm }) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: 'Aarav Sharma',
    rollNo: '24VIT0482',
    email: 'aarav.sharma@vanguard.edu.in',
    phone: '9845012345',
    branchYear: '3rd Year · B.Tech CSE',
    teamName: '',
    teamMembers: [''],
    notes: '',
  });
  const [errors, setErrors] = useState({});
  const [issuedTicket, setIssuedTicket] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  if (!event) return null;

  const isTeamEvent = Number(event.maxTeamSize || 1) > 1;
  const maxExtraMembers = Math.max(0, (event.maxTeamSize || 1) - 1);

  const validateStep1 = () => {
    const next = {};
    if (!formData.name.trim()) next.name = 'Enter your full name';
    if (!/^[A-Za-z0-9-]{5,}$/.test(formData.rollNo.trim())) next.rollNo = 'Enter a valid student roll / ID';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) next.email = 'Enter a valid campus email';
    if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) next.phone = 'Enter a 10-digit mobile number';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const validateStep2 = () => {
    if (!isTeamEvent) return true;
    const next = {};
    if (!formData.teamName.trim()) next.teamName = 'Team name is required for squad registration';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleContinue = () => {
    if (step === 1 && validateStep1()) {
      setStep(isTeamEvent ? 2 : 3);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handleFinalize = () => {
    const codePrefix = (event.category || 'EVT').replace(/[^A-Z]/gi, '').slice(0, 3).toUpperCase() || 'EVT';
    const rand = Math.floor(1000 + Math.random() * 9000);
    const ticket = {
      ticketId: `VP-${codePrefix}-${rand}`,
      eventId: event.id,
      eventTitle: event.title,
      eventCategory: event.category,
      eventDate: event.date,
      eventTime: event.time,
      venue: event.venue,
      venueCode: event.venueCode,
      price: event.price,
      name: formData.name.trim(),
      rollNo: formData.rollNo.trim().toUpperCase(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      branchYear: formData.branchYear,
      teamName: isTeamEvent ? formData.teamName.trim() : '',
      teamMembers: isTeamEvent ? formData.teamMembers.map((m) => m.trim()).filter(Boolean) : [],
      registeredAt: new Date().toISOString(),
    };

    onConfirm(ticket);
    setIssuedTicket(ticket);
    setStep(4);

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      try {
        confetti({ particleCount: 70, spread: 65, origin: { y: 0.65 }, colors: ['#D93200', '#F2D600', '#24523E', '#121110'] });
      } catch {
        // ignore
      }
    }
  };

  const addMemberField = () => {
    if (formData.teamMembers.length < maxExtraMembers) {
      setFormData((prev) => ({ ...prev, teamMembers: [...prev.teamMembers, ''] }));
    }
  };

  const updateMemberField = (idx, val) => {
    setFormData((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.map((m, i) => (i === idx ? val : m)),
    }));
  };

  const removeMemberField = (idx) => {
    setFormData((prev) => ({
      ...prev,
      teamMembers: prev.teamMembers.filter((_, i) => i !== idx),
    }));
  };

  const stepsLabels = isTeamEvent
    ? ['01 // Details', '02 // Squad', '03 // Review', '04 // Pass']
    : ['01 // Details', '02 // Review', '03 // Pass'];
  const currentIndicator = !isTeamEvent && step >= 3 ? step - 1 : step;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#121110]/75 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reg-modal-title"
    >
      <div className="relative w-full max-w-2xl bg-paper border-3 border-ink shadow-hard-xl p-5 sm:p-8 max-h-[92vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 border-2 border-ink bg-paper-card hover:bg-vermilion hover:text-white transition-colors"
          aria-label="Close registration dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Masthead */}
        <div className="border-b-2 border-ink pb-4 mb-6 pr-10">
          <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-vermilion flex items-center gap-1.5">
            <Ticket className="w-4 h-4" />
            <span>EXPRESS PASS REGISTRATION</span>
          </div>
          <h2 id="reg-modal-title" className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-tight text-ink mt-1">
            {event.title}
          </h2>
          <p className="font-mono text-xs text-ink-muted mt-1">
            {formatEditorialDate(event.date)} · {event.time} · {event.venueCode}
          </p>

          {/* Stepper Bar */}
          <div className="grid grid-cols-3 sm:flex items-center gap-2 mt-4 font-mono text-[10px] font-bold uppercase">
            {stepsLabels.map((lbl, idx) => {
              const active = idx + 1 === currentIndicator;
              const done = idx + 1 < currentIndicator;
              return (
                <div
                  key={lbl}
                  className={`px-2.5 py-1 border border-ink ${
                    active
                      ? 'bg-vermilion text-white'
                      : done
                      ? 'bg-forest text-white'
                      : 'bg-paper-card text-ink-muted'
                  }`}
                >
                  {lbl}
                </div>
              );
            })}
          </div>
        </div>

        {/* STEP 1: STUDENT DETAILS */}
        {step === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">Full Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2.5 border-2 border-ink bg-paper-elevated font-body text-sm"
                  placeholder="Aarav Sharma"
                />
                {errors.name && (
                  <p className="font-mono text-[11px] text-vermilion mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">Student Roll / ID *</label>
                <input
                  type="text"
                  value={formData.rollNo}
                  onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                  className="w-full px-3 py-2.5 border-2 border-ink bg-paper-elevated font-mono text-sm uppercase"
                  placeholder="24VIT0482"
                />
                {errors.rollNo && (
                  <p className="font-mono text-[11px] text-vermilion mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.rollNo}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">Campus Email *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2.5 border-2 border-ink bg-paper-elevated font-mono text-xs"
                  placeholder="name@vanguard.edu.in"
                />
                {errors.email && (
                  <p className="font-mono text-[11px] text-vermilion mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">WhatsApp / Mobile *</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2.5 border-2 border-ink bg-paper-elevated font-mono text-sm"
                  placeholder="9845012345"
                />
                {errors.phone && (
                  <p className="font-mono text-[11px] text-vermilion mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.phone}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="block font-mono text-xs font-bold uppercase mb-1">Department & Year</label>
                <select
                  value={formData.branchYear}
                  onChange={(e) => setFormData({ ...formData, branchYear: e.target.value })}
                  className="w-full px-3 py-2.5 border-2 border-ink bg-paper-elevated font-mono text-xs font-bold"
                >
                  <option value="1st Year · B.Tech CSE">1st Year · B.Tech CSE</option>
                  <option value="2nd Year · B.Tech CSE">2nd Year · B.Tech CSE</option>
                  <option value="3rd Year · B.Tech CSE">3rd Year · B.Tech CSE</option>
                  <option value="4th Year · B.Tech CSE">4th Year · B.Tech CSE</option>
                  <option value="3rd Year · B.Tech AI & ML">3rd Year · B.Tech AI & ML</option>
                  <option value="2nd Year · B.Tech ECE">2nd Year · B.Tech ECE</option>
                  <option value="2nd Year · B.Des UX">2nd Year · B.Des Product Design</option>
                  <option value="MBA · Technology Mgmt">MBA · Technology Management</option>
                </select>
              </div>
            </div>

            <div className="pt-4 border-t-2 border-ink flex justify-end">
              <button
                type="button"
                onClick={handleContinue}
                className="btn-press px-6 py-3 bg-vermilion text-white font-mono font-bold text-xs uppercase border-2 border-ink shadow-hard-sm inline-flex items-center gap-2"
              >
                <span>{isTeamEvent ? 'Next: Squad Roster' : 'Review Pass'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: TEAM MEMBERS */}
        {step === 2 && isTeamEvent && (
          <div className="space-y-4">
            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">
                Team / Squad Name * <span className="text-ink-muted font-normal">({event.teamSize})</span>
              </label>
              <input
                type="text"
                value={formData.teamName}
                onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                className="w-full px-3 py-2.5 border-2 border-ink bg-paper-elevated font-mono text-sm font-bold"
                placeholder="e.g. NullPointers / Bangalore Beats"
              />
              {errors.teamName && (
                <p className="font-mono text-[11px] text-vermilion mt-1 flex items-center gap-1">
                  <AlertCircle className="w-3 h-3" /> {errors.teamName}
                </p>
              )}
            </div>

            <div className="bg-paper-card border-2 border-ink p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-vermilion" />
                  <span>Teammates (Lead: {formData.name})</span>
                </span>
                {formData.teamMembers.length < maxExtraMembers && (
                  <button
                    type="button"
                    onClick={addMemberField}
                    className="px-2.5 py-1 bg-paper border border-ink font-mono text-[11px] font-bold uppercase hover:bg-highlight inline-flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Member
                  </button>
                )}
              </div>

              {formData.teamMembers.map((member, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={member}
                    onChange={(e) => updateMemberField(idx, e.target.value)}
                    placeholder={`Teammate ${idx + 2} Name & Roll No (e.g. Diya Rao · 24VIT0192)`}
                    className="flex-1 px-3 py-2 border border-ink bg-paper-elevated font-mono text-xs"
                  />
                  <button
                    type="button"
                    onClick={() => removeMemberField(idx)}
                    className="p-2 border border-ink bg-paper hover:bg-vermilion hover:text-white"
                    aria-label="Remove teammate"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <p className="font-body text-xs text-ink-muted">
                You can leave optional teammate slots blank and add them at the venue desk on event day.
              </p>
            </div>

            <div className="pt-4 border-t-2 border-ink flex justify-between">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-2.5 bg-paper-card border-2 border-ink font-mono text-xs font-bold uppercase inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                type="button"
                onClick={handleContinue}
                className="btn-press px-6 py-3 bg-vermilion text-white font-mono font-bold text-xs uppercase border-2 border-ink shadow-hard-sm inline-flex items-center gap-2"
              >
                <span>Review Registration</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: CONFIRMATION SUMMARY */}
        {step === 3 && (
          <div className="space-y-5">
            <div className="bg-paper-card border-2 border-ink p-4 sm:p-5 space-y-3 font-mono text-xs">
              <div className="font-bold uppercase text-vermilion border-b border-ink/25 pb-2">
                CONFIRMATION LEDGER
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <span className="text-ink-muted block text-[10px]">PASS HOLDER</span>
                  <span className="font-bold text-ink">{formData.name} ({formData.rollNo})</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-[10px]">DEPARTMENT</span>
                  <span className="font-bold text-ink">{formData.branchYear}</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-[10px]">EMAIL</span>
                  <span className="font-bold text-ink break-all">{formData.email}</span>
                </div>
                <div>
                  <span className="text-ink-muted block text-[10px]">PASS FEE</span>
                  <span className="font-bold text-ink">
                    {Number(event.price || 0) === 0 ? 'FREE CAMPUS PASS' : `₹${event.price} (Pay at Desk / UPI)`}
                  </span>
                </div>
              </div>
              {isTeamEvent && (
                <div className="pt-2 border-t border-ink/25">
                  <span className="text-ink-muted block text-[10px]">SQUAD</span>
                  <span className="font-bold text-forest">{formData.teamName}</span>
                  {formData.teamMembers.filter(Boolean).length > 0 && (
                    <span className="block text-[11px] text-ink-muted mt-0.5">
                      Members: {formData.teamMembers.filter(Boolean).join(', ')}
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="pt-2 flex justify-between items-center">
              <button
                type="button"
                onClick={() => setStep(isTeamEvent ? 2 : 1)}
                className="px-4 py-2.5 bg-paper-card border-2 border-ink font-mono text-xs font-bold uppercase inline-flex items-center gap-1"
              >
                <ArrowLeft className="w-4 h-4" /> Edit
              </button>
              <button
                type="button"
                onClick={handleFinalize}
                className="btn-press px-6 py-3 bg-forest text-white font-mono font-bold text-xs uppercase border-2 border-ink shadow-hard-sm inline-flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Issue Digital QR Pass</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: GENERATED TICKET PASS */}
        {step === 4 && issuedTicket && (
          <div className="space-y-5">
            <div className="bg-forest text-white border-2 border-ink px-4 py-2.5 font-mono text-xs font-bold uppercase flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Pass generated and saved to My Dashboard → Ticket Wallet</span>
            </div>

            <TicketStub ticket={issuedTicket} compact />

            <div className="flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="btn-press px-6 py-2.5 bg-ink text-paper font-mono font-bold text-xs uppercase border-2 border-ink"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
