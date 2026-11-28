import { Link } from 'react-router-dom';
import { PageMeta } from '@/app/components/page-meta';
import { ourStory } from '@/features/repair/our-story';
import '@/styles/our-story.css';

export function Component() {
  return (
    <>
      <PageMeta
        socialPreview
        title="Our story"
        description="Step inside iFixer in Chakan, Pune. Discover the people, workshop and thoughtful approach behind our phone repairs."
      />
      <header className="repair-story-heading repair-section" data-reveal>
        <p className="repair-eyebrow">OUR STORY · IFIXER</p>
        <h1>
          Behind the repair.
          <br />
          <em>A little more care.</em>
        </h1>
        <p>{ourStory.introduction}</p>
        <a className="repair-text-link" href="#story-at-the-bench">
          Step inside our workshop <span aria-hidden="true">↓</span>
        </a>
      </header>
      <section
        className="repair-story-body repair-section"
        id="story-at-the-bench"
        aria-label="Our story"
      >
        <div className="repair-story-visuals">
          <figure className="repair-story-photo repair-story-photo--portrait" data-reveal="photo">
            <img
              src="/images/workshop/repair-at-the-bench-960.webp"
              srcSet="/images/workshop/repair-at-the-bench-480.webp 480w, /images/workshop/repair-at-the-bench-960.webp 960w"
              sizes="(max-width: 700px) 90vw, 40vw"
              width="960"
              height="1707"
              alt="A technician working on a phone at the iFixer repair bench"
              decoding="async"
            />
            <figcaption>01 / A CLOSER LOOK</figcaption>
          </figure>
          <figure className="repair-story-photo repair-story-photo--workshop" data-reveal="photo">
            <img
              src="/images/workshop/workshop-1200.webp"
              srcSet="/images/workshop/workshop-640.webp 640w, /images/workshop/workshop-1200.webp 1200w"
              sizes="(max-width: 700px) 90vw, 40vw"
              width="1200"
              height="900"
              alt="Microscopes and repair equipment inside the iFixer workshop"
              loading="lazy"
              decoding="async"
            />
            <figcaption>02 / OUR WORKSHOP, CHAKAN</figcaption>
          </figure>
        </div>
        <div className="repair-story-chapters">
          {ourStory.chapters.map((chapter, index) => (
            <article className="repair-story-chapter" key={chapter.title} data-reveal>
              <span className="repair-story-chapter__number" aria-hidden="true">
                0{index + 1}
              </span>
              <h2>{chapter.title}</h2>
              {chapter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </article>
          ))}
          <Link className="repair-text-link" to="/about">
            More about our repair approach <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
      <section className="repair-story-invitation repair-section" data-reveal>
        <div>
          <p className="repair-eyebrow">THE NEXT CHAPTER IS YOURS</p>
          <h2>
            Tell us about <em>your phone.</em>
          </h2>
          <p>Visit our workshop in Chakan or get in touch before you come in.</p>
        </div>
        <div className="repair-actions">
          <Link className="repair-button" to="/contact">
            Meet us at the workshop <span aria-hidden="true">↗</span>
          </Link>
          <Link className="repair-text-link" to="/services">
            Explore repairs <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </>
  );
}
