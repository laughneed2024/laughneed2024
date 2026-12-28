import { useCallback, useEffect, useState } from 'react';
import {
  getActivityApiEndpoint,
  getLocalActivityItems,
  getSiteConfig,
  normalizeActivityFromApi,
  type RawGasActivityResponse,
} from '../utils/content';
import type { ActivityItem } from '../utils/types';

interface CachePayload {
  fetchedAt: number;
  endpoint: string;
  items: ActivityItem[];
}

export type ActivitySource = 'api' | 'local' | 'fallback';

export interface UseActivityDataResult {
  items: ActivityItem[];
  loading: boolean;
  error: string | null;
  source: ActivitySource;
  apiConfigured: boolean;
  reload: () => void;
}

const STORAGE_KEY = 'laughneed_activity_cache_v1';

let memoryCache: CachePayload | null = null;
let inFlightPromise: Promise<ActivityItem[]> | null = null;

function getCacheTtlMs(): number {
  const minutes = getSiteConfig().activityApi?.cacheTtlMinutes ?? 5;
  return minutes * 60 * 1000;
}

function readCache(endpoint: string): ActivityItem[] | null {
  const ttl = getCacheTtlMs();
  const now = Date.now();

  if (memoryCache && memoryCache.endpoint === endpoint && now - memoryCache.fetchedAt < ttl) {
    return memoryCache.items;
  }

  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachePayload>;
    if (
      parsed &&
      parsed.endpoint === endpoint &&
      typeof parsed.fetchedAt === 'number' &&
      Array.isArray(parsed.items) &&
      now - parsed.fetchedAt < ttl
    ) {
      memoryCache = {
        fetchedAt: parsed.fetchedAt,
        endpoint: parsed.endpoint,
        items: parsed.items,
      };
      return parsed.items;
    }
  } catch {
    // sessionStorage が使えない環境では静かに無視
  }

  return null;
}

function writeCache(endpoint: string, items: ActivityItem[]): void {
  const payload: CachePayload = {
    fetchedAt: Date.now(),
    endpoint,
    items,
  };
  memoryCache = payload;
  try {
    window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // 容量超過や制限時はメモリキャッシュのみ保持
  }
}

async function fetchActivityItems(endpoint: string): Promise<ActivityItem[]> {
  if (inFlightPromise) {
    return inFlightPromise;
  }

  inFlightPromise = (async () => {
    // 単純な GET リクエストにすることで GAS ウェブアプリの CORS 制約を安全に回避
    const response = await fetch(endpoint, {
      method: 'GET',
      redirect: 'follow',
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = (await response.json()) as RawGasActivityResponse;
    if (data && data.ok === false) {
      throw new Error(data.error ?? 'APIエラーが発生しました。');
    }

    const normalized = normalizeActivityFromApi(data ?? {});
    writeCache(endpoint, normalized);
    return normalized;
  })();

  try {
    return await inFlightPromise;
  } finally {
    inFlightPromise = null;
  }
}

export function useActivityData(): UseActivityDataResult {
  const endpoint = getActivityApiEndpoint();
  const [reloadKey, setReloadKey] = useState(0);

  const [state, setState] = useState<{
    items: ActivityItem[];
    loading: boolean;
    error: string | null;
    source: ActivitySource;
  }>(() => {
    if (!endpoint) {
      return {
        items: getLocalActivityItems(),
        loading: false,
        error: null,
        source: 'local',
      };
    }

    const cached = readCache(endpoint);
    if (cached) {
      return {
        items: cached,
        loading: false,
        error: null,
        source: 'api',
      };
    }

    return {
      items: [],
      loading: true,
      error: null,
      source: 'api',
    };
  });

  useEffect(() => {
    if (!endpoint) {
      setState({
        items: getLocalActivityItems(),
        loading: false,
        error: null,
        source: 'local',
      });
      return;
    }

    let cancelled = false;
    const forceRefresh = reloadKey > 0;

    if (!forceRefresh) {
      const cached = readCache(endpoint);
      if (cached) {
        setState({
          items: cached,
          loading: false,
          error: null,
          source: 'api',
        });
        return;
      }
    }

    setState((prev) => ({
      ...prev,
      loading: true,
      error: null,
    }));

    fetchActivityItems(endpoint)
      .then((items) => {
        if (cancelled) return;
        setState({
          items,
          loading: false,
          error: null,
          source: 'api',
        });
      })
      .catch(() => {
        if (cancelled) return;
        const localFallback = getLocalActivityItems();
        setState({
          items: localFallback,
          loading: false,
          error: '最新データの取得に失敗しました。時間をおいて再度お試しください。',
          source: localFallback.length > 0 ? 'fallback' : 'api',
        });
      });

    return () => {
      cancelled = true;
    };
  }, [endpoint, reloadKey]);

  const reload = useCallback(() => {
    memoryCache = null;
    try {
      window.sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setReloadKey((prev) => prev + 1);
  }, []);

  return {
    ...state,
    apiConfigured: Boolean(endpoint),
    reload,
  };
}
