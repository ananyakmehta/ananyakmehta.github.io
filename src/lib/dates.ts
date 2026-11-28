const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

// "2025-08" -> "August 2025". Split by hand rather than via `new Date()`, which reads
// a bare year-month as UTC and can render the previous month in western time zones.
function formatMonth(value: string): string {
  const [year, month] = value.split('-');
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

// A project with no end date is ongoing.
export function formatDateRange(start: string, end?: string): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`;
}

// The card's compact form: "Jan – Sep 2026", "Nov 2025 – Present".
export function formatShortDateRange(start: string, end?: string): string {
  const short = (value: string) => `${MONTHS[Number(value.slice(5)) - 1].slice(0, 3)}`;
  const year = (value: string) => value.slice(0, 4);
  if (!end) return `${short(start)} ${year(start)} – Present`;
  const from = year(start) === year(end) ? short(start) : `${short(start)} ${year(start)}`;
  return `${from} – ${short(end)} ${year(end)}`;
}
