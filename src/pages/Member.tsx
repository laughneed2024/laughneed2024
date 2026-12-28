import { useState } from 'react';
import { ExternalLink } from '../components/ExternalLink';
import { ChevronDownIcon, PlayIcon, SocialIcon } from '../components/Icons';
import { MediaImage } from '../components/MediaImage';
import { Reveal } from '../components/Reveal';
import { getMembers } from '../utils/content';
import { usePageSeo } from '../utils/seo';

function getYouTubeEmbedUrl(url?: string): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, '');
    let videoId = '';

    if (host === 'youtu.be') {
      videoId = parsed.pathname.slice(1).split('/')[0] ?? '';
    } else if (host === 'youtube.com' || host === 'm.youtube.com') {
      if (parsed.pathname === '/watch') {
        videoId = parsed.searchParams.get('v') ?? '';
      } else if (parsed.pathname.startsWith('/embed/')) {
        videoId = parsed.pathname.split('/')[2] ?? '';
      } else if (parsed.pathname.startsWith('/shorts/')) {
        videoId = parsed.pathname.split('/')[2] ?? '';
      }
    }

    if (!/^[a-zA-Z0-9_-]{6,20}$/.test(videoId)) return null;
    return `https://www.youtube-nocookie.com/embed/${videoId}`;
  } catch {
    return null;
  }
}

export function Member() {
  usePageSeo({
    title: 'MEMBER',
    description: '音楽サークル「ラフニ」のメンバー紹介ページです。',
    path: '/member',
  });

  const members = getMembers();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleMember = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <>
      <div className="page-header">
        <div className="container">
          <p className="page-header__en">Member</p>
          <h1 className="page-header__title">メンバー紹介</h1>
          <p className="page-header__desc">
            ラフニの制作や活動を担うメンバーをご紹介します。各カードをクリックするとプロフィール詳細が開きます。
          </p>
        </div>
      </div>

      <section className="page-section">
        <div className="container">
          <Reveal>
            {members.length > 0 ? (
              <div className="member-grid">
                {members.map((member, idx) => {
                  const memberKey = member.id ?? `${member.name}-${idx}`;
                  const isOpen = expandedId === memberKey;
                  const panelId = `member-panel-${idx}`;
                  const embedUrl = isOpen ? getYouTubeEmbedUrl(member.videoUrl) : null;

                  return (
                    <article
                      key={memberKey}
                      className={`member-card ${isOpen ? 'is-open' : ''}`.trim()}
                    >
                      <button
                        type="button"
                        className="member-card__trigger"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleMember(memberKey)}
                      >
                        <MediaImage
                          src={member.image}
                          alt={member.imageAlt ?? member.name}
                          ratio="square"
                          placeholderLabel="MEMBER"
                        />
                        <div className="member-card__header">
                          <div>
                            {member.role && (
                              <p className="member-card__role">{member.role}</p>
                            )}
                            <h2 className="member-card__name">{member.name}</h2>
                          </div>
                          <span className="member-card__chevron" aria-hidden="true">
                            <ChevronDownIcon size={16} />
                          </span>
                        </div>
                      </button>

                      <div
                        id={panelId}
                        className={`member-card__panel ${isOpen ? 'is-open' : ''}`.trim()}
                        hidden={!isOpen}
                      >
                        {member.bio && <p className="member-card__bio">{member.bio}</p>}

                        {member.links && member.links.length > 0 && (
                          <div className="member-card__links">
                            {member.links.map((link) => (
                              <ExternalLink
                                key={`${link.label}-${link.url}`}
                                href={link.url}
                                className="member-card__social-link"
                                ariaLabel={`${member.name} の ${link.label}`}
                              >
                                <SocialIcon label={link.label} url={link.url} size={15} />
                                <span>{link.label}</span>
                              </ExternalLink>
                            ))}
                          </div>
                        )}

                        {member.videoUrl && (
                          <div className="member-card__video">
                            <p className="member-card__video-label">
                              <PlayIcon size={12} />
                              <span>紹介動画</span>
                            </p>
                            {embedUrl && (
                              <div className="member-card__embed">
                                <iframe
                                  src={embedUrl}
                                  title={`${member.name} 紹介動画`}
                                  loading="lazy"
                                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  allowFullScreen
                                />
                              </div>
                            )}
                            <ExternalLink href={member.videoUrl} className="text-link">
                              <PlayIcon size={11} />
                              <span>{member.videoLabel ?? '紹介動画を見る'}</span>
                            </ExternalLink>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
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
