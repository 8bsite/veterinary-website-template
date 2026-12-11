/** patients: pinned horizontal row of seven cards (demo: patients of the month, name, breed, age, why they came) (animation: scene:patients-track) */
export default function Patients() {
  return (
    <section id="patients" data-8b-section="patients">
      <div className="pt-pin">
        <div className="wrap pt-head">
          <h2 className="m-text-2">This month at Burrow.</h2>
          <p className="m-text">Seven of the animals who came through our doors in September, shared with their people's permission.</p>
        </div>
        <div className="pt-viewport">
          <ul className="pt-track" data-8b-items=":scope > li">
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1663108903748-590d5fa4b2d1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8ZG9nJTIwd2VhcmluZyUyMGNvbmUlMjByZWNvdmVyeXxlbnwxfDF8fHwxNzkxMzk4MTEwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" width="1600" height="2400" alt="A small white dog wearing a clear recovery cone and a red harness" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Pip</span>
                  <span className="m-text-4">Maltese, 3</span>
                </p>
                <p className="m-text">Spayed on Tuesday, eating on Wednesday. The cone comes off on the 14th.</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1673803893292-7ac8d2debd70?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8a2l0dGVuJTIwd3JhcHBlZCUyMGJsYW5rZXR8ZW58MXwxfHx8MTc5MTM5ODExMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=510&q=60" width="1600" height="2133" alt="A tabby cat peeking out of a pile of green blankets" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Fern</span>
                  <span className="m-text-4">Tabby, 11</span>
                </p>
                <p className="m-text">Two teeth out and a clean bill for the rest. Chews on the left side again.</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1705587226186-bbb26978b7a0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cGV0JTIwcmFiYml0fGVufDF8Mnx8fDE3OTEzOTgwNzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="1600" height="1600" alt="A brown and white lop-eared rabbit on a black background" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Mochi</span>
                  <span className="m-text-4">Lop rabbit, 2</span>
                </p>
                <p className="m-text">A slow gut caught early. Hay, fluids and one night in the warm room.</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1736535332333-4552fe09219d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8ZG9nJTIwd2VhcmluZyUyMGNvbmUlMjByZWNvdmVyeXxlbnwxfDF8fHwxNzkxMzk4MTEwfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" width="1600" height="2133" alt="A fluffy brown puppy wearing a soft blue cone on a patterned rug" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Biscuit</span>
                  <span className="m-text-4">Poodle cross, 5 months</span>
                </p>
                <p className="m-text">Swallowed a sock. Out without surgery and home by dinner.</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1790273973616-0f5d157c4914?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8a2l0dGVuJTIwd3JhcHBlZCUyMGJsYW5rZXR8ZW58MXwxfHx8MTc5MTM5ODExMXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" width="1600" height="2844" alt="A white kitten with blue eyes peeking out from a plaid blanket" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Snow</span>
                  <span className="m-text-4">Kitten, 10 weeks</span>
                </p>
                <p className="m-text">First vaccines and a microchip. Slept through both.</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1649881276101-4b58fb9e00be?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cGV0JTIwcGFycm90fGVufDF8Mnx8fDE3OTEzOTgwNzR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="1600" height="1600" alt="A green-cheeked conure perched on a cage door" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Kiwi</span>
                  <span className="m-text-4">Conure, 6</span>
                </p>
                <p className="m-text">Beak trimmed and a new diet, which she is loudly against.</p>
              </div>
            </li>
            <li className="pt-card">
              <div className="pt-frame">
                <img src="https://images.unsplash.com/photo-1607867062231-89acdc79a5e0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2VuaW9yJTIwZG9nJTIwZ3JleSUyMG11enpsZXxlbnwxfDF8fHwxNzkxMzk4MTA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" width="1600" height="2133" alt="An older German shepherd with a greying face, mouth open, outdoors" loading="lazy" />
              </div>
              <div className="pt-body">
                <p className="pt-meta">
                  <span className="m-text-3">Atlas</span>
                  <span className="m-text-4">German shepherd, 13</span>
                </p>
                <p className="m-text">A monthly joint injection and a ramp for the car. Back on his walks.</p>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
