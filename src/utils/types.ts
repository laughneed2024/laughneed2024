export interface ExternalLinkItem {
  label: string;
  url: string;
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
  title: string;
  releaseDate: string;
  event?: string;
  jacket?: string;
  description?: string;
  tracks?: TrackItem[];
  credits?: CreditItem[];
  youtube?: string;
  booth?: string;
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

export interface GoodsItem {
  id?: string;
  name: string;
  description?: string;
  price?: string;
  image?: string;
  imageAlt?: string;
  url?: string;
  linkLabel?: string;
  sortOrder?: number;
}

export interface GoodsData {
  shopUrl?: string;
  shopLabel?: string;
  items: GoodsItem[];
}
