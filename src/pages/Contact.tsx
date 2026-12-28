import { ExternalLink } from '../components/ExternalLink';
import { BoothIcon, SocialIcon, XIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { getSiteConfig } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Contact() {
  usePageSeo({
    title: 'CONTACT / SNS',
    description: '音楽サークル「ラフニ」へのお問い合わせ・公式SNSの案内ページです。',
    path: '/contact',
  });

  const config = getSiteConfig();
  const hasEmail = Boolean(config.contact.email);
  const otherContacts = config.contact.otherContacts ?? [];
  const socialLinks = config.socialLinks ?? [];

  return (
    <>
      <div className="page-header">
        <div className="container container--narrow">
          <p className="page-header__en">Contact / SNS</p>
          <h1 className="page-header__title">お問い合わせ・SNS</h1>
          <p className="page-header__desc">
            ラフニへのご連絡・お問い合わせ先と、公式SNSアカウントをご案内します。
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
                      <XIcon size={13} />
                      <span>{config.xLabel ?? '公式Xを見る'}</span>
                    </ExternalLink>
                  </div>
                )}

                {socialLinks
                  .filter((social) => social.url !== config.xUrl)
                  .map((social) => (
                    <div
                      key={`${social.label}-${social.url}`}
                      className="contact-channel"
                    >
                      <span className="contact-channel__label">{social.label}</span>
                      <ExternalLink href={social.url} className="btn-outline">
                        <SocialIcon label={social.label} url={social.url} size={14} />
                        <span>{social.label}</span>
                      </ExternalLink>
                    </div>
                  ))}

                {config.boothUrl && (
                  <div className="contact-channel">
                    <span className="contact-channel__label">Shop</span>
                    <ExternalLink href={config.boothUrl} className="btn-outline">
                      <BoothIcon size={14} />
                      <span>{config.boothLabel ?? 'BOOTH'}</span>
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
                      <SocialIcon label={item.label} url={item.url} size={14} />
                      <span>{item.label}</span>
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
