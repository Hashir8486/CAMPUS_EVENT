import React from 'react';
import { Calendar, MapPin, Download, CheckCircle2, User, Users, Trash2 } from 'lucide-react';
import { QRCodeSVG } from './QRCodeSVG';
import { downloadTicketAsPng } from '../utils/ticketCanvas';
import { formatEditorialDate } from '../utils/dates';

export function TicketStub({ ticket, checkedIn = false, onCancel, compact = false }) {
  if (!ticket) return null;

  return (
    <article className="relative bg-paper-elevated border-2 border-ink shadow-hard-lg font-mono overflow-hidden">
      {/* Top Press Strip */}
      <div className="bg-ink text-paper px-4 py-2.5 flex items-center justify-between gap-2 text-[11px] font-bold tracking-wider uppercase">
        <span className="flex items-center gap-2 truncate">
          <span className="inline-block w-2 h-2 bg-vermilion" />
          VANGUARD PULSE · ADMIT ONE
        </span>
        <span
          className={`px-2 py-0.5 border text-[10px] ${
            checkedIn
              ? 'bg-forest text-white border-white/40'
              : 'bg-highlight text-[#121110] border-[#121110]'
          }`}
        >
          {checkedIn ? 'CHECKED IN' : 'VALID PASS'}
        </span>
      </div>

      {/* Main Ticket Body + Stub Cut */}
      <div className="grid grid-cols-1 md:grid-cols-12">
        {/* Left Details */}
        <div className="md:col-span-8 p-5 md:p-6 space-y-4 md:border-r-2 md:border-dashed md:border-ink">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-vermilion">
              {ticket.eventCategory || 'CAMPUS EVENT'} // {ticket.ticketId}
            </div>
            <h3 className={`font-display font-extrabold uppercase tracking-tight text-ink mt-1 ${compact ? 'text-xl' : 'text-2xl md:text-3xl'}`}>
              {ticket.eventTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
            <div className="bg-paper-card border border-ink p-2.5">
              <span className="text-[10px] text-ink-muted uppercase block">DATE & TIME</span>
              <span className="font-bold text-ink flex items-center gap-1.5 mt-0.5">
                <Calendar className="w-3.5 h-3.5 text-vermilion shrink-0" />
                <span>{formatEditorialDate(ticket.eventDate)} · {ticket.eventTime}</span>
              </span>
            </div>

            <div className="bg-paper-card border border-ink p-2.5">
              <span className="text-[10px] text-ink-muted uppercase block">VENUE CODE</span>
              <span className="font-bold text-ink flex items-center gap-1.5 mt-0.5 truncate">
                <MapPin className="w-3.5 h-3.5 text-vermilion shrink-0" />
                <span>{ticket.venueCode || ticket.venue}</span>
              </span>
            </div>
          </div>

          <div className="border-t border-ink/25 pt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="space-y-0.5">
              <div className="font-bold text-ink flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-vermilion" />
                <span>{ticket.name}</span>
                <span className="text-ink-muted font-normal">({ticket.rollNo})</span>
              </div>
              <div className="text-[11px] text-ink-muted">
                {ticket.branchYear}
              </div>
              {ticket.teamName && (
                <div className="text-[11px] font-bold text-forest flex items-center gap-1 pt-0.5">
                  <Users className="w-3.5 h-3.5" />
                  <span>
                    TEAM: {ticket.teamName}
                    {ticket.teamMembers?.length ? ` (+${ticket.teamMembers.length})` : ''}
                  </span>
                </div>
              )}
            </div>

            <div className="font-bold text-sm bg-paper-card border border-ink px-2.5 py-1">
              {Number(ticket.price || 0) === 0 ? 'FREE' : `₹${ticket.price}`}
            </div>
          </div>
        </div>

        {/* Right Tear-Off QR Stub */}
        <div className="md:col-span-4 bg-paper-card p-5 flex flex-col items-center justify-center gap-3 border-t-2 border-dashed border-ink md:border-t-0">
          <QRCodeSVG value={ticket.ticketId} size={compact ? 116 : 136} />
          <div className="text-[10px] text-ink-muted uppercase text-center font-bold tracking-wider">
            {checkedIn ? (
              <span className="text-forest inline-flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Verified at Gate
              </span>
            ) : (
              'Present QR at Entry'
            )}
          </div>
        </div>
      </div>

      {/* Bottom Barcode & Export Actions */}
      <div className="border-t-2 border-ink bg-paper px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2" aria-hidden="true">
          <div className="flex items-center gap-[2px] h-5">
            {[3, 1, 4, 2, 1, 3, 2, 4, 1, 2, 3, 1, 2, 4, 1].map((w, i) => (
              <span key={i} className="bg-ink h-full inline-block" style={{ width: `${w}px` }} />
            ))}
          </div>
          <span className="text-[10px] text-ink-muted font-bold">VIT-BENGALURU</span>
        </div>

        <div className="flex items-center gap-2">
          {onCancel && !checkedIn && (
            <button
              type="button"
              onClick={() => onCancel(ticket.ticketId)}
              className="px-3 py-1.5 border border-ink bg-paper text-ink text-[11px] font-bold uppercase hover:bg-vermilion hover:text-white transition-colors inline-flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Cancel Pass</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => downloadTicketAsPng(ticket, checkedIn)}
            className="btn-press px-3.5 py-1.5 border-2 border-ink bg-vermilion text-white text-[11px] font-bold uppercase shadow-hard-xs inline-flex items-center gap-1.5"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PNG</span>
          </button>
        </div>
      </div>
    </article>
  );
}
