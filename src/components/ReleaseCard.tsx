import { Link } from 'react-router-dom';
import { formatDate } from '../utils/content';
import type { ReleaseItem } from '../utils/types';
import { MediaImage } from './MediaImage';

interface ReleaseCardProps {
  release: ReleaseItem;
}

export function ReleaseCard({ release }: ReleaseCardProps) {
  return (
    <Link to={`/discography/${release.slug}`} className="release-card">
      <MediaImage
        src={release.jacket}
        alt={`${release.title} ジャケット画像`}
        ratio="square"
        placeholderLabel="JACKET"
        className="release-card__media"
      />
      <div className="release-card__meta">
        <p className="release-card__date">{formatDate(release.releaseDate)}</p>
        <h3 className="release-card__title">{release.title}</h3>
        {release.event && <p className="release-card__event">{release.event}</p>}
      </div>
    </Link>
  );
}
