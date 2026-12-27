import { Link } from 'react-router-dom';
import { getSiteConfig } from '../utils/content';
import { ExternalLink } from './ExternalLink';
import { ExternalLinkIcon } from './Icons';
import { NAV_ITEMS } from './Navigation';

export function Footer() {
  const config = getSiteConfig();
  const socialLinks = config.socialLinks ?? [];
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand-block">
            <Link to="/" className="site-footer__brand">
              <span>{config.siteName}</span>
              <span className="site-footer__brand-en">{config.siteNameEn}</span>
            </Link>
            <p className="site-footer__tagline">{config.tagline}</p>
          </div>

          <nav className="site-footer__nav" aria-label="フッターナビゲーション">
            {NAV_ITEMS.map((item) => (
              <Link key={item.to} to={item.to} className="site-footer__nav-link">
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="site-footer__bottom">
          {socialLinks.length > 0 ? (
            <ul className="site-footer__social" aria-label="SNSリンク">
              {socialLinks.map((social) => (
                <li key={`${social.label}-${social.url}`}>
                  <ExternalLink
                    href={social.url}
                    className="site-footer__social-link"
                  >
                    <span>{social.label}</span>
                    <ExternalLinkIcon size={11} />
                  </ExternalLink>
                </li>
              ))}
            </ul>
          ) : (
            <div />
          )}

          <p className="site-footer__copy">
            &copy; {currentYear} {config.copyrightOwner}
          </p>
        </div>
      </div>
    </footer>
  );
}
