import { ExternalLink } from '../components/ExternalLink';
import { NoteIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { formatDate, getBlogData } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Note() {
  usePageSeo({
    title: 'ラフニノオト',
    description: 'ラフニのブログ・活動レポート「ラフニノオト」のご案内です。noteにて記事を発信しています。',
    path: '/note',
  });

  const blog = getBlogData();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="page-header__en">LaughNeed Note</p>
          <h1 className="page-header__title">ラフニノオト</h1>
          <p className="page-header__desc">
            ラフニのブログや制作レポートは、noteにて公開しています。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <Reveal>
            {(blog.description || blog.noteUrl) && (
              <div className="blog-intro">
                {blog.description && (
                  <p className="blog-intro__text">{blog.description}</p>
                )}
                {blog.noteUrl && (
                  <ExternalLink href={blog.noteUrl} className="btn-accent">
                    <NoteIcon size={14} />
                    <span>{blog.noteLabel ?? 'note'} を開く</span>
                  </ExternalLink>
                )}
              </div>
            )}

            {blog.posts.length > 0 ? (
              <div className="blog-grid">
                {blog.posts.map((post) => {
                  const content = (
                    <>
                      <MediaImage
                        src={post.thumbnail}
                        alt={post.thumbnailAlt ?? post.title}
                        ratio="wide"
                        placeholderLabel="NOTE"
                      />
                      {post.date && (
                        <time className="blog-card__date" dateTime={post.date}>
                          {formatDate(post.date)}
                        </time>
                      )}
                      <h2 className="blog-card__title">{post.title}</h2>
                      {post.summary && (
                        <p className="blog-card__summary">{post.summary}</p>
                      )}
                    </>
                  );

                  return post.url ? (
                    <ExternalLink
                      key={post.id ?? post.title}
                      href={post.url}
                      className="blog-card"
                    >
                      {content}
                    </ExternalLink>
                  ) : (
                    <article key={post.id ?? post.title} className="blog-card">
                      {content}
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">記事は準備中です</p>
                <p className="empty-state__text">
                  {blog.noteUrl
                    ? '公開された記事はnoteにてご覧いただけます。'
                    : 'note公式アカウントや公開記事の準備が整い次第、こちらに掲載いたします。'}
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
