import { Fragment } from 'react';
import { HERO_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import Button from '@/components/common/Button';
import './HeroSection.css';

function PlaceholderQrSvg() {
  return (
    <svg
      className="hero__qr-svg"
      viewBox="0 0 100 100"
      role="img"
      aria-label="Registration QR code"
    >
      <rect width="100" height="100" fill="#ffffff" />
      <path
        fill="#111827"
        d="M8 8h28v28H8V8zm5 5v18h18V13H13zm5 5h8v8h-8v-8zm46-10h28v28H64V8zm5 5v18h18V13H69zm5 5h8v8h-8v-8zM8 64h28v28H8V64zm5 5v18h18V69H13zm5 5h8v8h-8v-8zm24-66h6v6h-6V8zm12 0h6v12h-6V8zm-6 12h6v6h-6v-6zm-6 6h6v6h-6v-6zm12 6h6v6h-6v-6zM8 42h12v6H8v-6zm18 0h12v6H26v-6zm18 0h12v6H44v-6zm18 0h12v6H62v-6zm18 0h12v6H80v-6zM14 52h12v6H14v-6zm24 0h6v12h-6V52zm12 6h12v6H50v-6zm18-6h12v6H68v-6zm18 6h6v12h-6V58zM44 70h12v6H44v-6zm18 0h6v12h-6V70zm12 6h12v6H74v-6zM44 82h6v10h-6V82zm12 4h12v6H56v-6zm24 0h12v6H80v-6z"
      />
    </svg>
  );
}

function HeroSection() {
  const bgSrc = getImageAsset(HERO_CONTENT.backgroundImageFile);
  const mascotSrc = getImageAsset(HERO_CONTENT.mascotImageFile);
  const wavesSrc = getImageAsset(HERO_CONTENT.wavesImageFile);
  const heroTitleSrc = getImageAsset(HERO_CONTENT.heroTitleImageFile);
  const hashtagSrc = getImageAsset(HERO_CONTENT.hashtagImageFile);
  const eventDateSrc = getImageAsset(HERO_CONTENT.eventDateImageFile);
  const qrSrc = getImageAsset(HERO_CONTENT.qrCodeImageFile);
  const poweredBySrc = getImageAsset(HERO_CONTENT.poweredBy.imageFile);
  const certifiedBySrc = getImageAsset(HERO_CONTENT.certifiedBy.imageFile);

  const heroStyle = bgSrc
    ? {
      backgroundImage: `url(${bgSrc})`,
    }
    : undefined;

  return (
    <section className="hero" aria-label="PCMC Grand Marathon Hero">
      <div className="hero__stage">
        <div className="hero__bg" style={heroStyle} aria-hidden="true" />
        <div className="hero__canvas">
          <div className="hero__badges-row">
            <div className="hero__crests" aria-label="Event organizers">
              {HERO_CONTENT.crests.map((crest) => {
                const crestSrc = getImageAsset(crest.imageFile);
                return crestSrc ? (
                  <img
                    key={crest.id}
                    src={crestSrc}
                    alt={crest.label}
                    className={`hero__crest-img ${crest.variantClass || ''}`}
                  />
                ) : (
                  <div
                    key={crest.id}
                    className="hero__crest-badge"
                    title={crest.label}
                  >
                    <span>{crest.id === 'pcmc' ? 'PCMC' : 'SPORTS'}</span>
                  </div>
                );
              })}
            </div>

            {poweredBySrc && (
              <div className="hero__badge-group hero__badge-group--powered">
                <span className="hero__badge-label">
                  {HERO_CONTENT.poweredBy.label}
                </span>
                <div className="hero__powered-box">
                  <img
                    src={poweredBySrc}
                    alt={HERO_CONTENT.poweredBy.name}
                    className="hero__powered-img"
                  />
                </div>
              </div>
            )}

            {certifiedBySrc && (
              <div className="hero__badge-group hero__badge-group--certified">
                <span className="hero__badge-label">
                  {HERO_CONTENT.certifiedBy.label}
                </span>
                <img
                  src={certifiedBySrc}
                  alt={HERO_CONTENT.certifiedBy.name}
                  className="hero__certified-img"
                />
              </div>
            )}
          </div>

          {mascotSrc && (
            <div className="hero__mascot-wrap">
              <img
                src={mascotSrc}
                alt="PCMC Grand Marathon Mascot"
                className="hero__mascot-img"
              />
            </div>
          )}

          <div className="hero__right">
            <h1 className="hero__title-wrap">
              {heroTitleSrc ? (
                <img
                  src={heroTitleSrc}
                  alt={`${HERO_CONTENT.titleLine1} ${HERO_CONTENT.titleLine2}`}
                  className="hero__title-img"
                />
              ) : (
                <span className="hero__title">
                  <span>{HERO_CONTENT.titleLine1}</span>
                  <span>{HERO_CONTENT.titleLine2}</span>
                </span>
              )}
            </h1>

            <div className="hero__hashtag-wrap">
              {hashtagSrc ? (
                <span
                  role="img"
                  aria-label={HERO_CONTENT.hashtag}
                  className="hero__hashtag-mask"
                  style={{
                    WebkitMaskImage: `url(${hashtagSrc})`,
                    maskImage: `url(${hashtagSrc})`,
                  }}
                />
              ) : (
                <p className="hero__hashtag">{HERO_CONTENT.hashtag}</p>
              )}
            </div>

            <div className="hero__event-block">
              <div className="hero__event-row">
                <div className="hero__date-wrap" aria-label="Event date: 10th January 2027">
                  {eventDateSrc ? (
                    <img
                      src={eventDateSrc}
                      alt={`${HERO_CONTENT.eventDate.day}${HERO_CONTENT.eventDate.ordinal} ${HERO_CONTENT.eventDate.month} ${HERO_CONTENT.eventDate.year}`}
                      className="hero__date-img"
                    />
                  ) : (
                    <div className="hero__date">
                      <div className="hero__date-top">
                        <span className="hero__date-day">{HERO_CONTENT.eventDate.day}</span>
                        <sup className="hero__date-ordinal">
                          {HERO_CONTENT.eventDate.ordinal}
                        </sup>
                        <span className="hero__date-month">
                          {HERO_CONTENT.eventDate.month}
                        </span>
                      </div>
                      <div className="hero__date-year">{HERO_CONTENT.eventDate.year}</div>
                    </div>
                  )}
                </div>

                <div className="hero__qr-wrap">
                  {qrSrc ? (
                    <img
                      src={qrSrc}
                      alt={HERO_CONTENT.qrCaption}
                      className="hero__qr-card-img"
                    />
                  ) : (
                    <div className="hero__qr-card">
                      <div className="hero__qr-box">
                        <PlaceholderQrSvg />
                      </div>
                      <span className="hero__qr-caption">{HERO_CONTENT.qrCaption}</span>
                    </div>
                  )}
                </div>
              </div>

              <div className="hero__cta-wrap">
                <Button variant="primary" href={HERO_CONTENT.registrationUrl}>
                  {HERO_CONTENT.ctaLabel}
                </Button>
              </div>
            </div>
          </div>
        </div>

        {wavesSrc && (
          <img
            src={wavesSrc}
            alt=""
            aria-hidden="true"
            className="hero__waves"
          />
        )}
      </div>

      <div className="hero__sponsors" aria-label="Event partners and sponsors">
        <div className="hero__sponsors-inner">
          {HERO_CONTENT.partnerGroups.map((group) => (
            <Fragment key={group.id}>
              <div
                className={`hero__partner-group hero__partner-group--${group.id}`}
              >
                {group.heading && (
                  <p
                    className={`hero__partner-heading hero__partner-heading--${group.id}`}
                  >
                    {group.heading}
                  </p>
                )}
                <div
                  className={`hero__partner-logos hero__partner-logos--${group.id}`}
                >
                  {group.partners.map((partner) => {
                    const partnerSrc = getImageAsset(partner.imageFile);
                    return partnerSrc ? (
                      <img
                        key={partner.id}
                        src={partnerSrc}
                        alt={partner.name}
                        className={`hero__partner-img hero__partner-img--${partner.id}`}
                      />
                    ) : (
                      <div key={partner.id} className="hero__partner-wordmark">
                        <span className="hero__partner-name">{partner.name}</span>
                        {partner.subtitle && (
                          <span className="hero__partner-sub">{partner.subtitle}</span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
              {group.id === 'hydration' && (
                <span className="hero__sponsors-break" aria-hidden="true" />
              )}
            </Fragment>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
