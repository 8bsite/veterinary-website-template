import LoopSection from '@/components/ui/LoopSection';

/** opening: first screen: headline, two buttons, wide photo and floating shapes; second screen: four numbered steps of a visit on a coral arch (animation: scene:opening-door) */
export default function Opening() {
  return (
    <LoopSection id="opening" data-8b-section="opening">
      <div className="op-first">
        <div className="op-intro">
          <h1 className="m-text-2 op-title"><span className="op-title__line">Calm, thorough, kind.</span> <span className="op-title__line">Vet care for every animal.</span></h1>
          <p className="m-text op-lede">A neighbourhood clinic on North Lombard Street for dogs, cats, rabbits, birds and reptiles. Open six days, with same-day sick visits.</p>
          <div className="op-actions">
            <a className="m-btn" href="#contact">
              <span className="m-btn__label">Book a visit</span>
            </a>
            {" "}
            <a data-8b-placeholder="phone" className="m-btn-2" href="tel:+15030000000">
              <span className="m-btn__label">Call 503 000 0000</span>
            </a>
          </div>
        </div>
        <div className="op-shapes" aria-hidden="true">
          <span className="op-shape op-shape--arch">
            <i />
          </span>
          {" "}
          <span className="op-shape op-shape--circle">
            <i />
          </span>
          {" "}
          <span className="op-shape op-shape--plus">
            <i className="m-shape-6" />
          </span>
          {" "}
          <span className="op-shape op-shape--diamond">
            <i className="m-shape-5" />
          </span>
          {" "}
          <span className="op-shape op-shape--square">
            <i className="m-shape-3" />
          </span>
        </div>
        <figure className="op-photo">
          <div className="op-photo__in">
            <img srcSet="https://images.unsplash.com/photo-1725409796872-8b41e8eca929?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmV0ZXJpbmFyaWFuJTIwY2F0JTIwZXhhbWluYXRpb258ZW58MXwwfHx8MTc5MTM5ODA3MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=780&q=60 780w, https://images.unsplash.com/photo-1725409796872-8b41e8eca929?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmV0ZXJpbmFyaWFuJTIwY2F0JTIwZXhhbWluYXRpb258ZW58MXwwfHx8MTc5MTM5ODA3MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1300&q=60 1300w" sizes="(max-width: 767px) 260px, 102vw" src="https://images.unsplash.com/photo-1725409796872-8b41e8eca929?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmV0ZXJpbmFyaWFuJTIwY2F0JTIwZXhhbWluYXRpb258ZW58MXwwfHx8MTc5MTM5ODA3MHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1300&q=60" width="1600" height="1067" alt="A vet's hands holding a white kitten on the exam table during a check-up" fetchPriority="high" />
          </div>
        </figure>
      </div>
      <div className="op-second">
        <div className="op-door" aria-hidden="true" />
        <div className="op-visit">
          <h2 className="m-text-2 op-visit__title">Come in. Here’s how a visit goes.</h2>
          <ol className="op-steps" data-8b-items=":scope > li" data-8b-fixed="4">
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 1</span>
                <span className="m-shape-2 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">Check in from the car</h3>
              <p className="m-text">Text us when you park. We call you in when your room is ready, so nobody waits nose to nose.</p>
            </li>
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 2</span>
                <span className="m-shape-6 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">Thirty minutes, on the floor</h3>
              <p className="m-text">Every exam is booked for half an hour. We start on the floor with treats and only use the table if your animal is happy there.</p>
            </li>
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 3</span>
                <span className="m-shape-5 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">A plan and a price first</h3>
              <p className="m-text">Before any test or treatment you get a written plan with the price. Nothing extra happens without your yes.</p>
            </li>
            <li className="op-step">
              <div className="op-step__top">
                <span className="m-badge">Step 4</span>
                <span className="m-shape-3 op-step__mark" aria-hidden="true" />
              </div>
              <h3 className="m-text-3">A text the next morning</h3>
              <p className="m-text">Your vet checks in the day after and answers questions by text for a week, at no charge.</p>
            </li>
          </ol>
        </div>
      </div>
    </LoopSection>
  );
}
