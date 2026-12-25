import { useState } from 'react';

const Waitlist = () => {
  const [state, setState] = useState('ready');
  const send = async (event) => {
    event.preventDefault();
    const body = new URLSearchParams(new FormData(event.currentTarget));
    setState('sending');
    try {
      const reply = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body });
      setState(reply.ok ? 'sent' : 'failed');
    } catch {
      setState('failed');
    }
  };
  if (state === 'sent') return <p className="form-note" role="status">You’re on the list. We’ll email you when a place opens.</p>;
  return (
    <form className="waitlist" method="post" onSubmit={send}>
      <input type="hidden" name="form-name" value="waitlist" />
      <input name="bot-field" className="trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label>Name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <button className="button quiet" disabled={state === 'sending'}>{state === 'sending' ? 'Joining…' : 'Join the waitlist'}</button>
      {state === 'failed' && <p className="form-note" role="alert">That didn’t go through. Please try again, or use the contact page.</p>}
    </form>
  );
};

export default Waitlist;
