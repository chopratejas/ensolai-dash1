import { useEffect, useState } from 'react';
import saved from '../data/listings.json';
import { APP } from './Layout';

/** The open listings and today's date: the saved copy first, so the first render matches the built HTML, then the app's newest. */
export default function useFeed() {
  const [feed, setFeed] = useState(saved);
  const [today, setToday] = useState(saved.day);

  useEffect(() => {
    setToday(new Date().toISOString().slice(0, 10));
    fetch(`${APP}/api/open-opportunities`)
      .then((reply) => (reply.ok ? reply.json() : Promise.reject(new Error(`status ${reply.status}`))))
      .then((fresh) => fresh.items.length && setFeed(fresh))
      .catch((error) => console.warn('Showing the saved listings:', error.message));
  }, []);

  return { feed, today };
}
