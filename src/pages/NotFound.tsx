import { Link } from 'react-router-dom';
import { ArrowLeftIcon } from '../components/Icons';
import { usePageSeo } from '../utils/seo';

export function NotFound() {
  usePageSeo({
    title: 'ページが見つかりません',
    description: 'お探しのページは見つかりませんでした。',
  });

  return (
    <section className="page-section">
      <div className="container">
        <div className="notfound">
          <p className="notfound__code">404</p>
          <p className="notfound__text">お探しのページは見つかりませんでした。</p>
          <Link to="/" className="btn-outline">
            <ArrowLeftIcon size={13} />
            <span>TOPへ戻る</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
