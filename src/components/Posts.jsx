import { useState } from 'react';

const DRAFTS = {
  LinkedIn: ['Our launch slipped three weeks.', 'I told sales on day one instead of hiding it. They moved two demos.', 'We didn’t lose a deal.'],
  X: ['Our launch slipped three weeks. I told sales on day one. They moved two demos. No deal lost.'],
};

const Posts = () => {
  const [network, setNetwork] = useState('LinkedIn');
  return (
    <div className="posts">
      <figure className="note">
        <figcaption>What you type</figcaption>
        <p>launch slipped 3 weeks. told sales day 1 instead of hiding it. they moved 2 demos. no deal lost</p>
      </figure>
      <figure className="draft">
        <figcaption>
          What you get, for
          <span className="switch">
            {Object.keys(DRAFTS).map((name) => (
              <button key={name} type="button" aria-pressed={network === name} onClick={() => setNetwork(name)}>{name}</button>
            ))}
          </span>
        </figcaption>
        <div key={network} className="draft-text">{DRAFTS[network].map((line) => <p key={line}>{line}</p>)}</div>
      </figure>
    </div>
  );
};

export default Posts;
