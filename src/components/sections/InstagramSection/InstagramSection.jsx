import { INSTAGRAM_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import './InstagramSection.css';

function InstagramArrowIcon() {
  return (
    <svg
      className="instagram__arrow"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10.25" stroke="#08205C" strokeWidth="1.5" />
      <path
        d="M9 15L15 9M15 9H10M15 9V14"
        stroke="#08205C"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function InstagramSection() {
  const feedSrc = getImageAsset(INSTAGRAM_CONTENT.feedImageFile);

  return (
    <section className="instagram" aria-labelledby="instagram-heading">
      <div className="instagram__inner">
        <a
          className="instagram__header-link"
          href={INSTAGRAM_CONTENT.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <h2 id="instagram-heading" className="instagram__heading">
            {INSTAGRAM_CONTENT.heading}
          </h2>
          <InstagramArrowIcon />
        </a>

        {feedSrc && (
          <a
            className="instagram__feed-link"
            href={INSTAGRAM_CONTENT.profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={INSTAGRAM_CONTENT.feedImageAlt}
          >
            <img
              src={feedSrc}
              alt={INSTAGRAM_CONTENT.feedImageAlt}
              className="instagram__feed-img"
              loading="lazy"
              decoding="async"
            />
          </a>
        )}
      </div>
    </section>
  );
}

export default InstagramSection;
