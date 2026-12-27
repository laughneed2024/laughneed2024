import { ReleaseCard } from '../components/ReleaseCard';
import { Reveal } from '../components/Reveal';
import { getReleases } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Discography() {
  usePageSeo({
    title: 'DISCOGRAPHY',
    description: 'ラフニが制作・参加した作品の一覧ページです。',
    path: '/discography',
  });

  const releases = getReleases();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="page-header__en">Discography</p>
          <h1 className="page-header__title">制作作品</h1>
          <p className="page-header__desc">
            ラフニが制作・参加した作品をご紹介します。各作品をクリックすると詳細ページへ移動します。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <Reveal>
            {releases.length > 0 ? (
              <div className="release-grid">
                {releases.map((release) => (
                  <ReleaseCard key={release.slug} release={release} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">作品情報を準備中です</p>
                <p className="empty-state__text">
                  作品が登録されると、正方形ジャケットを中心としたカード一覧として表示され、各作品の専用ページをご覧いただけます。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
