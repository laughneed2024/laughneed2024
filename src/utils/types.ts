export interface ExternalLinkItem {
  label: string;
  url: string;
}

export interface ActivityApiConfig {
  endpoint?: string;
  cacheTtlMinutes?: number;
}

export interface SiteConfig {
  siteName: string;
  siteNameEn: string;
  tagline: string;
  siteDescription: string;
  siteUrl?: string;
  ogImage?: string;
  logo: {
    text: string;
    subText?: string;
    image?: string;
    alt?: string;
  };
  keyvisual?: {
    image?: string;
    alt?: string;
    subtitle?: string;
    lead?: string;
  };
  xUrl?: string;
  xLabel?: string;
  boothUrl?: string;
  boothLabel?: string;
  activityApi?: ActivityApiConfig;
  contact: {
    email?: string;
    intro?: string;
    note?: string;
    otherContacts?: ExternalLinkItem[];
  };
  socialLinks?: ExternalLinkItem[];
  copyrightOwner: string;
}

export interface TrackItem {
  number: number;
  title: string;
  youtube?: string;
}

export interface CreditItem {
  role: string;
  name: string;
}

export interface ReleaseItem {
  slug: string;
  /** 作品ナンバリング（例: "4th", "3rd", "1st EP"） */
  number?: string;
  title: string;
  releaseDate: string;
  event?: string;
  jacket?: string;
  description?: string;
  tracks?: TrackItem[];
  credits?: CreditItem[];
  youtube?: string;
  booth?: string;
  /** アートワークダウンロードURL（任意） */
  artworkDownloadUrl?: string;
  artworkDownloadLabel?: string;
  sortOrder?: number;
}

export interface InfoItem {
  id?: string;
  title: string;
  date: string;
  category?: string;
  body: string;
  link?: string;
  linkLabel?: string;
  status?: string;
  sortOrder?: number;
}

export type EventStatus = 'upcoming' | 'past';

export interface EventItem {
  id?: string;
  name: string;
  date: string;
  venue?: string;
  space?: string;
  content?: string;
  relatedReleaseSlug?: string;
  relatedReleaseTitle?: string;
  link?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
  status?: EventStatus;
  publishStatus?: string;
  sortOrder?: number;
}

/** ACTIVITY（INFO / EVENT 統合）の共通データ構造 */
export interface ActivityItem {
  id: string;
  kind: 'info' | 'event';
  /** カテゴリー（INFO / EVENT / NEWS / REPORT など） */
  category: string;
  date: string;
  title: string;
  content?: string;
  url?: string;
  urlLabel?: string;
  venue?: string;
  space?: string;
  relatedReleaseSlug?: string;
  relatedReleaseTitle?: string;
  eventState?: EventStatus;
  sortOrder?: number;
}

export interface MemberItem {
  id?: string;
  name: string;
  image?: string;
  imageAlt?: string;
  role?: string;
  bio?: string;
  links?: ExternalLinkItem[];
  /** メンバー紹介動画URL（未登録時は非表示） */
  videoUrl?: string;
  videoLabel?: string;
  sortOrder?: number;
}

export interface BlogPostItem {
  id?: string;
  title: string;
  date?: string;
  summary?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  url?: string;
  sortOrder?: number;
}

export interface BlogData {
  description?: string;
  noteUrl?: string;
  noteLabel?: string;
  posts: BlogPostItem[];
}
