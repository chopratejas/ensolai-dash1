const Questions = ({ items }) => (
  <div className="questions">
    {items.map(({ q, a }) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
  </div>
);

export default Questions;
