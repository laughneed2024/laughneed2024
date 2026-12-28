import rawSiteConfig from '../data/siteConfig.json';
import rawReleases from '../data/releases.json';
import rawInfo from '../data/info.json';
import rawEvents from '../data/events.json';
import rawMembers from '../data/members.json';
import rawBlog from '../data/blog.json';
import type {
  ActivityItem,
  BlogData,
  BlogPostItem,
  EventItem,
  EventStatus,
  ExternalLinkItem,
  InfoItem,
  MemberItem,
  ReleaseItem,
  SiteConfig,
} from './types';

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const PUBLIC_STATUS = '公開';

function warnData(file: string, message: string): void {
  if (import.meta.env.DEV) {
    console.warn(`[laughneed data validation] ${file}: ${message}`);
  }
}

function cleanString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export function isValidDateString(value: unknown): value is string {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) {
    return false;
  }
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  return (
    date.getUTCFullYear() === y &&
    date.getUTCMonth() === m - 1 &&
    date.getUTCDate() === d
  );
}

export function normalizeDateString(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const normalized = value.trim().replace(/\//g, '-').replace(/\./g, '-');
  const match = normalized.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (!match) return undefined;
  const candidate = `${match[1]}-${match[2].padStart(2, '0')}-${match[3].padStart(2, '0')}`;
  return isValidDateString(candidate) ? candidate : undefined;
}

export function sanitizeExternalUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function sanitizeAssetPath(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  return sanitizeExternalUrl(trimmed);
}

export function formatDate(dateString: string): string {
  if (!isValidDateString(dateString)) return dateString;
  return dateString.replace(/-/g, '.');
}

function getTodayDateString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getSortOrderValue(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value)
    ? value
    : Number.POSITIVE_INFINITY;
}

function normalizeSortOrder(value: unknown): number | undefined {
  if (value === null || value === undefined || value === '') return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
}

function compareDateDesc(a?: string, b?: string): number {
  const validA = Boolean(a && isValidDateString(a));
  const validB = Boolean(b && isValidDateString(b));
  if (validA && validB) return (b as string).localeCompare(a as string);
  if (validA) return -1;
  if (validB) return 1;
  return 0;
}

function compareDateAsc(a?: string, b?: string): number {
  const validA = Boolean(a && isValidDateString(a));
  const validB = Boolean(b && isValidDateString(b));
  if (validA && validB) return (a as string).localeCompare(b as string);
  if (validA) return -1;
  if (validB) return 1;
  return 0;
}

function compareBySortOrderThenDateDesc(
  a: { sortOrder?: number; date?: string },
  b: { sortOrder?: number; date?: string },
): number {
  const orderDiff = getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder);
  if (orderDiff !== 0) return orderDiff;
  return compareDateDesc(a.date, b.date);
}

function parseExternalLinks(
  rawLinks: unknown,
  sourceFile: string,
  fieldLabel: string,
): ExternalLinkItem[] {
  if (!Array.isArray(rawLinks)) return [];
  return rawLinks
    .map((entry, idx) => {
      if (!entry || typeof entry !== 'object') return null;
      const item = entry as Partial<ExternalLinkItem>;
      const label = cleanString(item.label);
      const url = sanitizeExternalUrl(item.url);
      if (!label || !url) {
        warnData(sourceFile, `${fieldLabel}[${idx}] の label または url が不正です。`);
        return null;
      }
      return { label, url };
    })
    .filter((item): item is ExternalLinkItem => item !== null);
}

