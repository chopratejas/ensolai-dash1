import Layout from './Layout';

export const Bullets = ({ items }) => <ul>{items.map((item, n) => <li key={n}>{item}</li>)}</ul>;

const LegalPage = ({ title, lastUpdated, intro, sections }) => (
  <Layout>
    <article className="page prose">
      <h1>{title}</h1>
      <p className="updated">Last updated {lastUpdated}</p>
      <p>{intro}</p>
      {sections.map((section) => <section key={section.title}><h2>{section.title}</h2>{section.body}</section>)}
    </article>
  </Layout>
);

export default LegalPage;
