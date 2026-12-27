import { useMemo, useState } from 'react';
import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { Reveal } from '../components/Reveal';
import { formatDate, getInfoList } from '../utils/content';
import { usePageSeo } from '../utils/seo';

const ALL_CATEGORY = 'ALL';

export function Info() {
  usePageSeo({
    title: 'INFO',
    description: 'ラフニからのお知らせ、新作リリース情報、イベント参加情報をご案内します。',
    path: '/info',
  });

  const infoList = useMemo(() => getInfoList(), []);
  const categories = useMemo(() => {
    const set = new Set<string>();
    infoList.forEach((item) => {
      if (item.category) set.add(item.category);
    });
    return Array.from(set);
  }, [infoList]);

  const [activeCategory, setActiveCategory] = useState<string>(ALL_CATEGORY);

  const filteredList = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) return infoList;
    return infoList.filter((item) => item.category === activeCategory);
  }, [infoList, activeCategory]);

  return (
    <>
      <div className="page-header">
        <div className="container container--narrow">
          <p className="page-header__en">Info</p>
          <h1 className="page-header__title">お知らせ</h1>
          <p className="page-header__desc">
            新作リリース情報、イベント参加情報、企画告知など、ラフニからの最新のお知らせを掲載しています。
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
                  すべて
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

            {filteredList.length > 0 ? (
              <ul className="info-list">
                {filteredList.map((item) => (
                  <li key={item.id ?? `${item.date}-${item.title}`} className="info-item">
                    <div className="info-item__meta">
                      <time className="info-item__date" dateTime={item.date}>
                        {formatDate(item.date)}
                      </time>
                      {item.category && (
                        <span className="category-pill">{item.category}</span>
                      )}
                    </div>
                    <h2 className="info-item__title">{item.title}</h2>
                    {item.body && <p className="info-item__body">{item.body}</p>}
                    {item.link && (
                      <ExternalLink
                        href={item.link}
                        className="text-link info-item__link"
                      >
                        <span>{item.linkLabel ?? '関連リンクを見る'}</span>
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
                  新しいお知らせが公開され次第、日付・表示順に応じてこちらへ掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
