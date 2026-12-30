import Contact from './pages/Contact';
import { fieldPages } from './data/fieldPages';
import Faq from './pages/Faq';
import Field from './pages/Field';
import Firms from './pages/Firms';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

export const routes = {
  '/': {
    Page: Home, title: 'Ensol: get known for the work you do',
    description: 'Find conferences to speak at, hackathons to judge, journals to review for and awards to enter, and get help applying. Free for 7 days.',
  },
  '/faq': { Page: Faq, title: 'Questions and answers | Ensol', description: 'How Ensol works, what it costs and what it can and cannot do for a visa case.' },
  '/for-firms': {
    Page: Firms, title: 'For lawyers, coaches and consultants | Ensol',
    description: 'Find speaking, judging, publishing and award opportunities for all your clients, and see how each one is doing. Free for 7 days with 3 clients.',
  },
  '/contact': { Page: Contact, title: 'Contact | Ensol', description: 'Send the Ensol team a message.' },
  '/privacy-policy': { Page: PrivacyPolicy, title: 'Privacy policy | Ensol', description: 'What Ensol collects and how it is used.' },
  '/terms-of-service': { Page: TermsOfService, title: 'Terms of service | Ensol', description: 'The terms for using Ensol.' },
  ...Object.fromEntries(fieldPages.map((page) => [page.path, {
    Page: () => <Field page={page} />, title: `${page.heading} | Ensol`, description: page.intro, hidden: !page.listed,
  }])),
};

export const notFound = { Page: NotFound, title: 'Page not found | Ensol', description: 'This page does not exist.' };

export const routeFor = (path) => routes[path.replace(/(\/index)?(\.html|\/)$/, '') || '/'] || notFound;
