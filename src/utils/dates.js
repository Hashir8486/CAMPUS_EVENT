/**
 * Date utilities that keep all mock campus event dates relative to the user's current local date
 * so "Happening Now", "This Week", "Coming Up", and the Calendar never go stale.
 */

export function offsetDateStr(daysOffset = 0) {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() + daysOffset);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getTodayStr() {
  return offsetDateStr(0);
}

export function parseLocalDate(dateStr) {
  if (!dateStr) return new Date();
  const [y, m, d] = dateStr.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}

export function formatShortDate(dateStr) {
  const d = parseLocalDate(dateStr);
  const month = d.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = String(d.getDate()).padStart(2, '0');
  return `${month} ${day}`;
}

export function formatEditorialDate(dateStr) {
  const d = parseLocalDate(dateStr);
  return d.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).toUpperCase();
}

export function getDaysDiffFromToday(dateStr) {
  const target = parseLocalDate(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

export function isPastDate(dateStr) {
  return getDaysDiffFromToday(dateStr) < 0;
}

export function isToday(dateStr) {
  return getDaysDiffFromToday(dateStr) === 0;
}

export function isThisWeek(dateStr) {
  const diff = getDaysDiffFromToday(dateStr);
  return diff >= 0 && diff <= 7;
}
