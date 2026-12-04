import { Link } from 'react-router-dom';
import { HERO_CONTENT, ROUTES } from '@/constants';
import { getImageAsset } from '@/utils/assets.js';
import Button from '@/components/common/Button';
import './Navbar.css';

function Navbar() {
  const logoSrc = getImageAsset(HERO_CONTENT.brandLogoFile);

  return (
    <header className="navbar" aria-label="Primary navigation">
      <div className="navbar__inner">
        <Link className="navbar__brand" to={ROUTES.HOME} aria-label={HERO_CONTENT.brandLogoAlt}>
          {logoSrc ? (
            <img
              className="navbar__logo"
              src={logoSrc}
              alt={HERO_CONTENT.brandLogoAlt}
              width={157}
              height={39}
            />
          ) : (
            <span className="navbar__logo-fallback">{HERO_CONTENT.brandLogoAlt}</span>
          )}
        </Link>

        <Button
          variant="nav"
          href={HERO_CONTENT.registrationUrl}
          className="navbar__cta"
        >
          {HERO_CONTENT.ctaLabel}
        </Button>
      </div>
    </header>
  );
}

export default Navbar;
