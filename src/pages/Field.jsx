import Layout, { APP, StartFree } from '../components/Layout';
import { KINDS, openIn } from '../components/pickListings';
import useFeed from '../components/useFeed';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const Field = ({ page }) => {
  const { feed, today } = useFeed();
  const rows = openIn(feed.items, page.field, today);
  return (
    <Layout>
      <div className="page field-top">
        <h1>{page.heading}</h1>
        <p>{page.intro}</p>
      </div>
      <section className="board" aria-label="Open now">
        <ol className="rows">
          {rows.map((row, n) => {
            const [year, month, day] = row.closes.split('-');
            return (
              <li key={row.title + row.closes} style={{ '--n': Math.min(n, 8) }}>
                <a href={APP} className={`row ${row.kind}`}>
                  <span className="days"><time dateTime={row.closes}>{Number(day)} {MONTHS[month - 1]} {year}</time></span>
                  <span className="name">{row.title}</span>
                  <span className="place">{row.place}</span>
                  <span className="kind">{KINDS[row.kind]}</span>
                </a>
              </li>
            );
          })}
        </ol>
        {rows.length === 0 && <p className="none">Nothing to show here right now. The app has the full list.</p>}
      </section>
      <div className="page field-end">
        <p className="page-end">This is part of the list. The rest is in Ensol, which picks the ones that fit you and helps you apply.</p>
        <StartFree />
      </div>
    </Layout>
  );
};

export default Field;