export function getSiteConfig(): SiteConfig {
  const config = rawSiteConfig as Partial<SiteConfig>;
  const socialLinks = parseExternalLinks(
    config.socialLinks,
    'siteConfig.json',
    'socialLinks',
  );
  const otherContacts = parseExternalLinks(
    config.contact?.otherContacts,
    'siteConfig.json',
    'contact.otherContacts',
  );

  const rawTtl = Number(config.activityApi?.cacheTtlMinutes);
  const cacheTtlMinutes = Number.isFinite(rawTtl) && rawTtl > 0 ? rawTtl : 5;

  return {
    siteName: cleanString(config.siteName) ?? 'ラフニ',
    siteNameEn: cleanString(config.siteNameEn) ?? 'LaughNeed',
    tagline: cleanString(config.tagline) ?? '浸れるひとときを、求める人たちへ',
    siteDescription:
      cleanString(config.siteDescription) ??
      '音楽サークル「ラフニ（LaughNeed）」の公式サイト。浸れるひとときを、求める人たちへ。',
    siteUrl: sanitizeExternalUrl(config.siteUrl),
    ogImage: sanitizeAssetPath(config.ogImage),
    logo: {
      text: cleanString(config.logo?.text) ?? 'ラフニ',
      subText: cleanString(config.logo?.subText),
      image: sanitizeAssetPath(config.logo?.image),
      alt: cleanString(config.logo?.alt) ?? cleanString(config.siteName) ?? 'ラフニ',
    },
    keyvisual: {
      image: sanitizeAssetPath(config.keyvisual?.image),
      alt: cleanString(config.keyvisual?.alt) ?? 'ラフニ キービジュアル',
      subtitle: cleanString(config.keyvisual?.subtitle),
      lead: cleanString(config.keyvisual?.lead),
    },
    xUrl: sanitizeExternalUrl(config.xUrl),
    xLabel: cleanString(config.xLabel) ?? '公式X',
    boothUrl: sanitizeExternalUrl(config.boothUrl),
    boothLabel: cleanString(config.boothLabel) ?? 'BOOTH',
    activityApi: {
      endpoint: sanitizeExternalUrl(config.activityApi?.endpoint),
      cacheTtlMinutes,
    },
    contact: {
      email: cleanString(config.contact?.email),
      intro: cleanString(config.contact?.intro),
      note: cleanString(config.contact?.note),
      otherContacts,
    },
    socialLinks,
    copyrightOwner: cleanString(config.copyrightOwner) ?? 'ラフニ',
  };
}

export function getActivityApiEndpoint(): string | undefined {
  const envEndpoint = sanitizeExternalUrl(import.meta.env.VITE_ACTIVITY_API_URL);
  if (envEndpoint) return envEndpoint;
  return getSiteConfig().activityApi?.endpoint;
}

