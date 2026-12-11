'use client';

import { useState, type FormEvent } from 'react';

/**
 * The visit request form. It only checks the fields and shows a thank-you line: nothing is sent anywhere yet.
 * To receive requests, post the form data to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Your name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Phone</span>
        <input className="m-field__input" name="phone" type="tel" autoComplete="tel" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Animal's name</span>
        <input className="m-field__input" name="pet" type="text" />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Species</span>
        <select className="m-field__input" name="species">
          <option>Dog</option>
          <option>Cat</option>
          <option>Rabbit or small mammal</option>
          <option>Bird</option>
          <option>Reptile</option>
        </select>
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">What's going on?</span>
        <textarea className="m-field__input" name="reason" rows={3} />
      </label>
      {" "}
      <p className="m-text-4">We reply within two hours while we are open.</p>
      {" "}
      <button className="m-btn-3" type="submit">
        <span className="m-btn__label">Ask for a visit</span>
      </button>
      {" "}
      <p className="ct-status m-text" role="status" hidden={!sent}>Thank you. We will call you back within two hours while we are open.</p>
    </form>
  );
}
