import { APP_CONFIG } from '@/lib/config';

type RateLimitEntry = { count: number; resetAt: number };

type RateLimitOptions = {
  now?: number;
  windowMs?: number;
  maxRequests?: number;
};

export type RateLimitResult = {
  allowed: boolean;
  remaining: number;
  resetAt: number;
};

const rateLimitCache = new Map<string, RateLimitEntry>();

/**
 * Resolve the rate-limit bucket key from proxy headers.
 *
 * Client-supplied `X-Forwarded-For` is spoofable, so it is only consulted when
 * the deployment explicitly opts in with `TRUST_PROXY=true` (i.e. a reverse
 * proxy appends the real peer address). Without that opt-in every direct
 * client shares the `direct` bucket: a spoofed header can no longer create an
 * unlimited number of buckets.
 */
export function resolveRateLimitKey(headers: Headers, trustProxy: boolean): string {
  if (!trustProxy) return 'direct';

  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const hops = forwarded
      .split(',')
      .map((hop) => hop.trim())
      .filter(Boolean);
    // The proxy appends the address it observed; the leftmost value is
    // whatever the client sent and must not be trusted.
    const rightmost = hops[hops.length - 1];
    if (rightmost) return rightmost;
  }

  return 'unknown';
}

export function trustProxyHeaders(): boolean {
  return (process.env.TRUST_PROXY || '').toLowerCase() === 'true';
}

export function checkRateLimit(ip: string, options: RateLimitOptions = {}): RateLimitResult {
  const now = options.now ?? Date.now();
  const windowMs = options.windowMs ?? APP_CONFIG.rateLimit.windowMs;
  const maxRequests = options.maxRequests ?? APP_CONFIG.rateLimit.maxRequests;
  const entry = rateLimitCache.get(ip);

  if (!entry || entry.resetAt < now) {
    const resetAt = now + windowMs;
    rateLimitCache.set(ip, { count: 1, resetAt });
    return { allowed: true, remaining: maxRequests - 1, resetAt };
  }

  if (entry.count >= maxRequests) {
    return { allowed: false, remaining: 0, resetAt: entry.resetAt };
  }

  entry.count++;
  return { allowed: true, remaining: maxRequests - entry.count, resetAt: entry.resetAt };
}

export function pruneRateLimitCache(now = Date.now()): number {
  let removed = 0;
  for (const [ip, entry] of rateLimitCache) {
    if (entry.resetAt < now) {
      rateLimitCache.delete(ip);
      removed++;
    }
  }
  return removed;
}

export function resetRateLimitForTests(): void {
  rateLimitCache.clear();
}
