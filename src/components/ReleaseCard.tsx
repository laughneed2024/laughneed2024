import { Link } from 'react-router-dom';
import { formatDate } from '../utils/content';
import type { ReleaseItem } from '../utils/types';
import { ExternalLink } from './ExternalLink';
import { BoothIcon } from './Icons';
import { MediaImage } from './MediaImage';

interface ReleaseCardProps {
  release: ReleaseItem;
}

export function ReleaseCard({ release }: ReleaseCardProps) {
  return (
    <article className="release-card">
      <Link to={`/discography/${release.slug}`} className="release-card__link">
        <MediaImage
          src={release.jacket}
          alt={`${release.title} ジャケット画像`}
          ratio="square"
          placeholderLabel="JACKET"
          className="release-card__media"
        />
        <div className="release-card__meta">
          <div className="release-card__top-row">
            {release.number && (
              <span className="release-card__number">{release.number}</span>
            )}
            <p className="release-card__date">{formatDate(release.releaseDate)}</p>
          </div>
          <h3 className="release-card__title">{release.title}</h3>
          {release.event && <p className="release-card__event">{release.event}</p>}
        </div>
      </Link>

      {release.booth && (
        <ExternalLink href={release.booth} className="release-card__booth text-link">
          <BoothIcon size={13} />
          <span>BOOTHで購入</span>
        </ExternalLink>
      )}
    </article>
  );
}
