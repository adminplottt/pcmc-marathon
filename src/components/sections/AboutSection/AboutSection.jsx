import { ABOUT_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import Button from '@/components/common/Button';
import './AboutSection.css';

function AboutSection() {
  const videoSrc = getImageAsset(ABOUT_CONTENT.videoFile);

  return (
    <section className="about" aria-labelledby="about-heading">
      <div className="about__inner">
        <div className="about__content">
          <h2 id="about-heading" className="about__heading">
            {ABOUT_CONTENT.heading}
          </h2>

          <div className="about__description">
            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <div className="about__cta-wrap">
            <Button variant="secondary" href={ABOUT_CONTENT.registrationUrl}>
              {ABOUT_CONTENT.ctaLabel}
            </Button>
          </div>
        </div>

        <div className="about__media">
          {videoSrc && (
            <video
              className="about__video"
              src={videoSrc}
              autoPlay
              muted
              loop
              playsInline
              aria-label="PCMC Grand Marathon launch video"
            />
          )}
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
