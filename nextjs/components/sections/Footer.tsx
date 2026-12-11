import type { CSSProperties } from 'react';

/** footer: rounded panel: brand line, address, three link columns, copyright and the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-panel">
        <div className="ft-shapes" aria-hidden="true">
          <span className="m-shape" data-8b-motion="drift" data-drift="0.3" style={{ '--drift-translate-y-from': "21px", '--drift-translate-y-to': "-21px", '--drift-rotate-from': "-12deg", '--drift-rotate-to': "12deg" } as CSSProperties} />
          <span className="m-shape-2" data-8b-motion="drift" data-drift="-0.3" style={{ '--drift-translate-y-from': "-21px", '--drift-translate-y-to': "21px", '--drift-rotate-from': "12deg", '--drift-rotate-to': "-12deg" } as CSSProperties} />
          <span className="m-shape-3" data-8b-motion="drift" data-drift="0.3" style={{ '--drift-translate-y-from': "21px", '--drift-translate-y-to': "-21px", '--drift-rotate-from': "-12deg", '--drift-rotate-to': "12deg" } as CSSProperties} />
          <span className="m-shape-4" data-8b-motion="drift" data-drift="-0.3" style={{ '--drift-translate-y-from': "-21px", '--drift-translate-y-to': "21px", '--drift-rotate-from': "12deg", '--drift-rotate-to': "-12deg" } as CSSProperties} />
        </div>
        <div className="ft-brand">
          <p className="m-text-3">Burrow Veterinary, a clinic for every animal that lives with you.</p>
          <p className="m-text-4">2140 N Lombard Street<br />Portland, Oregon 97217</p>
        </div>
        <nav className="ft-col" aria-label="Visit">
          <p className="m-text-4">Visit</p>
          {" "}
          <a className="m-link-2" href="#contact">Book a visit</a>
          {" "}
          <a className="m-link-2" href="#doors">The clinic</a>
          {" "}
          <a className="m-link-2" href="#prices">Prices</a>
        </nav>
        <nav className="ft-col" aria-label="Care">
          <p className="m-text-4">Care</p>
          {" "}
          <a className="m-link-2" href="#care">Services</a>
          {" "}
          <a className="m-link-2" href="#team">Our vets</a>
          {" "}
          <a className="m-link-2" href="#faq">Questions</a>
        </nav>
        <div className="ft-col">
          <p className="m-text-4">Talk to us</p>
          {" "}
          <a data-8b-placeholder="phone" className="m-link-2" href="tel:+15030000000">503 000 0000</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link-2" href="mailto:hello@burrow.example">hello@burrow.example</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link-2" href="https://www.instagram.com/">Instagram</a>
        </div>
        <div className="ft-base">
          <p className="m-text-4">© 2026 Burrow Veterinary PC · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
          {" "}
          <a className="m-link-2" href="#contact">Privacy</a>
          {" "}
          <p className="m-text-4">Mon–Fri 8–7, Sat 9–3</p>
        </div>
      </div>
    </footer>
  );
}
