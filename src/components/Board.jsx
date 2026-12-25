import { useEffect, useState } from 'react';
import saved from '../data/listings.json';
import { FIELDS, KINDS, daysLeft, pick } from './pickListings';
import { APP } from './Layout';

const Board = () => {
  const [feed, setFeed] = useState(saved);
  // Starts on the day of the saved copy so the first render matches the built HTML.
  const [today, setToday] = useState(saved.day);
  const [field, setField] = useState('any');

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    fetch(`${APP}/api/open-opportunities`)
      .then((reply) => (reply.ok ? reply.json() : Promise.reject(new Error(`status ${reply.status}`))))
      .then((fresh) => fresh.items.length && setFeed(fresh))
      .catch((error) => console.warn('Showing the saved listings:', error.message));
  }, []);

  const rows = pick(feed.items, field, today);
  // A field with one or two listings would look broken, so it waits until there are more.
  const fields = Object.entries(FIELDS).filter(([value]) => pick(feed.items, value, today).length >= 3);
  const { speak, judge, award } = feed.counts;
  return (
    <section className="board" aria-labelledby="board-title">
      <div className="board-head">
        <h2 id="board-title">
          <label htmlFor="field">Open now in</label>{' '}
          <span className="picker">
            <select id="field" value={field} onChange={(e) => setField(e.target.value)}>
              <option value="any">every field</option>
              {fields.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
            </select>
          </span>
        </h2>
        <ul className="counts">
          <li><b>{speak}</b> calls for speakers</li>
          <li><b>{judge}</b> hackathons</li>
          <li><b>{award}</b> awards and grants</li>
        </ul>
      </div>
      <ol className="rows" key={field} aria-live="polite">
        {rows.map((row, n) => {
          const days = daysLeft(row.closes, today);
          return (
            <li key={row.title + row.closes} style={{ '--n': n }}>
              <a href={APP} className={`row ${row.kind}`}>
                <span className="days"><b>{days}</b> {days === 1 ? 'day left' : 'days left'}</span>
                <span className="name">{row.title}</span>
                <span className="place">{row.place}</span>
                <span className="kind">{KINDS[row.kind]}</span>
              </a>
            </li>
          );
        })}
      </ol>
      {rows.length === 0 && <p className="none">Nothing to show here right now. The app has the full list.</p>}
      <a className="board-more" href={APP}>See everything that is open</a>
    </section>
  );
};

export default Board;
