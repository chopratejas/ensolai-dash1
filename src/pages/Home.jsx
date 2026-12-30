import Board from '../components/Board';
import Film from '../components/Film';
import Layout, { APP, StartFree } from '../components/Layout';
import Posts from '../components/Posts';
import Questions from '../components/Questions';
import Waitlist from '../components/Waitlist';
import { questions } from '../data/questions';

const EVIDENCE = [
  ['judge', 'Judge a hackathon or an award', 'Judging the work of others'],
  ['publish', 'Review papers for a journal', 'Judging the work of others'],
  ['publish', 'Publish an article in your field', 'Scholarly articles'],
  ['press', 'Get covered in the press', 'Published material about you'],
  ['award', 'Win a recognized award', 'Nationally or internationally recognized prizes'],
  ['speak', 'Speak at a conference', 'Not one of the ten by itself, but it can support your case'],
];

const Home = () => (
  <Layout>
    <section className="hero">
      <h1>Get known for the work you do.</h1>
      <div>
        <p>Ensol finds the conferences, hackathons, journals and awards that want people like you, then helps you apply.</p>
        <StartFree />
        <span className="aside">No card needed</span>
      </div>
    </section>

    <Board />

    <Film />

    <section className="how" id="how">
      <h2>Finding it is half the job. Ensol helps with the other half.</h2>
      <div className="pair">
        <article>
          <h3>Offer to judge, in your own words</h3>
          <p>Ensol drafts a note to the organizer from your profile. You check it and send it.</p>
          <figure className="mail">
            <figcaption>Example</figcaption>
            <dl><dt>To</dt><dd>Spring Hacks organizers</dd><dt>Subject</dt><dd>Judging at Spring Hacks</dd></dl>
            <p>Hi, I’m Maya, a product manager. I’ve spent six years building payment apps.</p>
            <p>I’d like to help judge Spring Hacks. I can score product thinking and live demos, and I’m free both days.</p>
          </figure>
        </article>
        <article>
          <h3>Turn what you know into a talk</h3>
          <p>Get a proposal shaped for one event, not the same abstract sent to twenty.</p>
          <figure className="talk">
            <figcaption>Example</figcaption>
            <p className="talk-title">What we cut to ship on time</p>
            <p>Three features we dropped, how we chose them, and which one customers actually asked for later.</p>
            <p className="talk-meta">30 minutes, for product teams</p>
          </figure>
        </article>
      </div>
    </section>

    <section className="write">
      <div>
        <h2>Posts that sound like you, not like AI.</h2>
        <p>Jot down what happened. Ensol writes it up in your style, using only the facts you gave it. Edit it, copy it, post it.</p>
      </div>
      <Posts />
    </section>

    <section className="visa" id="visa">
      <div>
        <h2>Working toward an EB-1A or O-1?</h2>
        <p>The same work that builds your name can become evidence. Ensol shows which EB-1A criterion each activity may support, and keeps a record as you go.</p>
        <p className="fine">Ensol isn’t a law firm. Whether something counts depends on your case, so check with an immigration lawyer.</p>
      </div>
      <table>
        <thead><tr><th scope="col">What you do</th><th scope="col">What it may support</th></tr></thead>
        <tbody>{EVIDENCE.map(([kind, what, criterion]) => <tr key={what}><th scope="row" className={kind}>{what}</th><td>{criterion}</td></tr>)}</tbody>
      </table>
    </section>

    <section className="pricing" id="pricing">
      <div className="plan">
        <h2>Everything for $49 a month</h2>
        <p>Start with seven days free. No card needed, and you can cancel at any time.</p>
        <ul>
          <li>Every open listing, updated daily and matched to your field</li>
          <li>Drafts for applications, talk proposals and posts</li>
          <li>Journals, media requests, awards and grants</li>
          <li>A record of what you’ve done, sorted by visa criterion if you need it</li>
        </ul>
        <StartFree />
      </div>
      <div className="elite">
        <h3>Elite, $199 a month</h3>
        <p>For your EB-1A, O-1 or EB-2 NIW. Adds a 30-minute call every month, a 90-day plan, notes on two pitches or applications a month, and a monthly check of your evidence. Places are limited.</p>
        <Waitlist />
      </div>
    </section>

    <section className="helpers">
      <h2>Do you help other people with this?</h2>
      <div>
        <p>Lawyers, coaches and consultants can follow all their clients in one place: who is ready, who has gone quiet, and what each one still needs.</p>
        <a className="button quiet" href="/for-firms">See Ensol for firms</a>
      </div>
    </section>

    <section className="ask">
      <h2>Good to know</h2>
      <div><Questions items={questions.slice(1, 7)} /><a href="/faq">All questions</a></div>
    </section>

    <section className="last">
      <h2>Someone is looking for a speaker like you.</h2>
      <a className="button light" href={APP}>See what’s open</a>
    </section>
  </Layout>
);

export default Home;
