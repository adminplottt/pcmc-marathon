import { useState } from 'react';
import { ROUTES_SECTION_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import RouteModal from './RouteModal.jsx';
import './RoutesSection.css';

function RoutesSection() {
  const [selectedRoute, setSelectedRoute] = useState(null);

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
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </div>
                <button
                  type="button"
                  className="routes__card-link"
                  onClick={() => setSelectedRoute(route)}
                >
                  {ROUTES_SECTION_CONTENT.cardActionLabel}
                </button>
              </article>
            );
          })}
        </div>
      </div>

      <RouteModal route={selectedRoute} onClose={() => setSelectedRoute(null)} />
    </section>
  );
}

export default RoutesSection;
