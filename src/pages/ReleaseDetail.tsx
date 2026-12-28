import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from '../components/ExternalLink';
import {
  ArrowLeftIcon,
  BoothIcon,
  DownloadIcon,
  YouTubeIcon,
} from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { formatDate, getReleaseBySlug } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function ReleaseDetail() {
  const { slug } = useParams<{ slug: string }>();
  const release = getReleaseBySlug(slug);

  usePageSeo({
    title: release ? release.title : '作品が見つかりません',
    description: release?.description ?? 'ラフニの作品詳細ページです。',
    path: slug ? `/discography/${slug}` : '/discography',
    ogType: release ? 'music.album' : 'website',
    ogImage: release?.jacket,
  });

  if (!release) {
    return (
      <section className="page-section">
        <div className="container">
          <div className="notfound">
            <p className="notfound__code">404</p>
            <p className="notfound__text">指定された作品は見つかりませんでした。</p>
            <Link to="/discography" className="btn-outline">
              <ArrowLeftIcon size={13} />
              <span>DISCOGRAPHY へ戻る</span>
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const hasActions = Boolean(
    release.youtube || release.booth || release.artworkDownloadUrl,
  );

  return (
    <section className="page-section">
      <div className="container">
        <Link to="/discography" className="release-detail__back">
          <ArrowLeftIcon size={13} />
          <span>BACK TO DISCOGRAPHY</span>
        </Link>

        <Reveal>
          <div className="release-detail__grid">
            <div className="release-detail__jacket-wrap">
              <MediaImage
                src={release.jacket}
                alt={`${release.title} ジャケット画像`}
                ratio="square"
                placeholderLabel="JACKET"
                className="release-detail__jacket"
                loading="eager"
              />
            </div>

            <div className="release-detail__info">
              {release.number && (
                <p className="release-detail__number">{release.number}</p>
              )}
              <h1 className="release-detail__title">{release.title}</h1>

              <div className="release-detail__specs">
                <p>発売日：{formatDate(release.releaseDate)}</p>
                {release.event && <p>頒布イベント：{release.event}</p>}
              </div>

              {release.description && (
                <p className="release-detail__description">{release.description}</p>
              )}

              {hasActions && (
                <div className="release-detail__actions">
                  {release.youtube && (
                    <ExternalLink href={release.youtube} className="btn-accent">
                      <YouTubeIcon size={15} />
                      <span>YouTubeで試聴</span>
                    </ExternalLink>
                  )}
                  {release.booth && (
                    <ExternalLink href={release.booth} className="btn-outline">
                      <BoothIcon size={14} />
                      <span>BOOTHで購入</span>
                    </ExternalLink>
                  )}
                  {release.artworkDownloadUrl && (
                    <ExternalLink
                      href={release.artworkDownloadUrl}
                      className="btn-outline"
                    >
                      <DownloadIcon size={14} />
                      <span>
                        {release.artworkDownloadLabel ?? 'アートワークをダウンロード'}
                      </span>
                    </ExternalLink>
                  )}
                </div>
              )}
            </div>
          </div>

          {release.tracks && release.tracks.length > 0 && (
            <div className="release-detail__block">
              <h2 className="release-detail__block-title">Tracklist</h2>
              <ol className="tracklist">
                {release.tracks.map((track) => (
                  <li key={`${track.number}-${track.title}`} className="tracklist__item">
                    <div className="tracklist__main">
                      <span className="tracklist__num">
                        {String(track.number).padStart(2, '0')}
                      </span>
                      <span className="tracklist__title">{track.title}</span>
                    </div>
                    {track.youtube && (
                      <ExternalLink href={track.youtube} className="text-link">
                        <YouTubeIcon size={13} />
                        <span>試聴</span>
                      </ExternalLink>
                    )}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {release.credits && release.credits.length > 0 && (
            <div className="release-detail__block">
              <h2 className="release-detail__block-title">Credits</h2>
              <dl className="credit-list">
                {release.credits.map((credit, index) => (
                  <div
                    key={`${credit.role}-${credit.name}-${index}`}
                    className="credit-list__item"
                  >
                    <dt className="credit-list__role">{credit.role}</dt>
                    <dd className="credit-list__name">{credit.name}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
