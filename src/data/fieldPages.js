import saved from './listings.json';
import { FIELDS, openIn } from '../components/pickListings';

// Fewer than this looks broken, so the page stays reachable but is not linked or offered to search engines.
const ENOUGH = 3;

const COPY = {
  software: ['Software conferences and hackathons with open calls', 'Tech conferences looking for speakers and hackathons you could judge, with the date each one closes.'],
  data_ai: ['AI and data conferences with open calls', 'AI, machine learning and data events looking for speakers and judges, with the date each one closes.'],
  product: ['Product conferences looking for speakers', 'Product management events and awards that are open now, with the date each one closes.'],
  project: ['Project management conferences looking for speakers', 'Project, program and agile events that are open now, with the date each one closes.'],
  hr: ['HR conferences and awards with open calls', 'HR, recruiting and learning events and awards that are open now, with the date each one closes.'],
  design: ['Design conferences looking for speakers', 'Design and user experience events and awards that are open now, with the date each one closes.'],
  marketing: ['Marketing conferences looking for speakers', 'Marketing and communications events and awards that are open now, with the date each one closes.'],
  finance: ['Finance conferences looking for speakers', 'Finance, accounting and fintech events and awards that are open now, with the date each one closes.'],
  founder: ['Startup events, awards and grants open now', 'Events, awards and grants for founders that are open now, with the date each one closes.'],
  research: ['Academic conferences and grants open now', 'Research events and grants that are open now, with the date each one closes.'],
  healthcare: ['Healthcare conferences, awards and grants open now', 'Healthcare and medical events, awards and grants that are open now, with the date each one closes.'],
  arts: ['Arts conferences and awards with open calls', 'Film, music, museum and other arts events and awards that are open now, with the date each one closes.'],
};

const nameOf = (field) => FIELDS[field][0].toUpperCase() + FIELDS[field].slice(1);

export const fieldPages = Object.entries(COPY).map(([field, [heading, intro]]) => ({
  field, heading, intro, name: nameOf(field),
  path: `/open-calls/${field.replace('_', '-')}`,
  listed: openIn(saved.items, field, saved.day).length >= ENOUGH,
}));
