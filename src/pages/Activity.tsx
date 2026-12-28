import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, RefreshIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { useActivityData } from '../hooks/useActivityData';
import { formatDate } from '../utils/content';
import { usePageSeo } from '../utils/seo';

const ALL_CATEGORY = 'ALL';
const DEFAULT_CATEGORIES = ['INFO', 'EVENT', 'NEWS', 'REPORT'];

export function Activity() {
  usePageSeo({
    title: 'ACTIVITY',
    description: 'ラフニのお知らせ・イベント参加情報・活動レポートをまとめてご案内します。',
    path: '/activity',
  });

  const { items, loading, error, source, reload } = useActivityData();
  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);

  const categories = useMemo(() => {
    const present = new Set<string>();
    items.forEach((item) => {
      if (item.category) present.add(item.category.toUpperCase());
    });
    const ordered = DEFAULT_CATEGORIES.filter((cat) => present.has(cat));
    const extras = Array.from(present).filter((cat) => !DEFAULT_CATEGORIES.includes(cat));
    return [...ordered, ...extras];
  }, [items]);

  const filteredItems = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) return items;
    return items.filter((item) => item.category.toUpperCase() === activeCategory);
  }, [items, activeCategory]);

  return (
    <>
      <div className="page-header">
        <div className="container container--narrow">
          <p className="page-header__en">Activity</p>
          <h1 className="page-header__title">活動情報</h1>
          <p className="page-header__desc">
            INFO・EVENT・NEWS・REPORT など、ラフニの最新情報やイベント参加記録をまとめて掲載しています。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container container--narrow">
          <Reveal>
            {categories.length > 0 && (
              <div className="category-filter" role="tablist" aria-label="カテゴリー絞り込み">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === ALL_CATEGORY}
                  className={`category-filter__btn ${
                    activeCategory === ALL_CATEGORY ? 'is-active' : ''
                  }`.trim()}
                  onClick={() => setActiveCategory(ALL_CATEGORY)}
                >
                  ALL
                </button>
                {categories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={activeCategory === category}
                    className={`category-filter__btn ${
                      activeCategory === category ? 'is-active' : ''
                    }`.trim()}
                    onClick={() => setActiveCategory(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
            )}

            {error && (
              <div className="status-banner status-banner--error" role="alert">
                <p className="status-banner__text">
                  {error}
                  {source === 'fallback' && '（保存済みの情報を表示しています）'}
                </p>
                <button type="button" className="btn-outline status-banner__btn" onClick={reload}>
                  <RefreshIcon size={12} />
                  <span>再試行</span>
                </button>
              </div>
            )}

            {loading ? (
              <div className="empty-state" aria-busy="true">
                <p className="empty-state__title">読み込み中です...</p>
                <p className="empty-state__text">最新の活動情報を取得しています。</p>
              </div>
            ) : filteredItems.length > 0 ? (
              <ul className="activity-list">
                {filteredItems.map((item) => (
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
                        {item.kind === 'event' && item.eventState && (
                          <span className="activity-row__state">
                            {item.eventState === 'upcoming' ? '開催予定' : '終了'}
                          </span>
                        )}
                      </div>

                      <div className="activity-row__body">
                        <h2 className="activity-row__title">{item.title}</h2>
                        {(item.venue || item.space) && (
                          <p className="activity-row__sub">
                            {[item.venue, item.space].filter(Boolean).join(' / ')}
                          </p>
                        )}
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
                <p className="empty-state__title">現在表示できる活動情報はありません</p>
                <p className="empty-state__text">
                  新しいお知らせやイベント参加情報が公開され次第、こちらに掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
