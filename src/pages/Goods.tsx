import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { getGoodsData } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Goods() {
  usePageSeo({
    title: 'GOODS',
    description: 'ラフニのグッズ情報ページです。',
    path: '/goods',
  });

  const goods = getGoodsData();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="page-header__en">Goods</p>
          <h1 className="page-header__title">グッズ</h1>
          <p className="page-header__desc">
            ラフニのグッズ情報や頒布アイテムをご案内します。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <Reveal>
            {goods.shopUrl && (
              <div className="goods-shop-bar">
                <ExternalLink href={goods.shopUrl} className="btn-accent">
                  <span>{goods.shopLabel ?? 'BOOTH'} を見る</span>
                  <ExternalLinkIcon size={12} />
                </ExternalLink>
              </div>
            )}

            {goods.items.length > 0 ? (
              <div className="goods-grid">
                {goods.items.map((item) => (
                  <article key={item.id ?? item.name} className="goods-card">
                    <MediaImage
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      ratio="square"
                      placeholderLabel="GOODS"
                    />
                    <h2 className="goods-card__name">{item.name}</h2>
                    {item.price && <p className="goods-card__price">{item.price}</p>}
                    {item.description && (
                      <p className="goods-card__desc">{item.description}</p>
                    )}
                    {item.url && (
                      <ExternalLink href={item.url} className="text-link">
                        <span>{item.linkLabel ?? '購入ページを見る'}</span>
                        <ExternalLinkIcon size={11} />
                      </ExternalLink>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">現在取り扱い中のグッズはありません</p>
                <p className="empty-state__text">
                  グッズの頒布・販売が決まりましたら、こちらへ掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
