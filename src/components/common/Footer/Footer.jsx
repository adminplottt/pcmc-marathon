import { FOOTER_CONTENT } from '@/constants';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__divider" aria-hidden="true" />
        <div className="footer__bottom">
          <p className="footer__copyright">{FOOTER_CONTENT.copyright}</p>
          <nav className="footer__links" aria-label="Legal">
            {FOOTER_CONTENT.links.map((link) => (
              <a key={link.id} className="footer__link" href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
