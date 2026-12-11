/** story: sticky building photo beside three dated paragraphs (demo: the clinic's history) (animation: scene:story-walk) */
export default function Story() {
  return (
    <section id="story" data-8b-section="story">
      <div className="wrap st-grid">
        <div className="st-stage">
          <figure className="st-frame">
            <img src="https://images.unsplash.com/photo-1719056307923-a11de279d25f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTB8fHNtYWxsJTIwc2hvcCUyMHN0b3JlZnJvbnQlMjBzdHJlZXQlMjBjb3JuZXJ8ZW58MXwwfHx8MTc5MTM5ODExMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1200" alt="A small white two-storey corner building with a teal door and shop window" loading="lazy" />
          </figure>
        </div>
        <div className="st-text">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">On Lombard Street since 2014.</h2>
          <article className="st-step">
            <p className="m-badge">2014</p>
            <h3 className="m-text-3">One room behind a café door</h3>
            <p className="m-text">Martin and Priya rented the little fish café on the corner: one exam room, a borrowed X-ray machine and a sign we never took down.</p>
          </article>
          <article className="st-step">
            <p className="m-badge">2018</p>
            <h3 className="m-text-3">Upstairs, and down the middle</h3>
            <p className="m-text">We took the flat above for surgery and recovery, and split the ground floor into a cat side and a dog side with a door each.</p>
          </article>
          <article className="st-step">
            <p className="m-badge">2023</p>
            <h3 className="m-text-3">The whole corner, and a warm room</h3>
            <p className="m-text">Leo joined with his rabbits, birds and reptiles, the back room became the warm room, and the corner became Burrow.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
