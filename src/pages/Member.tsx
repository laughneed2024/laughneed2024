import { ExternalLink } from '../components/ExternalLink';
import { ExternalLinkIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { getMembers } from '../utils/content';
import { usePageSeo } from '../utils/seo';

export function Member() {
  usePageSeo({
    title: 'MEMBER',
    description: '音楽サークル「ラフニ」のメンバー紹介ページです。',
    path: '/member',
  });

  const members = getMembers();

  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="page-header__en">Member</p>
          <h1 className="page-header__title">メンバー紹介</h1>
          <p className="page-header__desc">
            ラフニの制作や活動を担うメンバーをご紹介します。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <Reveal>
            {members.length > 0 ? (
              <div className="member-grid">
                {members.map((member) => (
                  <article key={member.id ?? member.name} className="member-card">
                    <MediaImage
                      src={member.image}
                      alt={member.imageAlt ?? member.name}
                      ratio="square"
                      placeholderLabel="MEMBER"
                    />
                    <div>
                      {member.role && <p className="member-card__role">{member.role}</p>}
                      <h2 className="member-card__name">{member.name}</h2>
                    </div>
                    {member.bio && <p className="member-card__bio">{member.bio}</p>}
                    {member.links && member.links.length > 0 && (
                      <div className="member-card__links">
                        {member.links.map((link) => (
                          <ExternalLink
                            key={`${link.label}-${link.url}`}
                            href={link.url}
                            className="text-link"
                          >
                            <span>{link.label}</span>
                            <ExternalLinkIcon size={11} />
                          </ExternalLink>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <p className="empty-state__title">メンバー情報は準備中です</p>
                <p className="empty-state__text">
                  メンバー情報のご用意ができ次第、こちらに掲載いたします。
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </section>
    </>
  );
}
