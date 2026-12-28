import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from '../components/ExternalLink';
import {
  ArrowRightIcon,
  BoothIcon,
  DownloadIcon,
  XIcon,
  YouTubeIcon,
} from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';
import { useActivityData } from '../hooks/useActivityData';
import { formatDate, getLatestRelease, getSiteConfig } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Home() {
  const config = getSiteConfig();
  const latestRelease = getLatestRelease();
  const { items: activityItems, loading: activityLoading } = useActivityData();
  const latestActivities = activityItems.slice(0, 4);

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
      {/* 1. メインビジュアル */}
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
                <XIcon size={13} />
                <span>公式Xを見る</span>
              </ExternalLink>
            )}
          </div>
        </div>
      </section>

      {/* 2. 活動理念 */}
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

      {/* 3. 最新作品（Discographyから発売日基準で1作品のみ自動取得） */}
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
                  <div className="latest-release__label-row">
                    <p className="latest-release__label">New Release</p>
                    {latestRelease.number && (
                      <span className="release-card__number">{latestRelease.number}</span>
                    )}
                  </div>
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
                        <YouTubeIcon size={14} />
                        <span>YouTubeで試聴</span>
                      </ExternalLink>
                    )}
                    {latestRelease.booth && (
                      <ExternalLink
                        href={latestRelease.booth}
                        className="btn-outline"
                      >
                        <BoothIcon size={14} />
                        <span>BOOTHで購入</span>
                      </ExternalLink>
                    )}
                    {latestRelease.artworkDownloadUrl && (
                      <ExternalLink
                        href={latestRelease.artworkDownloadUrl}
                        className="btn-outline"
                      >
                        <DownloadIcon size={13} />
                        <span>{latestRelease.artworkDownloadLabel ?? 'アートワーク DL'}</span>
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

      {/* 4. ACTIVITY（INFO・EVENT統合） */}
      <section className="home-section home-section--tinted" aria-label="最新の活動情報">
        <div className="container">
          <Reveal>
            <div className="home-section__header">
              <SectionTitle en="Activity" title="活動情報・お知らせ" />
              <Link to="/activity" className="text-link">
                <span>VIEW ALL</span>
                <ArrowRightIcon size={12} />
              </Link>
            </div>

            {activityLoading ? (
              <div className="empty-state" aria-busy="true">
                <p className="empty-state__title">読み込み中です...</p>
                <p className="empty-state__text">最新の活動情報を取得しています。</p>
              </div>
            ) : latestActivities.length > 0 ? (
              <ul className="activity-list">
                {latestActivities.map((item) => (
                  <li key={`${item.kind}-${item.id}`} className="activity-list__item">
                    <Link
                      to={`/activity/${encodeURIComponent(item.id)}`}
                      className="activity-row"
                    >
                      <div className="activity-row__meta">
                        <time className="activity-row__date" dateTime={item.date}>
                          {formatDate(item.date)}
                        </time>
                        <span className="category-pill">{item.category}</span>
                      </div>
                      <div className="activity-row__body">
                        <h3 className="activity-row__title">{item.title}</h3>
                      </div>
                      <span className="activity-row__arrow" aria-hidden="true">
                        <ArrowRightIcon size={14} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">現在活動情報はありません</p>
                <p className="empty-state__text">
                  新作リリースやイベント参加情報など、最新のお知らせを随時掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* 5. MEMBER / ラフニノオト 導線 */}
      <section className="home-section" aria-label="メンバーとラフニノオトへの導線">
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

              <Link to="/note" className="gateway-card">
                <div>
                  <p className="gateway-card__en">LaughNeed Note</p>
                  <h2 className="gateway-card__title">ラフニノオト</h2>
                  <p className="gateway-card__desc">
                    noteにて発信する制作の記録や活動レポートをご覧いただけます。
                  </p>
                </div>
                <span className="gateway-card__cta">
                  <span>READ NOTE</span>
                  <ArrowRightIcon size={13} />
                </span>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. 公式Xへの導線 */}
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
                  <XIcon size={13} />
                  <span>{config.xLabel ?? '公式Xを見る'}</span>
                </ExternalLink>
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
