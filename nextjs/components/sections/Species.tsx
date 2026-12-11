import type { CSSProperties } from 'react';

/** species: four overlapping colour panels, one per group (demo: animals the clinic treats) (animation: scene:species-deal) */
export default function Species() {
  return (
    <section id="species" data-8b-section="species">
      <div className="wrap section-head">
        <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">Small, scaly, feathered or furry.</h2>
        <p className="m-text">Four of our vets see dogs and cats every day. One of them has spent twenty years with rabbits, birds and reptiles, and keeps a heated room for them.</p>
      </div>
      <div className="sp-stage">
        <ul className="sp-row" data-8b-items=":scope > li" data-8b-fixed="4">
          <li className="sp-panel sp-panel--dogs" style={{ '--species-turn': "-9deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://images.unsplash.com/photo-1769570238806-f92ba3ac397b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8ZG9nJTIwcG9ydHJhaXQlMjBzaXR0aW5nJTIwaW5kb29yfGVufDF8MXx8fDE3OTEzOTgwNzJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" width="1600" height="2400" alt="A smiling corgi sitting in front of plush toys" loading="lazy" />
            </div>
            <h3 className="m-text-3">Dogs and puppies</h3>
            <p className="m-text">From first shots at eight weeks to the slow, careful years.</p>
          </li>
          <li className="sp-panel sp-panel--cats" style={{ '--species-turn': "6deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://images.unsplash.com/photo-1740965682756-202476f0d1dc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHZldGVyaW5hcmlhbiUyMGNhdCUyMGV4YW1pbmF0aW9ufGVufDF8MHx8fDE3OTEzOTgwNzB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=200&q=60" width="1600" height="1067" alt="A long-haired grey cat with blue eyes being stroked" loading="lazy" />
            </div>
            <h3 className="m-text-3">Cats and kittens</h3>
            <p className="m-text">Handled on their own side, in towels, at their own speed.</p>
          </li>
          <li className="sp-panel sp-panel--small" style={{ '--species-turn': "-4deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://images.unsplash.com/photo-1774218318830-b6279a5b05c6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGV0JTIwcmFiYml0fGVufDF8Mnx8fDE3OTEzOTgwNzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=150&q=60" width="1600" height="1740" alt="A person holding a fluffy white rabbit against a patterned dress" loading="lazy" />
            </div>
            <h3 className="m-text-3">Rabbits and small mammals</h3>
            <p className="m-text">Rabbits, guinea pigs, rats and ferrets, teeth and tummies first.</p>
          </li>
          <li className="sp-panel sp-panel--exotic" style={{ '--species-turn': "11deg" } as CSSProperties}>
            <div className="sp-photo">
              <img src="https://images.unsplash.com/photo-1562939921-067f50e031b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGV0JTIwYmVhcmRlZCUyMGRyYWdvbnxlbnwxfDJ8fHwxNzkxMzk4MDc1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=160&q=60" width="1600" height="1600" alt="A hand holding a bearded dragon" loading="lazy" />
            </div>
            <h3 className="m-text-3">Birds and reptiles</h3>
            <p className="m-text">Parrots, lizards, snakes and tortoises, in a room kept at 82°F.</p>
          </li>
        </ul>
        {" "}
        <span className="m-shape-2 sp-accent sp-accent--a" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "70px", '--drift-translate-y-to': "-70px", '--drift-rotate-from': "-40deg", '--drift-rotate-to': "40deg" } as CSSProperties} />
        {" "}
        <span className="m-shape-6 sp-accent sp-accent--b" data-8b-motion="drift" data-drift="-1" aria-hidden="true" style={{ '--drift-translate-y-from': "-70px", '--drift-translate-y-to': "70px", '--drift-rotate-from': "40deg", '--drift-rotate-to': "-40deg" } as CSSProperties} />
        {" "}
        <span className="m-shape-5 sp-accent sp-accent--c" data-8b-motion="drift" aria-hidden="true" style={{ '--drift-translate-y-from': "70px", '--drift-translate-y-to': "-70px", '--drift-rotate-from': "-40deg", '--drift-rotate-to': "40deg" } as CSSProperties} />
        {" "}
        <span className="m-shape sp-accent sp-accent--d" data-8b-motion="drift" data-drift="-1" aria-hidden="true" style={{ '--drift-translate-y-from': "-70px", '--drift-translate-y-to': "70px", '--drift-rotate-from': "40deg", '--drift-rotate-to': "-40deg" } as CSSProperties} />
      </div>
    </section>
  );
}
