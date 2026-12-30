import Layout, { APP, StartFree } from '../components/Layout';
import { KINDS, openIn, sections } from '../components/pickListings';
import useFeed from '../components/useFeed';
import { ADVICE } from '../data/fieldAdvice';
import { fieldPages } from '../data/fieldPages';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const dateOf = (closes) => {
  const [year, month, day] = closes.split('-');
  return `${Number(day)} ${MONTHS[month - 1]} ${year}`;
};

const Row = ({ row, n }) => (
  <li style={{ '--n': Math.min(n, 8) }}>
    <a href={APP} className={`row ${row.kind}`}>
      <span className="days"><time dateTime={row.closes}>{dateOf(row.closes)}</time></span>
      <span className="name">{row.title}</span>
      <span className="place">{row.place}</span>
      <span className="kind">{KINDS[row.kind]}</span>
    </a>
  </li>
);

const Field = ({ page }) => {
  const { feed, today } = useFeed();
  const rows = openIn(feed.items, page.field, today);
  return (
    <Layout>
      <div className="page field-top">
        <h1>{page.heading}</h1>
        <p>{page.intro}</p>
        {rows.length > 0 && <p>{`${rows.length} are listed here. The next one, ${rows[0].title}, closes on ${dateOf(rows[0].closes)}.`}</p>}
      </div>
      {sections(rows).map(({ title, rows: open }) => (
        <section className="board field-board" aria-label={title} key={title}>
          <h2>{title}</h2>
          <ol className="rows">{open.map((row, n) => <Row row={row} n={n} key={row.title + row.closes} />)}</ol>
        </section>
      ))}
      {rows.length === 0 && <section className="board"><p className="none">Nothing to show here right now. The app has the full list.</p></section>}
      <div className="page field-end prose">
        <section>
          <h2>Before you apply</h2>
          {ADVICE[page.field].map((text) => <p key={text}>{text}</p>)}
        </section>
        <section>
          <h2>See the rest</h2>
          <p className="page-end">This is part of the list. The rest is in Ensol, which picks the ones that fit you and helps you apply.</p>
          <StartFree />
        </section>
        <section>
          <h2>Other fields</h2>
          <ul className="field-links">{fieldPages.filter((other) => other.listed && other !== page).map((other) => <li key={other.path}><a href={other.path}>{other.heading}</a></li>)}</ul>
        </section>
      </div>
    </Layout>
  );
};

export default Field;
