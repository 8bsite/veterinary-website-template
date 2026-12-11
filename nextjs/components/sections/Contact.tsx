import ContactForm from '@/components/ui/ContactForm';

/** contact: coral arch panel: address, phone, email, hours, photo and a visit request form (animation: scene:contact-arch) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact">
      <div className="ct-panel">
        <div className="ct-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Come in.</h2>
          <p className="m-text">Ask for a visit below, call, or text us from the car park. New patients are welcome on both sides of the building.</p>
        </div>
        <div className="ct-grid">
          <div className="ct-info">
            <div className="ct-photo" data-8b-motion="reshape" data-8b-enter="86%" data-from="arch">
              <img src="https://images.unsplash.com/photo-1759987383760-327efaf5522a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dmV0ZXJpbmFyeSUyMGNsaW5pYyUyMHJlY2VwdGlvbiUyMHdhaXRpbmclMjByb29tfGVufDF8MHx8fDE3OTEzOTgxMTJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=550&q=60" width="1600" height="1060" alt="A bright, empty waiting room with chairs along the wall and sunlight from a tall window" loading="lazy" />
            </div>
            <dl className="ct-facts">
              <div className="ct-fact">
                <dt>Address</dt>
                <dd>
                  <a data-8b-placeholder="map" className="m-link" href="https://maps.google.com/?q=2140+N+Lombard+St+Portland+OR+97217">2140 N Lombard Street, Portland, OR 97217</a>
                </dd>
              </div>
              <div className="ct-fact">
                <dt>Phone</dt>
                <dd><a data-8b-placeholder="phone" className="m-link" href="tel:+15030000000">503 000 0000</a>, texts welcome</dd>
              </div>
              <div className="ct-fact">
                <dt>Email</dt>
                <dd>
                  <a data-8b-placeholder="email" className="m-link" href="mailto:hello@burrow.example">hello@burrow.example</a>
                </dd>
              </div>
              <div className="ct-fact">
                <dt>Hours</dt>
                <dd className="ct-hours">
                  <span>Monday–Friday</span>
                  <span>8 am – 7 pm</span>
                  <span>Saturday</span>
                  <span>9 am – 3 pm</span>
                  <span>Sunday</span>
                  <span>Closed</span>
                </dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
