import { fieldPages } from '../data/fieldPages';

export const APP = 'https://app.ensol.ai';
export const FIRMS_APP = `${APP}/firm/new`;

const Logo = () => (
  <a className="logo" href="/" aria-label="Ensol home">
    <svg viewBox="16 10 70 80" aria-hidden="true"><path d="M16 10h70v18H34v44h52v18H16z" fill="currentColor" /><circle cx="62" cy="50" r="13" fill="#f2a900" /></svg>
    Ensol
  </a>
);

export const StartFree = ({ children = 'Start free for 7 days', href = APP }) => <a className="button" href={href}>{children}</a>;

const Layout = ({ children, start = APP }) => (
  <>
    <a className="skip" href="#main">Skip to content</a>
    <header className="top">
      <Logo />
      <nav aria-label="Main">
        <a href="/#how">How it helps</a>
        <a href="/#visa">For visas</a>
        <a href="/for-firms">For firms</a>
        <a href="/#pricing">Pricing</a>
        <a href="/faq">FAQ</a>
      </nav>
      <div className="top-actions">
        <a className="login" href={APP}>Log in</a>
        <StartFree href={start}>Start free</StartFree>
      </div>
    </header>
    <main id="main">{children}</main>
    <footer className="foot">
      <div><Logo /><p>Find where to speak, judge, publish and enter. Then get help applying.</p></div>
      <nav aria-label="Footer">
        <a href="/#pricing">Pricing</a>
        <a href="/for-firms">For lawyers, coaches and consultants</a>
        <a href="/faq">FAQ</a>
        <a href="/contact">Contact</a>
        <a href="/privacy-policy">Privacy</a>
        <a href="/terms-of-service">Terms</a>
      </nav>
      <nav className="foot-fields" aria-label="Open calls by field">
        {fieldPages.filter((page) => page.listed).map(({ path, name }) => <a key={path} href={path}>{name}</a>)}
      </nav>
      <p className="legal-line">© 2026 GoEB1 L.L.C. Ensol is not a law firm and does not give legal advice.</p>
    </footer>
  </>
);

export default Layout;
