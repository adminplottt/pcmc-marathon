import { ROUTES_SECTION_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import './RoutesSection.css';

function RoutesSection() {
  return (
    <section className="routes" aria-labelledby="routes-heading">
      <div className="routes__inner">
        <div className="routes__header">
          <h2 id="routes-heading" className="routes__heading">
            {ROUTES_SECTION_CONTENT.heading}
          </h2>

          <div className="routes__intro">
            <p className="routes__description">
              {ROUTES_SECTION_CONTENT.description}
            </p>
            <a
              className="routes__register-link"
              href={ROUTES_SECTION_CONTENT.registrationUrl}
            >
              {ROUTES_SECTION_CONTENT.ctaLabel}
            </a>
          </div>
        </div>

        <div className="routes__grid">
          {ROUTES_SECTION_CONTENT.routes.map((route) => {
            const mascotSrc = getImageAsset(route.imageFile);
            return (
              <article key={route.id} className="routes__card">
                <div className="routes__media-box">
                  {mascotSrc && (
                    <img
                      src={mascotSrc}
                      alt={route.label}
                      className={`routes__mascot ${route.variantClass}`}
                    />
                  )}
                </div>
                <a className="routes__card-link" href={route.href}>
                  {ROUTES_SECTION_CONTENT.cardActionLabel}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default RoutesSection;
