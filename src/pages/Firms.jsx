import Layout, { FIRMS_APP, StartFree } from '../components/Layout';
import Questions from '../components/Questions';
import { firmQuestions } from '../data/questions';

const CLIENTS = [
  ['Ananya Rao', 72, 5, 2],
  ['Daniel Osei', 55, 6, 2],
  ['Mei Tanaka', 81, 5, 3],
  ['Priya Nair', 34, 1, 0, 'Nothing new in 36 days'],
];
const PRICES = [['5 client spots', '$195 a month'], ['10 client spots', '$390 a month'], ['15 client spots', '$585 a month']];

const Firms = () => (
  <Layout start={FIRMS_APP}>
    <section className="hero">
      <h1>We find the openings. You&nbsp;run the&nbsp;cases.</h1>
      <div>
        <p>For lawyers, coaches and consultants. Ensol finds places for your clients to speak, judge, publish and win awards, and shows you how each one is doing.</p>
        <StartFree href={FIRMS_APP}>Start free with 3 clients</StartFree>
        <span className="aside">No card needed</span>
      </div>
    </section>

    <section className="desk" aria-label="Example of the client list">
      <figure>
        <figcaption>Example clients</figcaption>
        <p className="desk-title">1 of 4 needs a nudge</p>
        <table>
          <thead><tr><th scope="col">Client</th><th scope="col">Readiness</th><th scope="col">Applied</th><th scope="col">Said yes</th></tr></thead>
          <tbody>
            {CLIENTS.map(([name, score, sent, yes, quiet]) => (
              <tr key={name}>
                <th scope="row">{name}{quiet && <span>{quiet}</span>}</th>
                <td><b>{score}</b><i aria-hidden="true"><i style={{ width: `${score}%` }} /></i></td>
                <td>{sent}</td>
                <td>{yes}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </figure>
    </section>

    <section className="how">
      <h2>You see what your work needs first.</h2>
      <div className="trio">
        <article><h3>Lawyers</h3><p>Who has enough evidence, and what is missing? Clients are grouped by readiness score for an EB-1A, O-1 or EB-2 NIW, with the criteria each one still lacks.</p></article>
        <article><h3>Coaches</h3><p>Who is moving, and who has gone quiet? See what each client applied to and finished in the last 30 days, and who needs a call.</p></article>
        <article><h3>Consultants</h3><p>What did you get for this client? Every application and every yes is on a one-page report you can print.</p></article>
      </div>
    </section>

    <section className="write modes">
      <h2>Choose how each client works with you.</h2>
      <div className="trio two">
        <article><h3>They use Ensol</h3><p>Enter a name and email. We invite them, they sign in and apply, and you follow along. They see what you can see before they agree.</p></article>
        <article><h3>You do it for them</h3><p>With their agreement, add their résumé and work on their profile yourself. They never have to sign in, and can take it over later.</p></article>
      </div>
    </section>

    <section className="how">
      <h2>Bring your own openings too.</h2>
      <p className="lead">Know an organizer who needs a judge? Add it, choose which clients see it, and find out who applied and who got a yes.</p>
    </section>

    <section className="pricing" id="pricing">
      <div className="plan">
        <h2>You pay for your clients</h2>
        <p>$39 a month for each client, in groups of 5, with everything included. When a client finishes, someone new can take their spot at no extra cost.</p>
        <table>
          <tbody>{PRICES.map(([places, price]) => <tr key={places}><th scope="row">{places}</th><td>{price}</td></tr>)}</tbody>
        </table>
        <p className="fine">When you pay, your clients never see a bill. The first 7 days are free with up to 3 clients, and no card is needed.</p>
        <StartFree href={FIRMS_APP}>Start free with 3 clients</StartFree>
      </div>
      <div className="elite">
        <h3>Or your clients pay</h3>
        <p>Your dashboard is free. Each client gets 7 days free, then pays $49 a month. You can change who pays later.</p>
        <a className="button quiet" href={FIRMS_APP}>Set it up</a>
      </div>
    </section>

    <section className="ask">
      <h2>Good to know</h2>
      <div><Questions items={firmQuestions} /><a href="/contact">Ask us something else</a></div>
    </section>

    <section className="last">
      <h2>Start with three clients.</h2>
      <a className="button light" href={FIRMS_APP}>Try it free for 7 days</a>
    </section>
  </Layout>
);

export default Firms;
