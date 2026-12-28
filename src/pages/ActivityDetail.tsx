import { Link, useParams } from 'react-router-dom';
import { ExternalLink } from '../components/ExternalLink';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ExternalLinkIcon,
  RefreshIcon,
} from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { useActivityData } from '../hooks/useActivityData';
import { formatDate, getReleaseBySlug } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function ActivityDetail() {
  const { id } = useParams<{ id: string }>();
  const decodedId = id ? decodeURIComponent(id) : '';
  const { items, loading, error, reload } = useActivityData();

  const item = items.find((entry) => entry.id === decodedId);
  const relatedRelease = item?.relatedReleaseSlug
    ? getReleaseBySlug(item.relatedReleaseSlug)
    : undefined;

  usePageSeo({
    title: item ? item.title : 'ACTIVITY',
    description: item?.content ?? 'ラフニの活動情報詳細ページです。',
    path: id ? `/activity/${encodeURIComponent(decodedId)}` : '/activity',
    ogType: 'article',
  });

  return (
    <section className="page-section">
      <div className="container container--narrow">
        <Link to="/activity" className="release-detail__back">
          <ArrowLeftIcon size={13} />
          <span>BACK TO ACTIVITY</span>
        </Link>

        {error && (
          <div className="status-banner status-banner--error" role="alert">
            <p className="status-banner__text">{error}</p>
            <button type="button" className="btn-outline status-banner__btn" onClick={reload}>
              <RefreshIcon size={12} />
              <span>再試行</span>
            </button>
          </div>
        )}

        {loading ? (
          <div className="empty-state" aria-busy="true">
            <p className="empty-state__title">読み込み中です...</p>
            <p className="empty-state__text">詳細情報を取得しています。</p>
          </div>
        ) : !item ? (
          <div className="notfound">
            <p className="notfound__code">404</p>
            <p className="notfound__text">指定された活動情報は見つかりませんでした。</p>
            <Link to="/activity" className="btn-outline">
              <ArrowLeftIcon size={13} />
              <span>ACTIVITY へ戻る</span>
            </Link>
          </div>
        ) : (
          <Reveal>
            <article className="activity-detail">
              <div className="activity-detail__meta">
                <time className="activity-detail__date" dateTime={item.date}>
                  {formatDate(item.date)}
                </time>
                <span className="category-pill">{item.category}</span>
                {item.kind === 'event' && item.eventState && (
                  <span className="activity-row__state">
                    {item.eventState === 'upcoming' ? '開催予定' : '終了'}
                  </span>
                )}
              </div>

              <h1 className="activity-detail__title">{item.title}</h1>

              {(item.venue || item.space || relatedRelease || item.relatedReleaseTitle) && (
                <dl className="activity-detail__specs">
                  {item.kind === 'event' && (
                    <div className="activity-detail__spec-item">
                      <dt>開催日</dt>
                      <dd>{formatDate(item.date)}</dd>
                    </div>
                  )}
                  {item.venue && (
                    <div className="activity-detail__spec-item">
                      <dt>会場</dt>
                      <dd>{item.venue}</dd>
                    </div>
                  )}
                  {item.space && (
                    <div className="activity-detail__spec-item">
                      <dt>スペース番号</dt>
                      <dd>{item.space}</dd>
                    </div>
                  )}
                  {(relatedRelease || item.relatedReleaseTitle) && (
                    <div className="activity-detail__spec-item">
                      <dt>関連作品</dt>
                      <dd>
                        {relatedRelease ? (
                          <Link
                            to={`/discography/${relatedRelease.slug}`}
                            className="text-link"
                          >
                            <span>{item.relatedReleaseTitle ?? relatedRelease.title}</span>
                            <ArrowRightIcon size={11} />
                          </Link>
                        ) : (
                          <span>{item.relatedReleaseTitle}</span>
                        )}
                      </dd>
                    </div>
                  )}
                </dl>
              )}

              {item.content && <p className="activity-detail__body">{item.content}</p>}

              {item.url && (
                <div className="activity-detail__actions">
                  <ExternalLink href={item.url} className="btn-accent">
                    <span>{item.urlLabel ?? '関連リンクを見る'}</span>
                    <ExternalLinkIcon size={12} />
                  </ExternalLink>
                </div>
              )}
            </article>
          </Reveal>
        )}
      </div>
    </section>
  );
}
