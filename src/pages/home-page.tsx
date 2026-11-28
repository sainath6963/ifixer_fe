import { WorkshopReels } from '@/features/instagram-reels/workshop-reels';
import { Link } from 'react-router-dom';
import { PageMeta } from '@/app/components/page-meta';
import { GoogleReviewInvitation } from '@/features/website/website-activity';
import { useRepairShowcaseQuery } from '@/features/repair/repair-showcase-api';
import { ServiceCarousel } from '@/features/repair/service-carousel';
import { PhoneScene } from '@/features/repair/phone-scene';
import { WorkshopScene, RepairTicker } from '@/features/repair/workshop-scene';
import { OurStoryPreview } from '@/features/repair/our-story-preview';

export function Component() {
  const showcase = useRepairShowcaseQuery(false);
  return (
    <>
      <PageMeta
        socialPreview
        title="iFixer"
        description="Give your phone a fresh start. Explore screen, battery and charging repairs, and learn what to expect from iFixer."
      />
      <section className="repair-hero" aria-labelledby="repair-home-title">
        <div className="repair-hero__copy" data-reveal>
          <p className="repair-eyebrow">
            <span /> MOBILE REPAIR, WITH CARE
          </p>
          <h1 id="repair-home-title">
            A fresh start
            <br />
            for your <em>phone.</em>
          </h1>
          <p className="repair-intro">
            Life happens. Screens crack. Batteries tire.
            <br className="desktop-break" /> Let’s get you back to the things that matter.
          </p>
          <div className="repair-actions">
            <Link className="repair-button" to="/services">
              Explore repairs <span aria-hidden="true">↗</span>
            </Link>
            <a className="repair-text-link" href="#how-it-works">
              How it works <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="repair-hero__note">
            <span aria-hidden="true">✦</span>
            <p>A clear diagnosis. Your approval. Then the repair.</p>
          </div>
        </div>
        <WorkshopScene />
      </section>
      <div className="repair-values" aria-label="Our repair approach">
        <span>Understand the problem</span>
        <span aria-hidden="true">✦</span>
        <span>Know your options</span>
        <span aria-hidden="true">✦</span>
        <span>Approve the repair</span>
        <span aria-hidden="true">✦</span>
        <span>Reconnect with your day</span>
      </div>
      <RepairTicker />
      <section className="repair-section" id="repairs" aria-labelledby="repairs-title">
        <header className="repair-section-heading" data-reveal>
          <div>
            <p className="repair-eyebrow">SMALL FIXES. BIG DIFFERENCE.</p>
            <h2 id="repairs-title">What needs a little care?</h2>
          </div>
          <Link className="repair-text-link" to="/services">
            All repair services <span aria-hidden="true">↗</span>
          </Link>
        </header>
        {showcase.isLoading && <p role="status">Loading repair services…</p>}
        {showcase.isError && (
          <p role="alert">Repair services could not load. Please try again shortly.</p>
        )}
        {showcase.data && <ServiceCarousel items={showcase.data.items} />}
      </section>
      <section className="repair-section repair-lab" aria-labelledby="repair-lab-title">
        <PhoneScene />
        <div className="repair-lab__copy" data-reveal="side">
          <p className="repair-eyebrow">SMALL PARTS. BIG POSSIBILITIES.</p>
          <h2 id="repair-lab-title">
            A closer look.
            <br />
            <em>A fresh perspective.</em>
          </h2>
          <p>
            Behind every screen is a little world of connections. We take the time to understand
            what your phone needs, then talk you through the next step.
          </p>
          <ul className="repair-lab__steps">
            <li>
              <span>01</span> Look a little closer
            </li>
            <li>
              <span>02</span> Understand the problem
            </li>
            <li>
              <span>03</span> Choose the right repair
            </li>
          </ul>
          <Link className="repair-text-link" to="/book-repair">
            Let’s look at your phone <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section
        className="repair-process repair-section"
        id="how-it-works"
        aria-labelledby="process-title"
        data-reveal
      >
        <div>
          <p className="repair-eyebrow">FROM PROBLEM TO POSSIBILITY</p>
          <h2 id="process-title">
            A repair process
            <br />
            you can follow.
          </h2>
          <Link className="repair-text-link" to="/about">
            Meet the iFixer approach <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <ol>
          {[
            [
              'Tell us what’s wrong',
              'Start with your phone model and what you’ve noticed. Every detail helps.',
            ],
            [
              'Understand your options',
              'A diagnosis comes first. Review the proposed work and estimate before deciding.',
            ],
            [
              'Back to your everyday',
              'Once the repair is complete, check the phone and review the aftercare advice.',
            ],
          ].map(([title, copy], index) => (
            <li key={title}>
              <span>0{index + 1}</span>
              <div>
                <h3>{title}</h3>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <WorkshopReels />
      <OurStoryPreview />
      <GoogleReviewInvitation />
      <section className="repair-closing" data-reveal>
        <p className="repair-eyebrow">KEEP THE CONNECTION</p>
        <h2>
          More life in the phone
          <br />
          you already <em>love.</em>
        </h2>
        <Link className="repair-button repair-button--gold" to="/services">
          Find your repair <span aria-hidden="true">↗</span>
        </Link>
      </section>
    </>
  );
}
