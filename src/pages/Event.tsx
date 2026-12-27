import { Link } from 'react-router-dom';
import { ExternalLink } from '../components/ExternalLink';
import { ArrowRightIcon, ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { SectionTitle } from '../components/SectionTitle';
import { formatDate, getEvents, getReleaseBySlug } from '../utils/content';
import { usePageSeo } from '../utils/seo';
import type { EventItem } from '../utils/types';

function EventCard({ event }: { event: EventItem }) {
  const relatedRelease = event.relatedReleaseSlug
    ? getReleaseBySlug(event.relatedReleaseSlug)
    : undefined;
  const relatedLabel = event.relatedReleaseTitle ?? relatedRelease?.title;
  const hasImage = Boolean(event.image);

  return (
    <article className={`event-card ${hasImage ? 'event-card--with-image' : ''}`.trim()}>
      {hasImage && (
        <MediaImage
          src={event.image}
          alt={event.imageAlt ?? event.name}
          ratio="landscape"
          placeholderLabel="EVENT"
        />
      )}

      <div className="event-card__body">
        <div className="event-card__meta-row">
          <time className="event-card__date" dateTime={event.date}>
            {formatDate(event.date)}
          </time>
          <span className="category-pill">
            {event.status === 'upcoming' ? '開催予定' : '参加済み'}
          </span>
        </div>

        <h3 className="event-card__title">{event.name}</h3>

        {(event.venue || event.space || relatedLabel) && (
          <div className="event-card__details">
            {event.venue && (
              <div className="event-card__detail-item">
                <span className="event-card__detail-label">会場</span>
                <span>{event.venue}</span>
              </div>
            )}
            {event.space && (
              <div className="event-card__detail-item">
                <span className="event-card__detail-label">スペース番号</span>
                <span>{event.space}</span>
              </div>
            )}
            {relatedLabel && (
              <div className="event-card__detail-item">
                <span className="event-card__detail-label">関連作品</span>
                {relatedRelease ? (
                  <Link
                    to={`/discography/${relatedRelease.slug}`}
                    className="text-link"
                  >
                    <span>{relatedLabel}</span>
                    <ArrowRightIcon size={11} />
                  </Link>
                ) : (
                  <span>{relatedLabel}</span>
                )}
              </div>
            )}
          </div>
        )}

        {event.content && <p className="event-card__content">{event.content}</p>}

        {event.link && (
          <div className="event-card__links">
            <ExternalLink href={event.link} className="btn-outline">
              <span>{event.linkLabel ?? 'イベント公式サイト'}</span>
              <ExternalLinkIcon size={12} />
            </ExternalLink>
          </div>
        )}
      </div>
    </article>
  );
}

export function Event() {
  usePageSeo({
    title: 'EVENT',
    description: 'ラフニのイベント参加予定および過去の参加イベント情報です。',
    path: '/event',
  });

  const { all, upcoming, past } = getEvents();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="page-header__en">Event</p>
          <h1 className="page-header__title">イベント参加情報</h1>
          <p className="page-header__desc">
            これから参加予定のイベントと、過去に参加したイベントの記録をご案内します。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <Reveal>
            {all.length === 0 ? (
              <div className="empty-state">
                <p className="empty-state__title">イベント情報は準備中です</p>
                <p className="empty-state__text">
                  今後の参加予定や過去のイベント情報は、決まり次第こちらに掲載いたします。
                </p>
              </div>
            ) : (
              <>
                {upcoming.length > 0 && (
                  <div className="event-group">
                    <SectionTitle en="Upcoming" title="開催予定のイベント" />
                    <div className="event-list">
                      {upcoming.map((event) => (
                        <EventCard
                          key={event.id ?? `${event.date}-${event.name}`}
                          event={event}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {past.length > 0 && (
                  <div className="event-group">
                    <SectionTitle en="Archive" title="過去の参加イベント" />
                    <div className="event-list">
                      {past.map((event) => (
                        <EventCard
                          key={event.id ?? `${event.date}-${event.name}`}
                          event={event}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
