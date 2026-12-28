import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { getSiteConfig } from '../utils/content';
import { ExternalLink } from './ExternalLink';
import { BoothIcon, SocialIcon } from './Icons';
import { Navigation } from './Navigation';

export function Header() {
  const config = getSiteConfig();
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    setLogoError(false);
  }, [config.logo.image]);

  useEffect(() => {
    if (!isMenuOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const showLogoImage = Boolean(config.logo.image && !logoError);

  return (
    <>
      <header
        className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${
          isMenuOpen ? 'is-menu-open' : ''
        }`.trim()}
      >
        <div className="site-header__inner">
          <Link
            to="/"
            className="site-logo"
            aria-label={`${config.siteName} トップページへ`}
            onClick={() => setIsMenuOpen(false)}
          >
            {showLogoImage ? (
              <img
                src={config.logo.image}
                alt={config.logo.alt ?? config.siteName}
                className="site-logo__image"
                onError={() => setLogoError(true)}
              />
            ) : (
              <>
                <span className="site-logo__text">{config.logo.text}</span>
                {config.logo.subText && (
                  <span className="site-logo__sub">{config.logo.subText}</span>
                )}
              </>
            )}
          </Link>

          <div className="site-header__right">
            <Navigation variant="desktop" />
            {config.boothUrl && (
              <ExternalLink
                href={config.boothUrl}
                className="site-header__booth"
                ariaLabel={`${config.boothLabel ?? 'BOOTH'} を新しいタブで開く`}
              >
                <BoothIcon size={14} />
                <span>{config.boothLabel ?? 'BOOTH'}</span>
              </ExternalLink>
            )}
          </div>

          <button
            type="button"
            className={`menu-toggle ${isMenuOpen ? 'is-open' : ''}`.trim()}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={isMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            onClick={() => setIsMenuOpen((prev) => !prev)}
          >
            <span className="menu-toggle__box" aria-hidden="true">
              <span className="menu-toggle__line" />
              <span className="menu-toggle__line" />
              <span className="menu-toggle__line" />
            </span>
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation"
        className={`mobile-menu ${isMenuOpen ? 'is-open' : ''}`.trim()}
        aria-hidden={!isMenuOpen}
      >
        <Navigation
          variant="mobile"
          isOpen={isMenuOpen}
          onNavigate={() => setIsMenuOpen(false)}
        />

        <div className="mobile-menu__footer">
          <p className="mobile-menu__tagline">{config.tagline}</p>
          <div className="mobile-menu__social" aria-label="SNS・ショップリンク">
            {config.boothUrl && (
              <ExternalLink
                href={config.boothUrl}
                className="mobile-menu__social-link"
              >
                <BoothIcon size={15} />
                <span>{config.boothLabel ?? 'BOOTH'}</span>
              </ExternalLink>
            )}
            {config.socialLinks?.map((social) => (
              <ExternalLink
                key={`${social.label}-${social.url}`}
                href={social.url}
                className="mobile-menu__social-link"
              >
                <SocialIcon label={social.label} url={social.url} size={15} />
                <span>{social.label}</span>
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
