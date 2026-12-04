import { PCMC_SPECIAL_CONTENT } from '@/constants';
import { useAutoCarousel } from '@/hooks';
import { getImageAsset } from '@/utils/assets.js';
import Button from '@/components/common/Button';
import './PcmcSpecialSection.css';

function PcmcSpecialSection() {
  const slides = PCMC_SPECIAL_CONTENT.backgroundImages
    .map((file) => getImageAsset(file))
    .filter(Boolean);

  const activeSlideIndex = useAutoCarousel(
    slides.length,
    PCMC_SPECIAL_CONTENT.slideIntervalMs
  );

  return (
    <section className="pcmc-special" aria-labelledby="pcmc-special-heading">
      <div className="pcmc-special__slides" aria-hidden="true">
        {slides.map((slideSrc, index) => (
          <div
            key={slideSrc}
            className={`pcmc-special__slide${
              index === activeSlideIndex ? ' pcmc-special__slide--active' : ''
            }`}
            style={{ backgroundImage: `url(${slideSrc})` }}
          />
        ))}
      </div>

      <div className="pcmc-special__overlay" aria-hidden="true" />

      <div className="pcmc-special__content">
        <h2 id="pcmc-special-heading" className="pcmc-special__heading">
          {PCMC_SPECIAL_CONTENT.heading}
        </h2>

        <p className="pcmc-special__description">
          {PCMC_SPECIAL_CONTENT.description}
        </p>

        <div className="pcmc-special__cta-wrap">
          <Button variant="white" href={PCMC_SPECIAL_CONTENT.registrationUrl}>
            {PCMC_SPECIAL_CONTENT.ctaLabel}
          </Button>
        </div>
      </div>
    </section>
  );
}

export default PcmcSpecialSection;
