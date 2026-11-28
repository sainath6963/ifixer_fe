import { useDepthMotion } from './use-depth-motion';

export function WorkshopScene() {
  const depth = useDepthMotion();
  return (
    <div className="workshop-scene" data-motion-scene data-parallax {...depth}>
      <div className="workshop-scene__grid" aria-hidden="true" />
      <div className="workshop-scene__halo motion-loop" aria-hidden="true" />
      <span className="workshop-scene__location">AT THE BENCH · CHAKAN, PUNE</span>
      <div className="workshop-scene__depth">
        <figure className="workshop-photo workshop-photo--portrait" data-reveal="photo">
          <div className="workshop-photo__window">
            <img
              src="/images/workshop/repair-at-the-bench-960.webp"
              srcSet="/images/workshop/repair-at-the-bench-480.webp 480w, /images/workshop/repair-at-the-bench-960.webp 960w"
              sizes="(max-width: 700px) 70vw, 34vw"
              width="960"
              height="1707"
              alt="A technician working on a phone at the iFixer repair bench"
              fetchPriority="high"
            />
          </div>
          <figcaption>
            <span>01 / FOCUS ON THE DETAILS</span>
            <span aria-hidden="true">↗</span>
          </figcaption>
        </figure>
        <figure className="workshop-photo workshop-photo--space" data-reveal="photo">
          <div className="workshop-photo__window">
            <img
              src="/images/workshop/workshop-640.webp"
              srcSet="/images/workshop/workshop-640.webp 640w, /images/workshop/workshop-1200.webp 1200w"
              sizes="(max-width: 700px) 52vw, 22vw"
              width="1200"
              height="900"
              alt="The iFixer workshop with microscopes, repair tools and testing equipment"
              decoding="async"
            />
          </div>
          <figcaption>
            <span>02 / OUR WORKSHOP</span>
            <span aria-hidden="true">↗</span>
          </figcaption>
        </figure>
        <div className="workshop-scene__seal" aria-hidden="true">
          <svg viewBox="0 0 120 120" className="motion-loop">
            <defs>
              <path
                id="workshop-seal-path"
                d="M60,60 m-44,0 a44,44 0 1,1 88,0 a44,44 0 1,1 -88,0"
              />
            </defs>
            <text>
              <textPath href="#workshop-seal-path" textLength="276">
                REPAIR WITH CARE · RECONNECT WITH LIFE ·{' '}
              </textPath>
            </text>
          </svg>
          <span>✳</span>
        </div>
      </div>
      <div className="workshop-scene__note">
        <span className="workshop-scene__spark motion-loop" aria-hidden="true">
          ✳
        </span>
        <p>
          Real people.
          <br />
          <em>Thoughtful repairs.</em>
        </p>
      </div>
    </div>
  );
}

export function RepairTicker() {
  const words = ['DIAGNOSE', 'REPAIR', 'RECONNECT', 'A LITTLE CARE. A LONGER LIFE.'];
  return (
    <div className="repair-ticker" data-motion-scene aria-hidden="true">
      <div className="repair-ticker__track motion-loop">
        {[0, 1].map((copy) => (
          <div className="repair-ticker__copy" key={copy}>
            {words.map((word) => (
              <span key={word}>
                {word}
                <i>✳</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