export function getReleases(): ReleaseItem[] {
  if (!Array.isArray(rawReleases)) {
    warnData('releases.json', '配列形式である必要があります。');
    return [];
  }

  const seenSlugs = new Set<string>();
  const validItems: ReleaseItem[] = [];

  (rawReleases as unknown[]).forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      warnData('releases.json', `[${idx}] がオブジェクトではありません。`);
      return;
    }

    const item = entry as Partial<ReleaseItem>;
    const slug = cleanString(item.slug);
    const title = cleanString(item.title);
    const releaseDate = normalizeDateString(item.releaseDate);

    if (!slug) {
      warnData('releases.json', `[${idx}] の slug が未設定です。スキップします。`);
      return;
    }
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
      warnData(
        'releases.json',
        `slug "${slug}" は半角英数字とハイフンでの指定を推奨します。`,
      );
    }
    if (seenSlugs.has(slug)) {
      warnData('releases.json', `slug "${slug}" が重複しています。後の項目をスキップします。`);
      return;
    }
    if (!title) {
      warnData('releases.json', `slug "${slug}" の title が未設定です。スキップします。`);
      return;
    }
    if (!releaseDate) {
      warnData(
        'releases.json',
        `slug "${slug}" の releaseDate ("${item.releaseDate ?? ''}") は YYYY-MM-DD 形式で指定してください。`,
      );
      return;
    }

    seenSlugs.add(slug);

    const tracks = Array.isArray(item.tracks)
      ? item.tracks
          .map((track, trackIdx) => {
            const trackTitle = cleanString(track?.title);
            const trackNumber =
              typeof track?.number === 'number' && Number.isFinite(track.number)
                ? track.number
                : trackIdx + 1;
            if (!trackTitle) {
              warnData(
                'releases.json',
                `slug "${slug}" の tracks[${trackIdx}] の title が未設定です。`,
              );
              return null;
            }
            const rawTrackYoutube = cleanString(track?.youtube);
            const safeTrackYoutube = sanitizeExternalUrl(rawTrackYoutube);
            if (rawTrackYoutube && !safeTrackYoutube) {
              warnData(
                'releases.json',
                `slug "${slug}" の tracks[${trackIdx}] の youtube URL が不正です。`,
              );
            }
            return {
              number: trackNumber,
              title: trackTitle,
              youtube: safeTrackYoutube,
            };
          })
          .filter((track): track is NonNullable<typeof track> => track !== null)
          .sort((a, b) => a.number - b.number)
      : undefined;

    const credits = Array.isArray(item.credits)
      ? item.credits
          .map((credit, creditIdx) => {
            const role = cleanString(credit?.role);
            const name = cleanString(credit?.name);
            if (!role && !name) {
              warnData('releases.json', `slug "${slug}" の credits[${creditIdx}] が空です。`);
              return null;
            }
            if (!name) return null;
            return { role: role ?? 'Credit', name };
          })
          .filter((credit): credit is NonNullable<typeof credit> => credit !== null)
      : undefined;

    const rawYoutube = cleanString(item.youtube);
    const youtube = sanitizeExternalUrl(rawYoutube);
    if (rawYoutube && !youtube) {
      warnData('releases.json', `slug "${slug}" の youtube URL が不正です。`);
    }

    const rawBooth = cleanString(item.booth);
    const booth = sanitizeExternalUrl(rawBooth);
    if (rawBooth && !booth) {
      warnData('releases.json', `slug "${slug}" の booth URL が不正です。`);
    }

    const rawArtworkDl = cleanString(item.artworkDownloadUrl);
    const artworkDownloadUrl = sanitizeAssetPath(rawArtworkDl);
    if (rawArtworkDl && !artworkDownloadUrl) {
      warnData('releases.json', `slug "${slug}" の artworkDownloadUrl が不正です。`);
    }

    validItems.push({
      slug,
      number: cleanString(item.number),
      title,
      releaseDate,
      event: cleanString(item.event),
      jacket: sanitizeAssetPath(item.jacket),
      description: cleanString(item.description),
      tracks: tracks && tracks.length > 0 ? tracks : undefined,
      credits: credits && credits.length > 0 ? credits : undefined,
      youtube,
      booth,
      artworkDownloadUrl,
      artworkDownloadLabel: cleanString(item.artworkDownloadLabel) ?? 'アートワークをダウンロード',
      sortOrder: normalizeSortOrder(item.sortOrder),
    });
  });

  return validItems.sort((a, b) =>
    compareBySortOrderThenDateDesc(
      { sortOrder: a.sortOrder, date: a.releaseDate },
      { sortOrder: b.sortOrder, date: b.releaseDate },
    ),
  );
}

/**
 * TOPページ用：発売日（releaseDate）を基準に最新の1作品を自動取得する。
 * 同日の場合は sortOrder が小さい順を優先する。
 */
export function getLatestRelease(): ReleaseItem | null {
  const releases = getReleases();
  if (releases.length === 0) return null;

  return [...releases].sort((a, b) => {
    const dateDiff = compareDateDesc(a.releaseDate, b.releaseDate);
    if (dateDiff !== 0) return dateDiff;
    return getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder);
  })[0];
}

export function getReleaseBySlug(slug: string | undefined): ReleaseItem | undefined {
  if (!slug) return undefined;
  return getReleases().find((item) => item.slug === slug);
}

