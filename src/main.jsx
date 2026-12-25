import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/bricolage-grotesque/opsz.css';
import '@fontsource-variable/hanken-grotesk';
import './index.css';
import { routeFor } from './routes';

const { Page } = routeFor(window.location.pathname);
const root = document.getElementById('root');
// The built pages already hold their HTML; `npm run dev` serves an empty one.
if (root.firstElementChild) hydrateRoot(root, <Page />);
else createRoot(root).render(<Page />);
