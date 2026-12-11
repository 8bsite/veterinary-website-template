/** faq: questions and answers (native <details>) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq">
      <div className="wrap fq-grid">
        <div className="fq-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Before you come in.</h2>
          <p className="m-text">Anything else, call <a data-8b-placeholder="phone" className="m-link" href="tel:+15030000000">503 000 0000</a> or write to <a data-8b-placeholder="email" className="m-link" href="mailto:hello@burrow.example">hello@burrow.example</a>.</p>
        </div>
        <div className="fq-list" data-8b-items=":scope > details">
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Do you see emergencies?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">We see sick animals the same day if you call before 10 am. At night and on Sundays we send you to the city's 24-hour emergency hospital and phone ahead with your animal's history.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Can I stay in the room?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">For every exam, yes. Most animals are calmer with you there. For X-rays and surgery we take them through, and bring them back as soon as they are awake.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Do you take pet insurance?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">We work with every insurer. You pay us on the day and we fill in the claim form before you leave.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">What should I bring the first time?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Old records if you have them, the name of the food and any medicines, and something that smells of home: a towel, a toy, a sock.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">My cat hates the carrier.</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">Leave it open in the living room for a week with a towel inside, and cover it on the drive. Our cat-side nurses lift the lid off rather than pulling anyone out.</p>
          </details>
          <details className="fq-item">
            <summary>
              <span className="m-text-3">Can I pay over time?</span>
              <span className="m-shape-6 fq-sign" aria-hidden="true" />
            </summary>
            <p className="m-text">For bills over $500 you can pay in three monthly parts with no interest. Ask at the desk or mention it when you get your estimate.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
