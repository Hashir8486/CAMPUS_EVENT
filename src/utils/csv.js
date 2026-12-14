export function exportRegistrationsCSV(rows, fileName = 'vanguard-registrations') {
  if (!rows || rows.length === 0) return;

  const headers = [
    'Ticket ID',
    'Event',
    'Attendee Name',
    'Roll Number',
    'Email',
    'Branch & Year',
    'Team Name',
    'Registered At',
    'Check-In Status',
  ];

  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;

  const csvRows = rows.map((r) => [
    escapeCsv(r.ticketId),
    escapeCsv(r.eventTitle),
    escapeCsv(r.name),
    escapeCsv(r.rollNo),
    escapeCsv(r.email),
    escapeCsv(r.branchYear),
    escapeCsv(r.teamName || 'Individual'),
    escapeCsv(r.registeredAt ? new Date(r.registeredAt).toLocaleString() : ''),
    escapeCsv(r.checkedIn ? 'Checked In' : 'Registered'),
  ].join(','));

  const content = [headers.join(','), ...csvRows].join('\n');
  const blob = new Blob([content], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${fileName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
