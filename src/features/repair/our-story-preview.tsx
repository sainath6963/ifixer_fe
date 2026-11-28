import { Link } from 'react-router-dom';
import { ourStory } from './our-story';
import '@/styles/our-story.css';

export function OurStoryPreview() {
  return (
    <section
      className="repair-story-preview repair-section"
      aria-labelledby="our-story-preview-title"
    >
      <figure className="repair-story-photo" data-reveal="photo">
        <img
          src="/images/workshop/workshop-640.webp"
          srcSet="/images/workshop/workshop-640.webp 640w, /images/workshop/workshop-1200.webp 1200w"
          sizes="(max-width: 700px) 90vw, 43vw"
          width="1200"
          height="900"
          alt="Inside the iFixer workshop in Chakan, Pune"
          loading="lazy"
          decoding="async"
        />
        <figcaption>OUR WORKSHOP · CHAKAN, PUNE</figcaption>
      </figure>
      <div className="repair-story-preview__copy" data-reveal="side">
        <p className="repair-eyebrow">OUR STORY</p>
        <h2 id="our-story-preview-title">
          Behind the repair.
          <br />
          <em>A little more care.</em>
        </h2>
        <p>{ourStory.preview}</p>
        <Link className="repair-text-link" to="/story">
          Read our story <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
