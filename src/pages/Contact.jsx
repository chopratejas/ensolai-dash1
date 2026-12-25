import emailjs from '@emailjs/browser';
import { useState } from 'react';
import Layout from '../components/Layout';

// Public identifiers: EmailJS expects them in the browser.
const EMAILJS = { service: 'service_lk4zaae', template: 'template_2ig2p4p', key: 'IDuXYg4k1I2SkGm33' };
const INBOX = 'goeb1app@gmail.com';

const Contact = () => {
  const [state, setState] = useState('ready');
  const send = async (event) => {
    event.preventDefault();
    const { name, email, message } = Object.fromEntries(new FormData(event.currentTarget));
    setState('sending');
    try {
      await emailjs.send(EMAILJS.service, EMAILJS.template, {
        from_name: name, from_email: email, to_email: INBOX,
        message: `Message from: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      }, EMAILJS.key);
      setState('sent');
    } catch (error) {
      console.error('Contact form failed:', error);
      setState('failed');
    }
  };
  return (
    <Layout>
      <div className="page">
        <h1>Send us a message</h1>
        <p>Or write to <a href={`mailto:${INBOX}`}>{INBOX}</a>.</p>
        {state === 'sent' ? <p className="form-note" role="status">Thanks, your message is on its way to us.</p> : (
          <form className="contact" method="post" onSubmit={send}>
            <label>Name<input name="name" autoComplete="name" required /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required /></label>
            <label>Message<textarea name="message" rows={6} required /></label>
            <button className="button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message'}</button>
            {state === 'failed' && <p className="form-note" role="alert">That didn’t go through. Please email us at the address above.</p>}
          </form>
        )}
      </div>
    </Layout>
  );
};

export default Contact;
