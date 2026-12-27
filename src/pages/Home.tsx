import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from '../components/ExternalLink';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';
import {
  formatDate,
  getEvents,
  getInfoList,
  getLatestRelease,
  getSiteConfig,
} from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Home() {
  const config = getSiteConfig();
  const latestRelease = getLatestRelease();
  const latestInfos = getInfoList().slice(0, 3);
  const { upcoming: upcomingEvents, past: pastEvents } = getEvents();
  const featuredEvents = (upcomingEvents.length > 0 ? upcomingEvents : pastEvents).slice(0, 2);
  const isShowingPastEvents = upcomingEvents.length === 0 && pastEvents.length > 0;

  const [logoError, setLogoError] = useState(false);
  const [kvError, setKvError] = useState(false);

  useEffect(() => {
    setLogoError(false);
  }, [config.logo.image]);

  useEffect(() => {
    setKvError(false);
  }, [config.keyvisual?.image]);

  usePageSeo({ path: '/' });

  const showLogoImage = Boolean(config.logo.image && !logoError);
  const showKvImage = Boolean(config.keyvisual?.image && !kvError);

  return (
    <>
      {/* 2. メインビジュアル */}
      <section className="hero" aria-label="メインビジュアル">
        <div className="hero__visual-bg" aria-hidden="true">
          {showKvImage && (
            <>
              <img
                src={config.keyvisual?.image}
                alt={config.keyvisual?.alt ?? config.siteName}
                className="hero__visual-image"
                onError={() => setKvError(true)}
              />
              <div className="hero__visual-scrim" />
            </>
          )}
        </div>

        <div className="container hero__inner">
          {config.keyvisual?.subtitle && (
            <p className="hero__eyebrow">{config.keyvisual.subtitle}</p>
          )}

          {showLogoImage ? (
            <img
              src={config.logo.image}
              alt={config.logo.alt ?? config.siteName}
              className="hero__logo-image"
              onError={() => setLogoError(true)}
            />
          ) : (
            <h1 className="hero__brand">
              <span className="hero__brand-ja">{config.logo.text}</span>
              {config.logo.subText && (
                <span className="hero__brand-en">{config.logo.subText}</span>
              )}
            </h1>
          )}

          <p className="hero__tagline">{config.tagline}</p>

          {config.keyvisual?.lead && (
            <p className="hero__lead">{config.keyvisual.lead}</p>
          )}

          <div className="hero__actions">
            <Link to="/discography" className="btn-accent">
              <span>DISCOGRAPHY</span>
              <ArrowRightIcon size={13} />
            </Link>
            {config.xUrl && (
              <ExternalLink href={config.xUrl} className="btn-outline">
                <span>公式Xを見る</span>
                <ExternalLinkIcon size={12} />
              </ExternalLink>
            )}
          </div>
        </div>
      </section>

      {/* 3. 活動理念 */}
      <section className="philosophy-section" aria-label="活動理念">
        <div className="container">
          <Reveal>
            <div className="philosophy-box">
              <SectionTitle en="Philosophy" align="center" />
              <p className="philosophy-box__quote">{config.tagline}</p>
              <p className="philosophy-box__desc">
                ラフニは、音楽を通じて生まれる人とのつながりと、
                <br />
                作品に静かに浸る心地よいひとときを届ける音楽サークルです。
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. 最新作品（Discographyから発売日基準で1作品のみ自動取得） */}
      <section className="home-section" aria-label="最新作品">
        <div className="container">
          <Reveal>
            <div className="home-section__header">
              <SectionTitle en="Latest Release" title="最新作品" />
              <Link to="/discography" className="text-link">
                <span>VIEW ALL</span>
                <ArrowRightIcon size={12} />
              </Link>
            </div>

            {latestRelease ? (
              <div className="latest-release">
                <Link
                  to={`/discography/${latestRelease.slug}`}
                  className="latest-release__media-link"
                >
                  <MediaImage
                    src={latestRelease.jacket}
                    alt={`${latestRelease.title} ジャケット画像`}
                    ratio="square"
                    placeholderLabel="JACKET"
                    className="latest-release__media"
                    loading="eager"
                  />
                </Link>

                <div className="latest-release__body">
                  <p className="latest-release__label">New Release</p>
                  <h3 className="latest-release__title">{latestRelease.title}</h3>
                  <div className="latest-release__meta">
                    <span>{formatDate(latestRelease.releaseDate)} Release</span>
                    {latestRelease.event && <span>{latestRelease.event}</span>}
                  </div>
                  {latestRelease.description && (
                    <p className="latest-release__desc">{latestRelease.description}</p>
                  )}
                  <div className="latest-release__actions">
                    <Link
                      to={`/discography/${latestRelease.slug}`}
                      className="btn-accent"
                    >
                      <span>作品詳細へ</span>
                      <ArrowRightIcon size={13} />
                    </Link>
                    {latestRelease.youtube && (
                      <ExternalLink
                        href={latestRelease.youtube}
                        className="btn-outline"
                      >
                        <span>YouTubeで試聴</span>
                        <ExternalLinkIcon size={12} />
                      </ExternalLink>
                    )}
                    {latestRelease.booth && (
                      <ExternalLink
                        href={latestRelease.booth}
                        className="btn-outline"
                      >
                        <span>BOOTHで見る</span>
                        <ExternalLinkIcon size={12} />
                      </ExternalLink>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">作品を準備中です</p>
                <p className="empty-state__text">
                  制作作品が登録されると、発売日を基準に最新の1作品がこちらに自動で表示されます。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 5. INFO・最新のお知らせ */}
      <section className="home-section home-section--tinted" aria-label="最新のお知らせ">
        <div className="container">
          <Reveal>
            <div className="home-section__header">
              <SectionTitle en="Info" title="お知らせ" />
              <Link to="/info" className="text-link">
                <span>VIEW ALL</span>
                <ArrowRightIcon size={12} />
              </Link>
            </div>

            {latestInfos.length > 0 ? (
              <ul className="info-list">
                {latestInfos.map((item) => (
                  <li key={item.id ?? `${item.date}-${item.title}`} className="info-item">
                    <div className="info-item__meta">
                      <span className="info-item__date">{formatDate(item.date)}</span>
                      {item.category && (
                        <span className="category-pill">{item.category}</span>
                      )}
                    </div>
                    <h3 className="info-item__title">{item.title}</h3>
                    {item.link && (
                      <ExternalLink
                        href={item.link}
                        className="text-link info-item__link"
                      >
                        <span>{item.linkLabel ?? '詳しく見る'}</span>
                        <ExternalLinkIcon size={11} />
                      </ExternalLink>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">現在お知らせはありません</p>
                <p className="empty-state__text">
                  新作リリースやイベント参加情報など、最新のお知らせを随時掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 6. イベント参加情報 */}
      <section className="home-section" aria-label="イベント参加情報">
        <div className="container">
          <Reveal>
            <div className="home-section__header">
              <SectionTitle
                en="Event"
                title={isShowingPastEvents ? '過去の参加イベント' : 'イベント参加情報'}
              />
              <Link to="/event" className="text-link">
                <span>VIEW ALL</span>
                <ArrowRightIcon size={12} />
              </Link>
            </div>

            {featuredEvents.length > 0 ? (
              <div className="event-list">
                {featuredEvents.map((event) => (
                  <article key={event.id ?? `${event.date}-${event.name}`} className="event-card">
                    <div className="event-card__body">
                      <div className="event-card__meta-row">
                        <span className="event-card__date">{formatDate(event.date)}</span>
                        <span className="category-pill">
                          {event.status === 'upcoming' ? '開催予定' : '終了'}
                        </span>
                      </div>
                      <h3 className="event-card__title">{event.name}</h3>
                      {(event.venue || event.space) && (
                        <div className="event-card__details">
                          {event.venue && (
                            <div className="event-card__detail-item">
                              <span className="event-card__detail-label">会場</span>
                              <span>{event.venue}</span>
                            </div>
                          )}
                          {event.space && (
                            <div className="event-card__detail-item">
                              <span className="event-card__detail-label">スペース</span>
                              <span>{event.space}</span>
                            </div>
                          )}
                        </div>
                      )}
                      {event.content && (
                        <p className="event-card__content">{event.content}</p>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">イベント参加情報は準備中です</p>
                <p className="empty-state__text">
                  今後の出展予定や過去の参加記録は、決まり次第こちらに掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 7. メンバー紹介への導線 / 8. BLOGへの導線 */}
      <section className="home-section home-section--tinted" aria-label="メンバーとブログへの導線">
        <div className="container">
          <Reveal>
            <div className="gateway-grid">
              <Link to="/member" className="gateway-card">
                <div>
                  <p className="gateway-card__en">Member</p>
                  <h2 className="gateway-card__title">メンバー紹介</h2>
                  <p className="gateway-card__desc">
                    ラフニの制作や活動を支えるメンバーをご紹介します。
                  </p>
                </div>
                <span className="gateway-card__cta">
                  <span>VIEW MEMBERS</span>
                  <ArrowRightIcon size={13} />
                </span>
              </Link>

              <Link to="/blog" className="gateway-card">
                <div>
                  <p className="gateway-card__en">Blog</p>
                  <h2 className="gateway-card__title">ブログ・活動レポート</h2>
                  <p className="gateway-card__desc">
                    noteにて発信する制作の記録や活動レポートをご覧いただけます。
                  </p>
                </div>
                <span className="gateway-card__cta">
                  <span>VIEW BLOG</span>
                  <ArrowRightIcon size={13} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 9. 公式Xへの導線 */}
      {config.xUrl && (
        <section className="connect-band" aria-label="公式Xへの導線">
          <div className="container">
            <Reveal>
              <div className="connect-band__inner">
                <p className="connect-band__en">Connect</p>
                <h2 className="connect-band__title">公式X</h2>
                <p className="connect-band__desc">
                  日々の活動や最新のリリース情報、イベント告知などを発信しています。
                </p>
                <ExternalLink href={config.xUrl} className="btn-accent">
                  <span>{config.xLabel ?? '公式Xを見る'}</span>
                  <ExternalLinkIcon size={12} />
                </ExternalLink>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