export function getInfoList(): InfoItem[] {
  if (!Array.isArray(rawInfo)) {
    warnData('info.json', '配列形式である必要があります。');
    return [];
  }

  const validItems: InfoItem[] = [];

  (rawInfo as unknown[]).forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      warnData('info.json', `[${idx}] がオブジェクトではありません。`);
      return;
    }

    const item = entry as Partial<InfoItem>;
    const status = cleanString(item.status);
    if (status && status !== PUBLIC_STATUS) {
      return;
    }

    const title = cleanString(item.title);
    const date = normalizeDateString(item.date);

    if (!title) {
      warnData('info.json', `[${idx}] の title が未設定です。スキップします。`);
      return;
    }
    if (!date) {
      warnData(
        'info.json',
        `[${idx}] の date ("${item.date ?? ''}") は YYYY-MM-DD 形式で指定してください。`,
      );
      return;
    }

    const rawLink = cleanString(item.link);
    const link = sanitizeExternalUrl(rawLink);
    if (rawLink && !link) {
      warnData('info.json', `[${idx}] ("${title}") の link URL が不正です。`);
    }

    validItems.push({
      id: cleanString(item.id) ?? `info-${date}-${idx}`,
      title,
      date,
      category: cleanString(item.category) ?? 'INFO',
      body: cleanString(item.body) ?? '',
      link,
      linkLabel: cleanString(item.linkLabel),
      status,
      sortOrder: normalizeSortOrder(item.sortOrder),
    });
  });

  return validItems.sort((a, b) =>
    compareBySortOrderThenDateDesc(
      { sortOrder: a.sortOrder, date: a.date },
      { sortOrder: b.sortOrder, date: b.date },
    ),
  );
}

export function getEvents(): {
  all: EventItem[];
  upcoming: EventItem[];
  past: EventItem[];
} {
  if (!Array.isArray(rawEvents)) {
    warnData('events.json', '配列形式である必要があります。');
    return { all: [], upcoming: [], past: [] };
  }

  const today = getTodayDateString();
  const validItems: EventItem[] = [];

  (rawEvents as unknown[]).forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      warnData('events.json', `[${idx}] がオブジェクトではありません。`);
      return;
    }

    const item = entry as Partial<EventItem>;
    const publishStatus = cleanString(item.publishStatus);
    if (publishStatus && publishStatus !== PUBLIC_STATUS) {
      return;
    }

    const name = cleanString(item.name);
    const date = normalizeDateString(item.date);

    if (!name) {
      warnData('events.json', `[${idx}] の name が未設定です。スキップします。`);
      return;
    }
    if (!date) {
      warnData(
        'events.json',
        `[${idx}] ("${name}") の date ("${item.date ?? ''}") は YYYY-MM-DD 形式で指定してください。`,
      );
      return;
    }

    const rawLink = cleanString(item.link);
    const link = sanitizeExternalUrl(rawLink);
    if (rawLink && !link) {
      warnData('events.json', `[${idx}] ("${name}") の link URL が不正です。`);
    }

    const rawStatus = item.status;
    const status: EventStatus =
      rawStatus === 'upcoming' || rawStatus === 'past'
        ? rawStatus
        : date >= today
          ? 'upcoming'
          : 'past';

    validItems.push({
      id: cleanString(item.id) ?? `event-${date}-${idx}`,
      name,
      date,
      venue: cleanString(item.venue),
      space: cleanString(item.space),
      content: cleanString(item.content),
      relatedReleaseSlug: cleanString(item.relatedReleaseSlug),
      relatedReleaseTitle: cleanString(item.relatedReleaseTitle),
      link,
      linkLabel: cleanString(item.linkLabel),
      image: sanitizeAssetPath(item.image),
      imageAlt: cleanString(item.imageAlt) ?? name,
      status,
      publishStatus,
      sortOrder: normalizeSortOrder(item.sortOrder),
    });
  });

  const upcoming = validItems
    .filter((item) => item.status === 'upcoming')
    .sort((a, b) => {
      const orderDiff = getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder);
      if (orderDiff !== 0) return orderDiff;
      return compareDateAsc(a.date, b.date);
    });

  const past = validItems
    .filter((item) => item.status === 'past')
    .sort((a, b) =>
      compareBySortOrderThenDateDesc(
        { sortOrder: a.sortOrder, date: a.date },
        { sortOrder: b.sortOrder, date: b.date },
      ),
    );

  return {
    all: [...upcoming, ...past],
    upcoming,
    past,
  };
}

