/** team: four people with portraits, role and one line (demo: vets and head nurse) */
export default function Team() {
  return (
    <section id="team" data-8b-section="team">
      <div className="wrap">
        <div className="section-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Who you’ll meet in the room.</h2>
          <p className="m-text">Three vets and a head nurse, all of whom still kneel on the floor for an exam.</p>
        </div>
        <ul className="tm-grid" data-8b-items=":scope > li">
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="circle">
              <img src="https://images.unsplash.com/photo-1729162128021-f37dca3ff30d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dmV0ZXJpbmFyaWFuJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTEzOTgxMDV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" width="1600" height="2000" alt="Portrait of Dr. Martin Hale, grey-haired, in a white coat, smiling" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape" aria-hidden="true" />Dr. Martin Hale</h3>
            <p className="m-text-4">Founder, general practice and surgery</p>
            <p className="m-text">Opened Burrow after twelve years in an emergency hospital. Still runs the Tuesday surgery list.</p>
          </li>
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="arch">
              <img src="https://images.unsplash.com/photo-1770134223774-13b735e29201?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8dmV0ZXJpbmFyaWFuJTIwcG9ydHJhaXQlMjBzbWlsaW5nfGVufDF8MXx8fDE3OTEzOTgxMDV8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" width="1600" height="2263" alt="Portrait of Dr. Priya Raman in navy scrubs and glasses, smiling" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape-4" aria-hidden="true" />Dr. Priya Raman</h3>
            <p className="m-text-4">Co-founder, cats and teeth</p>
            <p className="m-text">Ran the feline clinic at a teaching hospital, then built our cat side room by room.</p>
          </li>
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="square">
              <img src="https://images.unsplash.com/photo-1626201061255-51c25afa69e6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTN8fHZldGVyaW5hcmlhbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxMzk4MTA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" width="1600" height="2400" alt="Portrait of Dr. Leo Marchetti, curly-haired, in dark scrubs, smiling" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape-2" aria-hidden="true" />Dr. Leo Marchetti</h3>
            <p className="m-text-4">Rabbits, birds and reptiles</p>
            <p className="m-text">Twenty years with the animals most clinics turn away. Keeps the warm room at 82°F.</p>
          </li>
          <li className="tm-person">
            <div className="tm-frame" data-8b-motion="reshape" data-8b-enter="86%" data-from="diamond">
              <img src="https://images.unsplash.com/photo-1784333250630-e647a26b2240?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHZldGVyaW5hcmlhbiUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfDF8fHwxNzkxMzk4MTA1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" width="1600" height="2400" alt="Portrait of Rosa Delgado laughing, in teal scrubs and a patterned surgical cap" loading="lazy" />
            </div>
            <h3 className="m-text-3 tm-name"><span className="m-shape-3" aria-hidden="true" />Rosa Delgado, LVT</h3>
            <p className="m-text-4">Head nurse and anaesthesia</p>
            <p className="m-text">Watches the monitor through every operation and makes the next-morning calls herself.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
