export const FIELDS = {
  software: 'software', data_ai: 'data and AI', product: 'product', project: 'project management', hr: 'HR and people',
  design: 'design', marketing: 'marketing', finance: 'finance', founder: 'startups', research: 'research', healthcare: 'healthcare',
  arts: 'arts',
};
export const KINDS = { speak: 'Speaking', judge: 'Judging', award: 'Award', grant: 'Grant' };
export const ROWS = 6;

/** Every open listing for a field, soonest first. */
export const openIn = (items, field, today) => items
  .filter((i) => i.closes > today && i.fields.includes(field))
  .sort((a, b) => a.closes.localeCompare(b.closes));

/** A field page's listings in sections, leaving out the empty ones. */
export const sections = (rows) => [
  ['Looking for speakers', ['speak']], ['Looking for judges', ['judge']], ['Awards and grants to enter', ['award', 'grant']],
].map(([title, kinds]) => ({ title, rows: rows.filter((row) => kinds.includes(row.kind)) })).filter((section) => section.rows.length);

export const daysLeft = (closes, today) => Math.round((Date.parse(closes) - Date.parse(today)) / 86400000);

/**
 * Up to ROWS open listings for a field, soonest first. Kinds take turns so one cannot fill the board,
 * and across every field, listings from fields not shown yet go first.
 */
export function pick(items, field, today) {
  const open = items.filter((i) => i.closes > today && (field === 'any' || i.fields.includes(field)));
  const queues = Object.keys(KINDS).map((kind) => open.filter((i) => i.kind === kind));
  const picked = [];
  const seen = new Set();
  const next = (queue) => {
    const fresh = field === 'any' ? queue.findIndex((i) => !i.fields.some((f) => seen.has(f))) : 0;
    const [row] = queue.splice(Math.max(fresh, 0), 1);
    row.fields.forEach((f) => seen.add(f));
    return row;
  };
  while (picked.length < ROWS && queues.some((q) => q.length)) {
    for (const queue of queues) if (queue.length && picked.length < ROWS) picked.push(next(queue));
  }
  return picked.sort((a, b) => a.closes.localeCompare(b.closes));
}
