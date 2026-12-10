import { SPONSORS_CONTENT } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import './SponsorsSection.css';

function PartnerGroupRow({ groups, className }) {
  return (
    <div className={className}>
      {groups.map((group) => (
        <div
          key={group.id}
          className={`sponsors__partner-box sponsors__partner-box--${group.id}`}
        >
          {group.heading && (
            <h3 className="sponsors__subheading">{group.heading}</h3>
          )}
          <div className={`sponsors__partner-logos sponsors__partner-logos--${group.id}`}>
            {group.partners.map((partner) => {
              const logoSrc = getImageAsset(partner.imageFile);
              return logoSrc ? (
                <img
                  key={partner.id}
                  src={logoSrc}
                  alt={partner.name}
                  className={`sponsors__partner-logo ${partner.variantClass}`}
                  loading="lazy"
                  decoding="async"
                />
              ) : null;
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

function SponsorsSection() {
  return (
    <section className="sponsors" aria-labelledby="sponsors-heading">
      <svg
        className="sponsors__bg-stars"
        viewBox="0 0 1280 470"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="xMidYMid slice"
      >
        <polygon
          points="190,18 228,136 352,136 252,208 290,326 190,254 90,326 128,208 28,136 152,136"
          fill="rgba(255, 255, 255, 0.04)"
        />
        <polygon
          points="1055,0 1108,148 1265,148 1138,238 1188,386 1055,296 922,386 972,238 845,148 1002,148"
          fill="rgba(255, 255, 255, 0.04)"
        />
      </svg>

      <div className="sponsors__card">
        <PartnerGroupRow
          groups={SPONSORS_CONTENT.topPartners}
          className="sponsors__row-top"
        />

        <h2 id="sponsors-heading" className="sponsors__heading">
          {SPONSORS_CONTENT.heading}
        </h2>

        <div className="sponsors__row-primary">
          {SPONSORS_CONTENT.associateSponsors.map((sponsor) => {
            const logoSrc = getImageAsset(sponsor.imageFile);
            return logoSrc ? (
              <img
                key={sponsor.id}
                src={logoSrc}
                alt={sponsor.name}
                className={`sponsors__logo ${sponsor.variantClass}`}
                loading="lazy"
                decoding="async"
              />
            ) : null;
          })}
        </div>

        <PartnerGroupRow
          groups={SPONSORS_CONTENT.bottomPartners}
          className="sponsors__row-bottom"
        />
      </div>
    </section>
  );
}

export default SponsorsSection;
