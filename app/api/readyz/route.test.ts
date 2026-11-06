import { afterEach, describe, expect, it, vi } from 'vitest';
import { GET } from '@/app/api/readyz/route';

describe('GET /api/readyz', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('returns 200 when Kroki responds', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<svg />', { status: 200 })));

    const response = await GET();

    expect(response.status).toBe(200);
    await expect(response.json()).resolves.toMatchObject({
      status: 'ok',
      checks: { kroki: { status: 'ok' } },
    });
  });

  it('returns 503 when Kroki fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('unavailable', { status: 503 })));

    const response = await GET();

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      status: 'degraded',
      checks: { kroki: { status: 'error', error: 'HTTP 503' } },
    });
  });

  it('returns 503 when Kroki cannot be reached', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network down')));

    const response = await GET();

    expect(response.status).toBe(503);
    await expect(response.json()).resolves.toMatchObject({
      status: 'degraded',
      checks: { kroki: { status: 'error', error: 'network down' } },
    });
  });
});
