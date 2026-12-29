/** How long ago a YYYY-MM-DD date was: today, days, then weeks, months and years. */
export function ago(date: string, now = new Date()) {
  const [y, m, d] = date.split('-').map(Number);
  const days = Math.round((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(y, m - 1, d)) / 86400000);
  const say = (n: number, unit: string) => `${n} ${unit}${n === 1 ? '' : 's'} ago`;
  if (days <= 0) return 'today';
  if (days < 7) return say(days, 'day');
  if (days < 28) return say(Math.floor(days / 7), 'week');
  if (days < 365) return say(Math.max(1, Math.floor(days / 30.44)), 'month');
  return say(Math.floor(days / 365), 'year');
}
