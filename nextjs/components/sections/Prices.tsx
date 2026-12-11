import type { CSSProperties } from 'react';

/** prices: dark band: price list (service, what is included, price) and a note on estimates */
export default function Prices() {
  return (
    <section id="prices" data-8b-section="prices">
      <div className="wrap pr-grid">
        <div className="pr-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Prices you see before we start.</h2>
          <p className="m-text">This year's prices for what we do most. For anything else you get a written estimate before we begin.</p>
          <aside className="pr-note">
            <span className="m-shape-6" aria-hidden="true" />
            <p className="m-text">Every estimate has a low and a high number. If the bill would pass the high one, we stop and call you first.</p>
          </aside>
          {" "}
          <span className="m-shape-2 pr-accent pr-accent--a" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "70px", '--drift-translate-y-to': "-70px", '--drift-rotate-from': "-40deg", '--drift-rotate-to': "40deg" } as CSSProperties} />
          {" "}
          <span className="m-shape-4 pr-accent pr-accent--b" data-8b-motion="drift" data-drift="-1" aria-hidden="true" style={{ '--drift-translate-y-from': "-70px", '--drift-translate-y-to': "70px", '--drift-rotate-from': "40deg", '--drift-rotate-to': "-40deg" } as CSSProperties} />
        </div>
        <dl className="pr-ledger m-surface" data-8b-items=":scope > div">
          <div className="pr-row">
            <dt className="m-text-3">Check-up, 30 minutes</dt>
            <dd className="m-text-4">Exam, weight and written notes</dd>
            <dd className="pr-price">$78</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Same-day sick visit</dt>
            <dd className="m-text-4">Exam and a written plan before any tests</dd>
            <dd className="pr-price">$92</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Rabbit, bird or reptile exam</dt>
            <dd className="m-text-4">Forty minutes in the warm room</dd>
            <dd className="pr-price">$86</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Vaccine</dt>
            <dd className="m-text-4">Each, given during a check-up</dd>
            <dd className="pr-price">$32</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Microchip</dt>
            <dd className="m-text-4">Lifetime registration included</dd>
            <dd className="pr-price">$55</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Dental cleaning</dt>
            <dd className="m-text-4">Anaesthesia, X-rays and polish; extractions extra</dd>
            <dd className="pr-price"><small>from</small> $420</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Cat spay or neuter</dt>
            <dd className="m-text-4">Pain relief and a recheck included</dd>
            <dd className="pr-price"><small>from</small> $310</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Dog spay or neuter</dt>
            <dd className="m-text-4">Pain relief and a recheck included</dd>
            <dd className="pr-price"><small>from</small> $420</dd>
          </div>
          <div className="pr-row">
            <dt className="m-text-3">Nail trim</dt>
            <dd className="m-text-4">Any time we are open, no appointment</dd>
            <dd className="pr-price">$18</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
