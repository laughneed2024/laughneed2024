import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { getSiteConfig } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Contact() {
  usePageSeo({
    title: 'CONTACT',
    description: '音楽サークル「ラフニ」へのお問い合わせ案内ページです。',
    path: '/contact',
  });

  const config = getSiteConfig();
  const hasEmail = Boolean(config.contact.email);
  const otherContacts = config.contact.otherContacts ?? [];

  return (
    <>
      <div className="page-header">
        <div className="container container--narrow">
          <p className="page-header__en">Contact</p>
          <h1 className="page-header__title">お問い合わせ</h1>
          <p className="page-header__desc">
            ラフニへのご連絡・お問い合わせについてご案内します。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container container--narrow">
          <Reveal>
            <div className="contact-card">
              {config.contact.intro && (
                <p className="contact-card__intro">{config.contact.intro}</p>
              )}

              <div className="contact-card__channels">
                {config.xUrl && (
                  <div className="contact-channel">
                    <span className="contact-channel__label">Official X</span>
                    <ExternalLink href={config.xUrl} className="btn-accent">
                      <span>{config.xLabel ?? '公式Xを見る'}</span>
                      <ExternalLinkIcon size={12} />
                    </ExternalLink>
                  </div>
                )}

                {hasEmail && (
                  <div className="contact-channel">
                    <span className="contact-channel__label">Email</span>
                    <a
                      href={`mailto:${config.contact.email}`}
                      className="text-link"
                    >
                      <span>{config.contact.email}</span>
                    </a>
                  </div>
                )}

                {otherContacts.map((item) => (
                  <div
                    key={`${item.label}-${item.url}`}
                    className="contact-channel"
                  >
                    <span className="contact-channel__label">{item.label}</span>
                    <ExternalLink href={item.url} className="btn-outline">
                      <span>{item.label}</span>
                      <ExternalLinkIcon size={12} />
                    </ExternalLink>
                  </div>
                ))}
              </div>

              {config.contact.note && (
                <p className="contact-card__note">{config.contact.note}</p>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
