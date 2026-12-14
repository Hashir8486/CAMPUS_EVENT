export function downloadIcsFile(event) {
  const formatIcsDateTime = (dateStr, timeStr = '09:00 AM') => {
    const clean = (dateStr || '2026-12-14').replace(/-/g, '');
    let hours = 9;
    let mins = 0;
    const match = (timeStr || '').match(/(\d+):(\d+)\s*(AM|PM)?/i);
    if (match) {
      hours = parseInt(match[1], 10);
      mins = parseInt(match[2], 10);
      const meridiem = (match[3] || '').toUpperCase();
      if (meridiem === 'PM' && hours < 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
    }
    return `${clean}T${String(hours).padStart(2, '0')}${String(mins).padStart(2, '0')}00`;
  };

  const dtStart = formatIcsDateTime(event.date, event.time);
  const dtEnd = formatIcsDateTime(event.endDate || event.date, '07:00 PM');
  const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';

  const escapeText = (txt = '') =>
    String(txt).replace(/\\/g, '\\\\').replace(/,/g, '\\,').replace(/;/g, '\\;').replace(/\n/g, '\\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vanguard Pulse//VIT Bengaluru Campus Events//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}@vanguardpulse.edu.in`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${escapeText(event.title)}`,
    `DESCRIPTION:${escapeText(event.tagline || event.description)}`,
    `LOCATION:${escapeText(`${event.venue} (${event.venueCode}) — VIT Bengaluru`)}`,
    'STATUS:CONFIRMED',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([lines], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
