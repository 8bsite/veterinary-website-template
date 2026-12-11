/** clinic-sides: two arch-cut photos either side of the copy (demo: separate cat and dog sides of the clinic) (animation: scene:doors-open) */
export default function Doors() {
  return (
    <section id="doors" data-8b-section="clinic-sides">
      <div className="wrap dr-grid">
        <figure className="dr-door dr-door--cat">
          <div className="dr-door__frame">
            <img src="https://images.unsplash.com/photo-1775753863993-d22406136e7c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8Y2F0JTIwcG9ydHJhaXQlMjBjYWxtJTIwaW5kb29yfGVufDF8MXx8fDE3OTEzOTgwNzF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="1600" height="2400" alt="A Siamese cat with blue eyes sitting upright on a green sofa" loading="lazy" />
          </div>
          <figcaption className="m-badge">Cat side, left door</figcaption>
        </figure>
        <div className="dr-copy">
          <span className="m-shape dr-mark" aria-hidden="true" />
          {" "}
          <h2 className="m-text-2">Two doors. Cats never wait with dogs.</h2>
          <p className="m-text">We split the building down the middle in 2018. Each side has its own entrance, its own waiting room and its own exam rooms, so a nervous cat never hears a bark and a big dog has room to pace.</p>
          <dl className="dr-sides">
            <div className="dr-side">
              <span className="m-shape-2" aria-hidden="true" />
              <dt className="m-text-3">Cat side</dt>
              <dd className="m-text-4">Warm and quiet, with shelves that lift carriers off the floor.</dd>
            </div>
            <div className="dr-side">
              <span className="m-shape-3" aria-hidden="true" />
              <dt className="m-text-3">Dog side</dt>
              <dd className="m-text-4">A scale built into the floor, water bowls and space to sniff.</dd>
            </div>
            <div className="dr-side">
              <span className="m-shape-4" aria-hidden="true" />
              <dt className="m-text-3">The warm corner</dt>
              <dd className="m-text-4">Rabbits, birds and reptiles wait in a heated room on the cat side.</dd>
            </div>
          </dl>
        </div>
        <figure className="dr-door dr-door--dog">
          <div className="dr-door__frame">
            <img src="https://images.unsplash.com/photo-1780319985575-285d3fe93d8e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8ZG9nJTIwcG9ydHJhaXQlMjBzaXR0aW5nJTIwaW5kb29yfGVufDF8MXx8fDE3OTEzOTgwNzJ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&q=60" width="1600" height="2134" alt="A golden cocker spaniel sitting on a pink leash against a white wall" loading="lazy" />
          </div>
          <figcaption className="m-badge">Dog side, right door</figcaption>
        </figure>
      </div>
    </section>
  );
}
