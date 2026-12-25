import { renderToString } from 'react-dom/server';
import { notFound, routes } from './routes';

export const pages = [
  ...Object.entries(routes).map(([path, route]) => ({ path, file: path === '/' ? 'index.html' : `${path.slice(1)}.html`, ...route })),
  { path: null, file: '404.html', ...notFound },
].map(({ Page, ...page }) => ({ ...page, html: renderToString(<Page />) }));
