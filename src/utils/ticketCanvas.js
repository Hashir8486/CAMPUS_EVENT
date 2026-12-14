/**
 * Deterministic 21x21 QR-like matrix builder shared between QRCodeSVG and PNG ticket export.
 */
export function buildQrMatrix(value = 'VP-TICKET') {
  const size = 21;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));

  const placeFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const isEdge = r === 0 || r === 6 || c === 0 || c === 6;
        const isCore = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = isEdge || isCore;
      }
    }
  };

  placeFinder(0, 0);
  placeFinder(0, 14);
  placeFinder(14, 0);

  // Timing patterns
  for (let i = 8; i < 13; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      if ((r < 8 && c < 8) || (r < 8 && c >= 13) || (r >= 13 && c < 8)) continue;
      if (r === 6 || c === 6) continue;
      const cellHash = Math.imul(hash ^ (r * 73 + c * 179), 2654435761);
      grid[r][c] = (cellHash >>> 31) === 1 || ((cellHash >>> 12) & 3) === 0;
    }
  }
  return grid;
}

/**
 * Renders an editorial ticket pass onto a high-DPI offscreen <canvas> and triggers PNG download.
 */
export function downloadTicketAsPng(ticket, checkedIn = false) {
  if (!ticket) return;

  const width = 1200;
  const height = 580;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const PAPER = '#F4EFE6';
  const CARD = '#EAE3D2';
  const INK = '#121110';
  const MUTED = '#524D45';
  const VERMILION = '#D93200';
  const FOREST = '#24523E';
  const HIGHLIGHT = '#F2D600';

  // Background paper
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, width, height);

  // Hard offset shadow
  ctx.fillStyle = INK;
  ctx.fillRect(36, 36, width - 60, height - 60);

  // Main ticket card
  ctx.fillStyle = '#FAF7F0';
  ctx.fillRect(24, 24, width - 60, height - 60);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, width - 60, height - 60);

  // Left Vermilion Masthead Strip
  ctx.fillStyle = VERMILION;
  ctx.fillRect(24, 24, 96, height - 60);
  ctx.strokeRect(24, 24, 96, height - 60);

  ctx.save();
  ctx.translate(72, height / 2 - 10);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('VANGUARD PULSE // VIT BENGALURU', 0, 10);
  ctx.restore();

  // Top metadata row
  const mainLeft = 156;
  ctx.fillStyle = checkedIn ? FOREST : HIGHLIGHT;
  ctx.fillRect(mainLeft, 56, 180, 34);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(mainLeft, 56, 180, 34);

  ctx.fillStyle = checkedIn ? '#FFFFFF' : INK;
  ctx.font = 'bold 16px monospace';
  ctx.fillText(checkedIn ? 'CHECKED IN' : 'ADMIT ONE // PASS', mainLeft + 14, 78);

  ctx.fillStyle = MUTED;
  ctx.font = 'bold 16px monospace';
  ctx.fillText(`PASS ID: ${ticket.ticketId}`, mainLeft + 205, 78);

  // Event Title (with line wrap)
  ctx.fillStyle = INK;
  ctx.font = 'bold 40px sans-serif';
  const words = (ticket.eventTitle || '').toUpperCase().split(' ');
  let line = '';
  let y = 150;
  for (let i = 0; i < words.length; i++) {
    const testLine = line + words[i] + ' ';
    if (ctx.measureText(testLine).width > 610 && i > 0) {
      ctx.fillText(line.trim(), mainLeft, y);
      line = words[i] + ' ';
      y += 46;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), mainLeft, y);

  // Info Boxes
  const boxTop = 270;
  ctx.fillStyle = CARD;
  ctx.fillRect(mainLeft, boxTop, 620, 145);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 2;
  ctx.strokeRect(mainLeft, boxTop, 620, 145);

  ctx.fillStyle = MUTED;
  ctx.font = 'bold 14px monospace';
  ctx.fillText('ATTENDEE', mainLeft + 20, boxTop + 30);
  ctx.fillText('ROLL NO', mainLeft + 340, boxTop + 30);

  ctx.fillStyle = INK;
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText(ticket.name || '', mainLeft + 20, boxTop + 58);
  ctx.fillText(ticket.rollNo || '', mainLeft + 340, boxTop + 58);

  ctx.fillStyle = MUTED;
  ctx.font = 'bold 14px monospace';
  ctx.fillText('DATE & TIME', mainLeft + 20, boxTop + 96);
  ctx.fillText('VENUE CODE', mainLeft + 340, boxTop + 96);

  ctx.fillStyle = INK;
  ctx.font = 'bold 18px monospace';
  ctx.fillText(`${ticket.eventDate} · ${ticket.eventTime}`, mainLeft + 20, boxTop + 122);
  ctx.fillText(ticket.venueCode || ticket.venue, mainLeft + 340, boxTop + 122);

  // Team line or footer note
  ctx.fillStyle = MUTED;
  ctx.font = '15px monospace';
  const footerLine = ticket.teamName
    ? `TEAM: ${ticket.teamName.toUpperCase()}  |  ${ticket.branchYear}`
    : `${ticket.branchYear || 'VANGUARD STUDENT PASS'}  |  ${ticket.email}`;
  ctx.fillText(footerLine, mainLeft, 465);

  // Dashed perforation vertical divider
  const stubX = 820;
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(stubX, 26);
  ctx.lineTo(stubX, height - 38);
  ctx.stroke();
  ctx.restore();

  // Semicircle perforation cutouts top and bottom
  ctx.fillStyle = PAPER;
  ctx.beginPath();
  ctx.arc(stubX, 24, 18, 0, Math.PI, false);
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(stubX, height - 36, 18, Math.PI, 0, false);
  ctx.fill();
  ctx.stroke();

  // QR Code on Right Stub
  const qrMatrix = buildQrMatrix(ticket.ticketId);
  const qrSize = 230;
  const cell = qrSize / 21;
  const qrX = stubX + 60;
  const qrY = 100;

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(qrX - 16, qrY - 16, qrSize + 32, qrSize + 32);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 3;
  ctx.strokeRect(qrX - 16, qrY - 16, qrSize + 32, qrSize + 32);

  ctx.fillStyle = INK;
  qrMatrix.forEach((row, r) => {
    row.forEach((on, c) => {
      if (on) {
        ctx.fillRect(qrX + c * cell, qrY + r * cell, Math.ceil(cell), Math.ceil(cell));
      }
    });
  });

  ctx.fillStyle = INK;
  ctx.font = 'bold 18px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(ticket.ticketId, qrX + qrSize / 2, qrY + qrSize + 48);

  ctx.fillStyle = VERMILION;
  ctx.font = 'bold 14px monospace';
  ctx.fillText('SCAN AT VENUE GATE', qrX + qrSize / 2, qrY + qrSize + 78);

  // Trigger Download
  const link = document.createElement('a');
  link.download = `${ticket.ticketId}-vanguard-pass.png`;
  link.href = canvas.toDataURL('image/png');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