export function sortActivityItems(items: ActivityItem[]): ActivityItem[] {
  return [...items].sort((a, b) =>
    compareBySortOrderThenDateDesc(
      { sortOrder: a.sortOrder, date: a.date },
      { sortOrder: b.sortOrder, date: b.date },
    ),
  );
}

/**
 * ローカル JSON（info.json / events.json）を ACTIVITY 形式へ統合して返す。
 * GAS API 未設定時や取得失敗時のフォールバックとして利用する。
 */
export function getLocalActivityItems(): ActivityItem[] {
  const today = getTodayDateString();
  const infoItems: ActivityItem[] = getInfoList().map((item, idx) => ({
    id: item.id ?? `info-${item.date}-${idx}`,
    kind: 'info',
    category: (item.category ?? 'INFO').toUpperCase(),
    date: item.date,
    title: item.title,
    content: item.body || undefined,
    url: item.link,
    urlLabel: item.linkLabel,
    sortOrder: item.sortOrder,
  }));

  const eventItems: ActivityItem[] = getEvents().all.map((item, idx) => ({
    id: item.id ?? `event-${item.date}-${idx}`,
    kind: 'event',
    category: 'EVENT',
    date: item.date,
    title: item.name,
    content: item.content,
    url: item.link,
    urlLabel: item.linkLabel,
    venue: item.venue,
    space: item.space,
    relatedReleaseSlug: item.relatedReleaseSlug,
    relatedReleaseTitle: item.relatedReleaseTitle,
    eventState: item.status ?? (item.date >= today ? 'upcoming' : 'past'),
    sortOrder: item.sortOrder,
  }));

  return sortActivityItems([...infoItems, ...eventItems]);
}

interface RawGasInfoRow {
  id?: unknown;
  date?: unknown;
  category?: unknown;
  title?: unknown;
  content?: unknown;
  url?: unknown;
  status?: unknown;
  sortOrder?: unknown;
}

interface RawGasEventRow {
  id?: unknown;
  eventDate?: unknown;
  title?: unknown;
  venue?: unknown;
  space?: unknown;
  description?: unknown;
  url?: unknown;
  status?: unknown;
  sortOrder?: unknown;
}

export interface RawGasActivityResponse {
  ok?: boolean;
  error?: string;
  updatedAt?: string;
  info?: unknown;
  events?: unknown;
}

/**
 * GAS API のレスポンスを安全に検証・正規化して ActivityItem[] に変換する。
 * status が「公開」以外の行はフロント側でも二重に除外する。
 */
export function normalizeActivityFromApi(payload: RawGasActivityResponse): ActivityItem[] {
  const today = getTodayDateString();
  const result: ActivityItem[] = [];

  if (Array.isArray(payload.info)) {
    payload.info.forEach((raw, idx) => {
      if (!raw || typeof raw !== 'object') return;
      const row = raw as RawGasInfoRow;
      if (cleanString(row.status) !== PUBLIC_STATUS) return;

      const date = normalizeDateString(row.date);
      const title = cleanString(row.title);
      if (!date || !title) return;

      const id = cleanString(row.id) ?? `info-${date}-${idx + 1}`;
      const category = (cleanString(row.category) ?? 'INFO').toUpperCase();

      result.push({
        id,
        kind: 'info',
        category,
        date,
        title,
        content: cleanString(row.content),
        url: sanitizeExternalUrl(row.url),
        sortOrder: normalizeSortOrder(row.sortOrder),
      });
    });
  }

  if (Array.isArray(payload.events)) {
    payload.events.forEach((raw, idx) => {
      if (!raw || typeof raw !== 'object') return;
      const row = raw as RawGasEventRow;
      if (cleanString(row.status) !== PUBLIC_STATUS) return;

      const date = normalizeDateString(row.eventDate);
      const title = cleanString(row.title);
      if (!date || !title) return;

      const id = cleanString(row.id) ?? `event-${date}-${idx + 1}`;

      result.push({
        id,
        kind: 'event',
        category: 'EVENT',
        date,
        title,
        content: cleanString(row.description),
        url: sanitizeExternalUrl(row.url),
        venue: cleanString(row.venue),
        space: cleanString(row.space),
        eventState: date >= today ? 'upcoming' : 'past',
        sortOrder: normalizeSortOrder(row.sortOrder),
      });
    });
  }

  return sortActivityItems(result);
}

