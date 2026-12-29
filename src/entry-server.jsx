import { renderToString } from 'react-dom/server';
import { fieldPages } from './data/fieldPages';
import saved from './data/listings.json';
import { questions } from './data/questions';
import { notFound, routes } from './routes';

export { questions };
export const listings = saved;
export const fields = fieldPages.filter((page) => page.listed);

export const pages = [
  ...Object.entries(routes).map(([path, route]) => ({ path, file: path === '/' ? 'index.html' : `${path.slice(1)}.html`, ...route })),
  { path: null, file: '404.html', ...notFound },
].map(({ Page, ...page }) => ({ ...page, html: renderToString(<Page />) }));
