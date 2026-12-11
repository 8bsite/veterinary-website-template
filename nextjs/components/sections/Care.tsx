import type { CSSProperties } from 'react';

/** services: list of six services, each row with a photo, text and a short note (animation: scene:care-index) */
export default function Care() {
  return (
    <section id="care" data-8b-section="services">
      <div className="wrap">
        <div className="section-head">
          <h2 className="m-text-2" data-8b-motion="rise" data-8b-split="lines">What we do here.</h2>
          <p className="m-text">Everything a family animal needs under one roof, and a referral letter written the same day when it needs more.</p>
        </div>
        <ol className="ca-list" data-8b-items=":scope > li">
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "99", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "164", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "188", '--care-span-ca-rule-backgroundcolor-at75_6098': "99", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "164", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "188" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://images.unsplash.com/photo-1700665537650-1bf37979aae0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8cHVwcHklMjB2YWNjaW5lJTIwaW5qZWN0aW9uJTIwdmV0fGVufDF8MHx8fDE3OTEzOTgxMDl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=390&q=60" width="1600" height="1065" alt="Two vets in navy scrubs holding a small white dog in an exam room" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Check-ups</h3>
              <p className="m-text">A nose-to-tail exam once a year, twice once they are older. Weight, teeth, heart and joints go into one written record, so you can see the trend.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-2" aria-hidden="true" />30 minutes, any weekday</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "220", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "177", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "85", '--care-span-ca-rule-backgroundcolor-at75_6098': "220", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "177", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "85" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://images.unsplash.com/photo-1644675272883-0c4d582528d8?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cHVwcHklMjB2YWNjaW5lJTIwaW5qZWN0aW9uJTIwdmV0fGVufDF8MHx8fDE3OTEzOTgxMDl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=340&q=60" width="1600" height="1200" alt="A vet in a face mask sitting beside a corgi on the exam table" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Vaccines and microchips</h3>
              <p className="m-text">Only the vaccines your animal's life calls for. An indoor cat and a dog who swims in the Willamette do not get the same list.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape" aria-hidden="true" />Given during a check-up</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "150", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "80", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "63", '--care-span-ca-rule-backgroundcolor-at75_6098': "150", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "80", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "63" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://images.unsplash.com/photo-1694880081678-398b6674d1ea?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2F0JTIweWF3bmluZ3xlbnwxfDB8fHwxNzkxMzk4MTQ0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="1600" height="1067" alt="A white cat yawning with its mouth wide open, teeth showing" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Teeth</h3>
              <p className="m-text">Cleaning and X-rays under anaesthesia, extractions when a tooth is past saving, and a photo of every tooth we took out.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-4" aria-hidden="true" />Home by the afternoon</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "61", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "172", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "145", '--care-span-ca-rule-backgroundcolor-at75_6098': "61", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "172", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "145" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://images.unsplash.com/photo-1728013253378-13bf083434f0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dmV0ZXJpbmFyeSUyMHVsdHJhc291bmR8ZW58MXwwfHx8MTc5MTM5ODE0Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=400&q=60" width="1600" height="1017" alt="A sleeping cat lying on surgical paper before an operation" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Surgery</h3>
              <p className="m-text">Spays, neuters, lumps and stitches, with a nurse who watches nothing but the anaesthetic. We call you when they wake up.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-3" aria-hidden="true" />Tuesdays and Thursdays</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "242", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "107", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "69", '--care-span-ca-rule-backgroundcolor-at75_6098': "242", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "107", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "69" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://images.unsplash.com/photo-1630359486912-4b085e38f1e7?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dmV0ZXJpbmFyaWFuJTIwZG9nJTIwZXhhbSUyMHRhYmxlfGVufDF8MHx8fDE3OTEzOTgwNjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=380&q=60" width="1600" height="1069" alt="A white French bulldog in a polka-dot shirt sitting on a steel exam table" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">Same-day sick visits</h3>
              <p className="m-text">Four slots every day stay empty until morning. Call before ten and a vet sees your animal that day.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-6" aria-hidden="true" />Call before 10 am</p>
          </li>
          <li className="ca-row" style={{ '--care-span-ca-rule-backgroundcolor-at43_9024': "226", '--care-span-ca-rule-backgroundcolor-at43_9024-2': "168", '--care-span-ca-rule-backgroundcolor-at43_9024-3': "211", '--care-span-ca-rule-backgroundcolor-at75_6098': "226", '--care-span-ca-rule-backgroundcolor-at75_6098-2': "168", '--care-span-ca-rule-backgroundcolor-at75_6098-3': "211" } as CSSProperties}>
            <span className="ca-rule" aria-hidden="true" />
            {" "}
            <div className="ca-frame">
              <img src="https://images.unsplash.com/photo-1672626281486-84e5b1a7c479?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8c2VuaW9yJTIwZG9nJTIwZ3JleSUyMG11enpsZXxlbnwxfDF8fHwxNzkxMzk4MTA4fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=320&q=60" width="1600" height="2400" alt="An old grey-muzzled dog lying on the floor beside a chair" loading="lazy" />
            </div>
            <div className="ca-text">
              <h3 className="m-text-3">The older years</h3>
              <p className="m-text">Pain plans for stiff joints, kidney checks, and when the time comes, a quiet goodbye at home or in our garden room.</p>
            </div>
            <p className="ca-note m-text-4"><span className="m-shape-5" aria-hidden="true" />Home visits on request</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