export function getMembers(): MemberItem[] {
  if (!Array.isArray(rawMembers)) {
    warnData('members.json', '配列形式である必要があります。');
    return [];
  }

  const validItems: MemberItem[] = [];

  (rawMembers as unknown[]).forEach((entry, idx) => {
    if (!entry || typeof entry !== 'object') {
      warnData('members.json', `[${idx}] がオブジェクトではありません。`);
      return;
    }

    const item = entry as Partial<MemberItem>;
    const name = cleanString(item.name);
    if (!name) {
      warnData('members.json', `[${idx}] の name が未設定です。スキップします。`);
      return;
    }

    const links = parseExternalLinks(item.links, 'members.json', `[${idx}].links`);
    const rawVideo = cleanString(item.videoUrl);
    const videoUrl = sanitizeExternalUrl(rawVideo);
    if (rawVideo && !videoUrl) {
      warnData('members.json', `[${idx}] ("${name}") の videoUrl が不正です。`);
    }

    validItems.push({
      id: cleanString(item.id) ?? `member-${idx}`,
      name,
      image: sanitizeAssetPath(item.image),
      imageAlt: cleanString(item.imageAlt) ?? name,
      role: cleanString(item.role),
      bio: cleanString(item.bio),
      links: links.length > 0 ? links : undefined,
      videoUrl,
      videoLabel: cleanString(item.videoLabel) ?? '紹介動画を見る',
      sortOrder: normalizeSortOrder(item.sortOrder),
    });
  });

  return validItems.sort(
    (a, b) => getSortOrderValue(a.sortOrder) - getSortOrderValue(b.sortOrder),
  );
}

export function getBlogData(): BlogData {
  const data = rawBlog as Partial<BlogData>;
  const rawNoteUrl = cleanString(data.noteUrl);
  const noteUrl = sanitizeExternalUrl(rawNoteUrl);
  if (rawNoteUrl && !noteUrl) {
    warnData('blog.json', 'noteUrl が不正です。');
  }

  const posts: BlogPostItem[] = Array.isArray(data.posts)
    ? data.posts
        .map((entry, idx) => {
          if (!entry || typeof entry !== 'object') return null;
          const item = entry as Partial<BlogPostItem>;
          const title = cleanString(item.title);
          if (!title) {
            warnData('blog.json', `posts[${idx}] の title が未設定です。スキップします。`);
            return null;
          }
          const rawUrl = cleanString(item.url);
          const url = sanitizeExternalUrl(rawUrl);
          if (rawUrl && !url) {
            warnData('blog.json', `posts[${idx}] ("${title}") の url が不正です。`);
          }
          const rawDate = cleanString(item.date);
          const date = rawDate ? normalizeDateString(rawDate) : undefined;
          if (rawDate && !date) {
            warnData(
              'blog.json',
              `posts[${idx}] ("${title}") の date ("${rawDate}") は YYYY-MM-DD 形式で指定してください。`,
            );
          }
          return {
            id: cleanString(item.id) ?? `post-${idx}`,
            title,
            date,
            summary: cleanString(item.summary),
            thumbnail: sanitizeAssetPath(item.thumbnail),
            thumbnailAlt: cleanString(item.thumbnailAlt) ?? title,
            url,
            sortOrder: normalizeSortOrder(item.sortOrder),
          };
        })
        .filter((item): item is NonNullable<typeof item> => item !== null)
        .sort(compareBySortOrderThenDateDesc)
    : [];

  return {
    description: cleanString(data.description),
    noteUrl,
    noteLabel: cleanString(data.noteLabel) ?? 'note',
    posts,
  };
}
